// "Can AI read it?": the AI-visibility half of the free audit. Internal module.
//
// Every check looks at something the site really serves: its robots.txt, its HTML
// before any JavaScript runs (most AI crawlers do not run it), and its structured
// data. It measures whether a site CAN be read and quoted, not whether an assistant
// currently recommends it; the report says so.

import { timedFetch } from './_security.js';

// Crawlers that decide whether a site can be shown and cited. GPTBot and ClaudeBot
// gather training data instead: blocking those is a fair choice, so it is mentioned
// but never scored.
const TRAINING_BOTS = ['GPTBot', 'ClaudeBot'];
const AI_BOTS = [
  { token: 'OAI-SearchBot', label: 'ChatGPT search' },
  { token: 'PerplexityBot', label: 'Perplexity' },
  { token: 'Claude-SearchBot', label: 'Claude search' },
  { token: 'Googlebot', label: 'Google Search and AI Overviews' },
];

/** Is "/" blocked for this bot? Longest matching rule wins; Allow wins a tie. */
export function isBlocked(robots, bot) {
  const groups = [];
  let agents = [];
  let rules = null;
  for (const line of robots.split(/\r?\n/)) {
    const m = /^\s*(user-agent|allow|disallow)\s*:\s*([^#]*)/i.exec(line);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const value = m[2].trim();
    if (key === 'user-agent') {
      if (rules) { agents = []; rules = null; }
      agents.push(value.toLowerCase());
    } else {
      if (!agents.length) continue;
      if (!rules) { rules = []; groups.push({ agents, rules }); }
      rules.push({ allow: key === 'allow', path: value });
    }
  }
  const name = bot.toLowerCase();
  let matched = groups.filter((g) => g.agents.includes(name));
  if (!matched.length) matched = groups.filter((g) => g.agents.includes('*'));
  let best = null;
  for (const { allow, path } of matched.flatMap((g) => g.rules)) {
    if (!path || !['/', '/*', '*', '/$'].includes(path)) continue;
    if (!best || path.length > best.path.length || (path.length === best.path.length && allow)) best = { allow, path };
  }
  return !!best && !best.allow;
}

/** All @type values in the page's JSON-LD, however deeply nested. */
export function schemaTypes(html) {
  const types = new Set();
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node !== 'object') return;
    for (const t of [].concat(node['@type'] || [])) if (typeof t === 'string') types.add(t);
    Object.values(node).forEach(walk);
  };
  for (const m of html.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { walk(JSON.parse(m[1])); } catch { /* invalid JSON-LD counts as absent */ }
  }
  return types;
}

export function visibleWords(html) {
  const body = (/<body[\s\S]*$/i.exec(html) || [html])[0];
  const plain = body
    .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ');
  return plain.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

const BUSINESS_RE = /(Organization|Business|Store|Service|Restaurant|Dentist|Physician|Attorney|Agency|Corporation|Person|Shop|Salon|Hotel|Contractor|Clinic)$/;

export function analyse({ html, robots, hasRobots = true, llms }) {
  const checks = [];
  const add = (id, points, earned, title, detail) =>
    checks.push({ id, points, earned, status: earned === points ? 'pass' : earned > 0 ? 'partial' : 'fail', title, detail });

  const blocked = AI_BOTS.filter((b) => isBlocked(robots, b.token));
  const training = TRAINING_BOTS.filter((b) => isBlocked(robots, b));
  const trainingNote = training.length ? ` You also block ${training.join(' and ')}, which collect${training.length === 1 ? 's' : ''} training data. That does not affect this score.` : '';
  add('crawlers', 30, Math.round(30 * (1 - blocked.length / AI_BOTS.length)),
    blocked.length ? `Your robots.txt blocks ${blocked.map((b) => b.label).join(', ')}` : 'AI search crawlers are allowed in',
    blocked.length
      ? `A blocked search crawler cannot read your pages, so that assistant is less likely to show or cite them.${trainingNote}`
      : `${hasRobots ? 'Your robots.txt lets' : 'You have no robots.txt, so nothing stops'} the crawlers behind ChatGPT, Perplexity, Claude and Google${hasRobots ? ' read' : ' reading'} the homepage.${trainingNote}`);

  const words = visibleWords(html);
  add('text', 30, words >= 250 ? 30 : words >= 80 ? 15 : 0,
    words >= 250 ? 'Your text is readable without JavaScript' : words >= 80 ? 'Only a little text is readable without JavaScript' : 'Your page is almost empty without JavaScript',
    `We found about ${words.toLocaleString('en-US')} words in the HTML your server sends. Most AI crawlers read only that version.`);

  const types = schemaTypes(html);
  const business = [...types].some((t) => BUSINESS_RE.test(t));
  add('schema', 20, business ? 20 : types.size ? 10 : 0,
    business ? 'Structured data says who you are' : types.size ? 'Structured data is there, but not about your business' : 'No structured data found',
    types.size
      ? `Found: ${[...types].slice(0, 6).join(', ')}.${business ? '' : ' None of these state your name, location and what you do.'}`
      : 'Structured data is a labeled summary of your business in the page code. Without it, machines have to guess.');

  const title = (/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html) || [])[1]?.trim();
  const descTag = (/<meta\b[^>]*name=["']description["'][^>]*>/i.exec(html) || [''])[0];
  const description = /content=(?:"[^"]{20,}"|'[^']{20,}')/i.test(descTag);
  add('summary', 10, (title ? 5 : 0) + (description ? 5 : 0),
    title && description ? 'The page introduces itself' : `Missing ${[!title && 'a title', !description && 'a description'].filter(Boolean).join(' and ')}`,
    'The title and description are the first lines search engines and assistants read.');

  const questions = (html.match(/<(h[1-6]|summary|dt|button)\b[^>]*>(?:(?!<\/\1>)[\s\S]){5,300}?\?\s*(?:<[^>]+>\s*)*<\/\1>/gi) || []).length;
  const answers = questions >= 2 || types.has('FAQPage') || types.has('QAPage');
  add('answers', 10, answers ? 10 : 0,
    answers ? 'Real questions are answered on the page' : 'No question-and-answer content on the homepage',
    'Direct questions with short answers are the easiest thing for an answer box or assistant to quote.');

  return {
    score: checks.reduce((s, c) => s + c.earned, 0),
    checks,
    // Reported, not scored: Google says it does not use llms.txt.
    llmsTxt: llms,
  };
}

export async function scanVisibility(target) {
  const get = async (path, ms) => {
    const res = await timedFetch(new URL(path, target).toString(), { redirect: 'follow' }, ms);
    return { res, text: (await res.text()).slice(0, 1_500_000) };
  };
  const [page, robots, llms] = await Promise.allSettled([get(target.toString(), 10_000), get('/robots.txt', 6000), get('/llms.txt', 6000)]);
  if (page.status !== 'fulfilled' || !page.value.res.ok) return null;
  if (!/text\/html/i.test(page.value.res.headers.get('content-type') || '')) return null;
  const isText = (r) => r.status === 'fulfilled' && r.value.res.ok && !/^\s*</.test(r.value.text);
  return analyse({
    html: page.value.text,
    robots: isText(robots) ? robots.value.text : '',
    hasRobots: isText(robots),
    llms: isText(llms),
  });
}
