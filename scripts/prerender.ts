/**
 * Build-time prerenderer.
 *
 * Runs after `vite build`. Vite emits a single dist/index.html whose <head> is
 * the homepage's, so every route used to serve homepage metadata plus a
 * canonical pointing at "/" until React hydrated and rewrote it. Crawlers that
 * do not execute JS (most AI crawlers, and Google on its first pass) never saw
 * the corrected values.
 *
 * This script writes one real HTML file per route, each with its own title,
 * description, canonical, Open Graph/Twitter tags, JSON-LD, a structured
 * crawlable content block, and its own <noscript> block. The React bundle still
 * boots and takes over exactly as before; this only changes what is in the file
 * before JS runs.
 *
 * Two crawler-visible blocks exist, and they must not overlap:
 *   - The fallback inside #root carries the page's content: <h1>, <h2>
 *     sections, prose, and internal links. React destroys it on mount.
 *   - The <noscript> carries navigation chrome only, headed by the page's own
 *     meta description. It never repeats the fallback's copy.
 *
 * Run: npx tsx scripts/prerender.ts   (wired into `pnpm build`)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { POSTS } from '../src/data/posts';
import { projectsData } from '../src/data/caseStudies';
import { STATIC_PAGES, type PageSection } from '../src/data/staticPages';
import { blogPostSchemas, caseStudySchemas, homeSchemas, SITE } from '../src/data/schemas';
import { LLMS_PROSE_HEAD, LLMS_PROSE_TAIL } from '../src/data/llmsContent';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

/** An internal link rendered into a page's crawlable "Explore" nav. */
interface InternalLink {
  href: string;
  label: string;
}

interface Route {
  path: string;
  title: string;
  description: string;
  ogType: string;
  image?: string;
  jsonLd?: object[];
  heading: string;
  sections: PageSection[];
  /** Internal links out of this page. Capped so this cannot become a link dump. */
  related: InternalLink[];
  priority: number;
  changefreq: string;
  lastmod: string;
  /** Optional <image:image> entry for sitemap.xml. */
  imageTitle?: string;
  /** How this page is labelled in the generated llms.txt page index. */
  llmsLabel: string;
}

/**
 * Case studies carry no per-project date, so they share one. Bump this when a
 * case study's copy is revised so Google sees the page as genuinely updated.
 */
const CASE_STUDY_LASTMOD = '2026-07-31';

/**
 * The <noscript> nav. Top-level destinations only — this ships on all 14 pages,
 * so anything added here is added 14 times. Per-page links belong in `related`.
 */
const PRIMARY_NAV: InternalLink[] = [
  { href: '/', label: 'Home' },
  { href: '/#work', label: 'Work' },
  { href: '/blog', label: 'Journal' },
  { href: '/free-audit', label: 'Free Site Audit' },
  { href: '/#contact', label: 'Contact' },
];

/** Upper bound on a page's "Explore" nav, so it stays a signal and not a dump. */
const MAX_RELATED = 5;

/** Escape for use inside an HTML attribute value or text node. */
function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function caseStudyLinks(): InternalLink[] {
  return Object.values(projectsData).map((cs) => ({
    href: `/case-study/${cs.slug}`,
    label: `${cs.title} case study`,
  }));
}

function postLinks(): InternalLink[] {
  return Object.values(POSTS).map((p) => ({
    href: `/blog/${p.slug}`,
    label: p.title,
  }));
}

/**
 * Turn a post's markdown-ish `content` field into sections. Headings used to be
 * stripped to bare text, which flattened every article into an undifferentiated
 * run of paragraphs; they now survive as <h2>. List markers and bold markers are
 * still dropped, since the result is read, not styled.
 */
function contentToSections(content: string): PageSection[] {
  const sections: PageSection[] = [{ paragraphs: [] }];

  for (const raw of content.split('\n')) {
    const line = raw.trim();
    if (!line) continue;

    const heading = line.match(/^#{1,6}\s*(.+)$/);
    if (heading) {
      sections.push({ heading: heading[1].replace(/\*\*/g, ''), paragraphs: [] });
      continue;
    }

    sections[sections.length - 1].paragraphs!.push(
      line.replace(/^\d+\.\s*/, '').replace(/\*\*/g, '')
    );
  }

  return sections.filter((s) => s.heading || s.paragraphs?.length);
}

function buildRoutes(): Route[] {
  const allCaseStudies = caseStudyLinks();
  const allPosts = postLinks();

  const routes: Route[] = STATIC_PAGES.map((p) => {
    // Static pages link out to the content hubs: the homepage leads to the
    // work, the journal index leads to the articles it indexes.
    let related: InternalLink[];
    if (p.path === '/') {
      related = [...allCaseStudies, { href: '/blog', label: 'The Journal' }];
    } else if (p.path === '/blog') {
      related = allPosts;
    } else {
      related = [
        { href: '/', label: 'Home' },
        { href: '/blog', label: 'The Journal' },
        { href: '/free-audit', label: 'Free website audit' },
      ].filter((l) => l.href !== p.path);
    }

    return {
      path: p.path,
      title: p.title,
      description: p.description,
      ogType: p.ogType,
      // ContactPage, service ItemList, and FAQPage belong to the homepage only.
      // They used to be hardcoded in index.html, which put them on every route.
      jsonLd: p.path === '/' ? homeSchemas : undefined,
      heading: p.heading,
      sections: p.sections,
      related: related.slice(0, MAX_RELATED),
      priority: p.priority,
      changefreq: p.changefreq,
      lastmod: p.lastmod,
      llmsLabel: p.heading,
      ...(p.path === '/'
        ? {
            image: `${SITE}/dillan-profile.webp`,
            imageTitle:
              'Dillan Darcheville, Web Designer & Developer, Canvex Studio, New York',
          }
        : {}),
    };
  });

  for (const post of Object.values(POSTS)) {
    const self = `/blog/${post.slug}`;
    routes.push({
      path: self,
      title: post.seoTitle,
      description: post.description,
      ogType: 'article',
      image: post.image,
      jsonLd: blogPostSchemas(post),
      heading: post.title,
      sections: [
        { paragraphs: [`${post.category}. ${post.date}. ${post.readTime}.`] },
        ...contentToSections(post.content),
      ],
      related: [
        { href: '/blog', label: 'All articles in The Journal' },
        ...allPosts.filter((l) => l.href !== self),
      ].slice(0, MAX_RELATED),
      priority: 0.8,
      changefreq: 'monthly',
      lastmod: post.isoDate,
      llmsLabel: `The Journal: ${post.title}`,
      imageTitle: `${post.title}, Canvex Studio`,
    });
  }

  for (const cs of Object.values(projectsData)) {
    const self = `/case-study/${cs.slug}`;
    routes.push({
      path: self,
      title: `${cs.title} Case Study | Canvex Studio`,
      description: cs.metaDescription,
      ogType: 'article',
      image: cs.image,
      jsonLd: caseStudySchemas(cs),
      heading: `${cs.title} Case Study`,
      // Mirrors the section order of src/pages/CaseStudy.tsx so the crawlable
      // copy and the rendered page describe the project the same way.
      sections: [
        { paragraphs: [`Client: ${cs.client}. Role: ${cs.role}. Duration: ${cs.duration}.`] },
        { heading: 'Overview', paragraphs: [cs.overview] },
        { heading: 'Challenge', paragraphs: [cs.challenge] },
        { heading: 'Solution', paragraphs: [cs.solution] },
        { heading: 'Results', items: cs.results },
        { heading: 'Built With', items: cs.techStack },
      ],
      related: [
        { href: '/', label: 'More selected work' },
        ...allCaseStudies.filter((l) => l.href !== self),
      ].slice(0, MAX_RELATED),
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: CASE_STUDY_LASTMOD,
      llmsLabel: `Case study: ${cs.title}`,
      imageTitle: `${cs.title}, Web Design Case Study by Canvex Studio`,
    });
  }

  return routes;
}

/** Replace a <meta> tag's content attribute, matching on the whole tag. */
function setMeta(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, 'i');
  if (!re.test(html)) {
    console.warn(`  ! no <meta ${attr}="${key}"> in template, skipped`);
    return html;
  }
  return html.replace(re, `$1${esc(value)}$2`);
}

/** One section of the crawlable block: optional <h2>, prose, optional <ul>. */
function renderSection(section: PageSection, indent: string): string {
  const out: string[] = [];
  if (section.heading) out.push(`<h2>${esc(section.heading)}</h2>`);
  for (const p of section.paragraphs ?? []) out.push(`<p>${esc(p)}</p>`);
  if (section.items?.length) {
    out.push('<ul>');
    for (const item of section.items) out.push(`  <li>${esc(item)}</li>`);
    out.push('</ul>');
  }
  return out.join(`\n${indent}`);
}

/**
 * The page's real content, structured. Sits inside #root so React's
 * createRoot().render() clears it on hydration; a crawler without JS gets the
 * page's own headings, prose, and outbound links instead of homepage
 * boilerplate. It is visually hidden inline (not display:none, so screen
 * readers still announce it) because the gap between first paint and JS
 * finishing hydration is real on a hard refresh — without this, sighted
 * visitors briefly see this raw text flash before the styled hero takes over.
 */
function renderFallback(route: Route): string {
  const srOnly =
    'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
  const indent = '        ';

  const parts = [
    `<h1>${esc(route.heading)}</h1>`,
    ...route.sections.map((s) => renderSection(s, indent)),
  ];

  if (route.related.length) {
    parts.push(
      '<h2>Explore</h2>',
      '<nav aria-label="Related pages">',
      ...route.related.map((l) => `  <a href="${esc(l.href)}">${esc(l.label)}</a>`),
      '</nav>'
    );
  }

  return (
    `<div id="root">\n      <div style="${srOnly}">\n${indent}` +
    parts.join(`\n${indent}`) +
    `\n      </div>\n    </div>`
  );
}

/**
 * Navigation chrome for a JS-less visitor, headed by this page's own
 * description. Deliberately carries no <h1> and none of the fallback's prose:
 * both blocks are visible to a non-JS crawler at once, so anything repeated
 * here is repeated on every one of the 14 pages. The address is homepage-only
 * for the same reason — the LocalBusiness JSON-LD in <head> already carries it
 * site-wide.
 */
function renderNoscript(route: Route): string {
  const nav = PRIMARY_NAV.map((l) => {
    const current = l.href === route.path;
    return `<a href="${esc(l.href)}"${current ? ' aria-current="page"' : ''}>${esc(l.label)}</a>`;
  }).join('\n        ');

  const address =
    route.path === '/'
      ? [
          '      <address itemscope itemtype="https://schema.org/LocalBusiness">',
          '        <span itemprop="name">Canvex Studio</span><br />',
          '        <span itemprop="addressLocality">New York</span>, <span itemprop="addressRegion">NY</span> <span itemprop="postalCode">10001</span><br />',
          '        <a href="mailto:canvexstudio@gmail.com" itemprop="email">canvexstudio@gmail.com</a>',
          '      </address>',
        ]
      : [];

  return [
    '<noscript id="crawler-fallback">',
    `      <p><strong>${esc(route.heading)}</strong> — ${esc(route.description)}</p>`,
    '      <nav aria-label="Primary">',
    `        ${nav}`,
    '      </nav>',
    ...address,
    '    </noscript>',
  ].join('\n');
}

function renderRoute(template: string, route: Route): string {
  const url = route.path === '/' ? `${SITE}/` : `${SITE}${route.path}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(route.title)}</title>`);
  html = html.replace(
    /(<link rel="canonical" href=")[^"]*(")/i,
    `$1${esc(url)}$2`
  );

  html = setMeta(html, 'name', 'description', route.description);
  html = setMeta(html, 'property', 'og:title', route.title);
  html = setMeta(html, 'property', 'og:description', route.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:type', route.ogType);
  html = setMeta(html, 'name', 'twitter:title', route.title);
  html = setMeta(html, 'name', 'twitter:description', route.description);

  if (route.image) {
    html = setMeta(html, 'property', 'og:image', route.image);
    html = setMeta(html, 'property', 'og:image:alt', route.title);
    html = setMeta(html, 'name', 'twitter:image', route.image);
    html = setMeta(html, 'name', 'twitter:image:alt', route.title);
  }

  // Page-level JSON-LD, using the same id useSEO() writes to so React replaces
  // this exact node on hydration instead of appending a duplicate.
  if (route.jsonLd?.length) {
    const script = `<script type="application/ld+json" id="page-jsonld">${JSON.stringify(
      route.jsonLd
    ).replace(/</g, '\\u003c')}</script>`;
    html = html.replace('</head>', `  ${script}\n  </head>`);
  }

  html = html.replace('<div id="root"></div>', renderFallback(route));

  // Per-route <noscript>. Matching on the id rather than the bare tag avoids
  // the font-stylesheet <noscript> higher up in <head>.
  const noscriptRe = /<noscript id="crawler-fallback">[\s\S]*?<\/noscript>/i;
  if (!noscriptRe.test(html)) {
    throw new Error(
      'prerender: no <noscript id="crawler-fallback"> found in the template. ' +
        'index.html must keep that id, or every route ships the homepage noscript.'
    );
  }
  html = html.replace(noscriptRe, renderNoscript(route));

  return html;
}

/**
 * sitemap.xml, generated from the same route list that produced the HTML.
 * It used to be hand-maintained in public/sitemap.xml and had drifted to 11 of
 * 14 URLs, silently omitting /free-audit. Generating it removes that failure
 * mode: a route that exists is a route that is listed.
 */
function renderSitemap(routes: Route[]): string {
  const entries = routes
    .map((r) => {
      const loc = r.path === '/' ? `${SITE}/` : `${SITE}${r.path}`;
      const image =
        r.image && r.imageTitle
          ? `\n    <image:image>\n` +
            `      <image:loc>${esc(r.image)}</image:loc>\n` +
            `      <image:title>${esc(r.imageTitle)}</image:title>\n` +
            `    </image:image>`
          : '';
      return (
        `  <url>\n` +
        `    <loc>${esc(loc)}</loc>\n` +
        `    <lastmod>${r.lastmod}</lastmod>\n` +
        `    <changefreq>${r.changefreq}</changefreq>\n` +
        `    <priority>${r.priority.toFixed(1)}</priority>${image}\n` +
        `  </url>`
      );
    })
    .join('\n');

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset\n` +
    `  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n` +
    `>\n${entries}\n</urlset>\n`
  );
}

/**
 * dist/404.html — what Vercel serves for a path matching no file on disk.
 *
 * vercel.json used to carry a catch-all rewrite to /index.html, which made
 * every unmatched URL return 200 with homepage HTML. Rewrites are consulted
 * only after the filesystem check, so that rewrite never affected the 14 real
 * routes; all it did was convert would-be 404s into 200s. With it gone, those
 * paths reach Vercel's 404 handling and this file answers them.
 *
 * Deliberately not part of buildRoutes(): it must not appear in sitemap.xml or
 * llms.txt. It ships the same shell as every other page, so React boots and the
 * router renders <NotFound /> for whatever URL the visitor actually hit.
 */
const NOT_FOUND_PAGE: Route = {
  path: '/404',
  title: 'Page Not Found | Canvex Studio',
  description:
    'That page does not exist. Browse the selected work, read The Journal, or book a free 30-minute discovery call with Canvex Studio.',
  ogType: 'website',
  heading: 'Page Not Found',
  sections: [
    {
      paragraphs: [
        'The page you asked for does not exist, or it moved. Nothing is broken on your end.',
      ],
    },
  ],
  related: [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'The Journal' },
    { href: '/free-audit', label: 'Free website audit' },
  ],
  priority: 0,
  changefreq: 'yearly',
  lastmod: CASE_STUDY_LASTMOD,
  llmsLabel: '',
};

/**
 * Force noindex and strip the canonical the template inherits from the
 * homepage. A 404 body served at an arbitrary URL must never claim to be "/".
 */
function renderNotFound(template: string): string {
  return renderRoute(template, NOT_FOUND_PAGE)
    .replace(/(<meta name="robots" content=")[^"]*(")/i, '$1noindex, follow$2')
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/>/i, '');
}

/**
 * llms.txt, generated from the same route list as sitemap.xml.
 *
 * The Portfolio and Site Pages sections come from src/data/caseStudies.ts and
 * the routes; only the editorial prose around them is hand-written, in
 * src/data/llmsContent.ts. The previous file was maintained by hand and had
 * gone three months stale while omitting /free-audit, /privacy, and /terms —
 * generating it means a route that exists is a route that is listed, the same
 * guarantee sitemap.xml already has.
 *
 * `Last updated` is the newest lastmod in the route list rather than the build
 * date, so rebuilding without a content change does not claim a fresh revision.
 */
function renderLlms(routes: Route[]): string {
  const lastUpdated = routes.reduce((max, r) => (r.lastmod > max ? r.lastmod : max), '');

  const portfolio = Object.values(projectsData)
    .map((cs) =>
      [
        `### ${cs.title}`,
        cs.metaDescription,
        `- Result: ${cs.results.join(', ')}`,
        `- Stack: ${cs.techStack.join(', ')}`,
        `- Live: ${cs.link}`,
        `- Case Study: ${SITE}/case-study/${cs.slug}`,
      ].join('\n')
    )
    .join('\n\n');

  const pages = routes
    .map((r) => `- ${r.llmsLabel}: ${r.path === '/' ? `${SITE}/` : `${SITE}${r.path}`}`)
    .concat(`- Sitemap: ${SITE}/sitemap.xml`)
    .join('\n');

  return (
    `# Canvex Studio: AI Knowledge File\n` +
    `# ${SITE}/llms.txt\n` +
    `# Generated at build time from the site's route list. Do not edit by hand.\n` +
    `# Last updated: ${lastUpdated}\n\n` +
    `${LLMS_PROSE_HEAD}\n\n` +
    `## Portfolio\n\n${portfolio}\n\n` +
    `## Site Pages\n\n${pages}\n\n` +
    `${LLMS_PROSE_TAIL}\n`
  );
}

function main(): void {
  const templatePath = path.join(DIST, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('prerender: dist/index.html not found. Run `vite build` first.');
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const routes = buildRoutes();

  for (const route of routes) {
    const html = renderRoute(template, route);
    const outDir = route.path === '/' ? DIST : path.join(DIST, route.path);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
    console.log(`  prerendered ${route.path.padEnd(22)} ${route.title}`);
  }

  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), renderSitemap(routes), 'utf-8');
  console.log(`  generated sitemap.xml    ${routes.length} URLs`);

  fs.writeFileSync(path.join(DIST, 'llms.txt'), renderLlms(routes), 'utf-8');
  console.log(`  generated llms.txt       ${routes.length} URLs`);

  fs.writeFileSync(path.join(DIST, '404.html'), renderNotFound(template), 'utf-8');
  console.log('  generated 404.html       noindex, excluded from sitemap');

  console.log(`\nprerender: wrote ${routes.length} routes`);
}

main();
