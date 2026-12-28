/**
 * Build-time prerenderer (static site generation).
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server entry). For every
 * route it renders the real React tree to HTML with react-dom/static, wraps it in the
 * client build's index.html, and writes one file per route with that route's own
 * title, description, canonical, Open Graph/Twitter tags and JSON-LD. Every page
 * therefore ships its complete visible content in the initial HTML; the client bundle
 * hydrates it (src/main.tsx) instead of replacing it.
 *
 * It also writes dist/404.html (served with a 404 status for unknown URLs), and
 * sitemap.xml / sitemap-index.xml generated from the same route list.
 *
 * Run: pnpm build   (vite build && vite build --ssr ... && tsx scripts/prerender.ts)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { POSTS } from '../src/data/posts';
import { projectsData } from '../src/data/caseStudies';
import { STATIC_PAGES } from '../src/data/staticPages';
import { blogIndexSchemas, blogPostSchemas, caseStudySchemas, homeSchemas, OG_IMAGE, serviceSchemas, SITE, workSchemas } from '../src/data/schemas';
import { sortedPosts } from '../src/data/posts';
import { SERVICE_LINKS, WORK_LINKS } from '../src/data/nav';
import { SERVICES, servicePath } from '../src/data/services';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SSR_ENTRY = path.join(ROOT, 'dist-ssr', 'entry-server.js');

interface Route {
  path: string;
  title: string;
  description: string;
  ogType: string;
  image?: string;
  jsonLd?: object[];
  priority: number;
  changefreq: string;
  lastmod: string;
  /** Optional <image:image> entry for sitemap.xml. */
  imageTitle?: string;
}

/**
 * Case studies carry no per-project date, so they share one. Bump this when a
 * case study's copy is revised so Google sees the page as genuinely updated.
 */
const CASE_STUDY_LASTMOD = '2026-12-27';

/** Escape for use inside an HTML attribute value or text node. */
function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Cloudflare's Email Obfuscation (Scrape Shield) rewrites every address in the HTML
 * into a JS-decoded placeholder, so crawlers, AI assistants and no-JS visitors saw
 * "[email protected]" instead of the studio's contact address. Cloudflare's own
 * documented opt-out is to wrap content in these comments. React's hydration skips
 * comment nodes it doesn't own, so this is safe inside #root.
 */
function emailOff(appHtml: string): string {
  return `<!--email_off-->${appHtml}<!--/email_off-->`;
}

/** og:image, twitter:image and sitemap image URLs must be absolute. */
function abs(url: string): string {
  return /^https?:\/\//.test(url) ? url : `${SITE}${url.startsWith('/') ? '' : '/'}${url}`;
}

/** nav.ts repeats a few titles to keep the first download small. Refuse to ship a mismatch. */
function assertNavMatches() {
  const same = (x: unknown, y: unknown, what: string) => {
    if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`src/data/nav.ts is out of date: ${what}`);
  };
  same(SERVICE_LINKS, SERVICES.map((s) => [s.name, servicePath(s)]), 'SERVICE_LINKS');
  same(WORK_LINKS, Object.values(projectsData).map((p) => [p.title, `/case-study/${p.slug}`]), 'WORK_LINKS');
}

function staticJsonLd(route: string): object[] | undefined {
  if (route === '/') return homeSchemas;
  if (route === '/work') return workSchemas(Object.values(projectsData));
  if (route === '/blog') return blogIndexSchemas(sortedPosts());
  const service = SERVICES.find((s) => servicePath(s) === route);
  return service ? serviceSchemas(service) : undefined;
}

function buildRoutes(): Route[] {
  assertNavMatches();
  const routes: Route[] = STATIC_PAGES.map((p) => ({
    path: p.path,
    title: p.title,
    description: p.description,
    ogType: p.ogType,
    // ContactPage, service ItemList, and FAQPage belong to the homepage only.
    // They used to be hardcoded in index.html, which put them on every route.
    jsonLd: staticJsonLd(p.path),
    priority: p.priority,
    changefreq: p.changefreq,
    lastmod: p.lastmod,
    ...(p.path === '/'
      ? {
          image: OG_IMAGE,
          imageTitle: 'Canvex Studio: websites built to be found by people, by Google and by AI',
        }
      : {}),
  }));

  for (const post of Object.values(POSTS)) {
    routes.push({
      path: `/blog/${post.slug}`,
      title: post.seoTitle,
      description: post.description,
      ogType: 'article',
      image: `${SITE}/og/${post.slug}.jpg`,
      jsonLd: blogPostSchemas(post),
      priority: 0.8,
      changefreq: 'monthly',
      lastmod: post.isoDate,
    });
  }

  for (const cs of Object.values(projectsData)) {
    routes.push({
      path: `/case-study/${cs.slug}`,
      title: `${cs.title} Case Study | Canvex Studio`,
      description: cs.metaDescription,
      ogType: 'article',
      image: `${SITE}/og/${cs.slug}.jpg`,
      jsonLd: caseStudySchemas(cs),
      priority: 0.9,
      changefreq: 'monthly',
      lastmod: CASE_STUDY_LASTMOD,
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
  // A function, not a string: in a string, the "$1" of "$1,500" is a group reference.
  return html.replace(re, (_m, before: string, after: string) => before + esc(value) + after);
}

function renderRoute(template: string, route: Route, appHtml: string): string {
  const url = route.path === '/' ? `${SITE}/` : `${SITE}${route.path}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${esc(route.title)}</title>`);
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
    html = html.replace('</head>', () => `  ${script}\n  </head>`);
  }

  html = html.replace('<div id="root"></div>', () => `<div id="root">${emailOff(appHtml)}</div>`);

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
 * The 404 page. Vercel serves dist/404.html, with a 404 status, for any URL that
 * has no file of its own (there is deliberately no catch-all rewrite). It must not
 * claim a canonical or be indexable, and main.tsx renders it fresh (data-404) rather
 * than hydrating, because it can be served for any unknown path.
 */
function render404(template: string, appHtml: string): string {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>Page not found | Canvex Studio</title>`);
  html = setMeta(html, 'name', 'description', 'This page could not be found. Browse selected work or the journal from Canvex Studio, New York.');
  html = html.replace(/\s*<link rel="canonical"[^>]*>/i, '');
  html = html.replace(/(<meta name="robots" content=")[^"]*(")/i, '$1noindex, follow$2');
  html = html.replace('<html lang="en">', '<html lang="en" data-404>');
  html = html.replace('<div id="root"></div>', () => `<div id="root">${emailOff(appHtml)}</div>`);
  return html;
}

/** sitemap-index.xml: the conventional entry point, pointing at sitemap.xml. */
function renderSitemapIndex(routes: Route[]): string {
  const lastmod = routes.map((r) => r.lastmod).sort().pop();
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `  <sitemap>\n` +
    `    <loc>${SITE}/sitemap.xml</loc>\n` +
    `    <lastmod>${lastmod}</lastmod>\n` +
    `  </sitemap>\n` +
    `</sitemapindex>\n`
  );
}

async function main(): Promise<void> {
  const templatePath = path.join(DIST, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('prerender: dist/index.html not found. Run `vite build` first.');
    process.exit(1);
  }
  if (!fs.existsSync(SSR_ENTRY)) {
    console.error('prerender: dist-ssr/entry-server.js not found. Run `vite build --ssr src/entry-server.tsx --outDir dist-ssr` first.');
    process.exit(1);
  }

  const { render } = (await import(pathToFileURL(SSR_ENTRY).href)) as {
    render: (url: string) => Promise<string>;
  };

  // Preload the two faces the first screen is set in (Geist, and Instrument Serif for
  // the italic word in the headline). Without this they are only discovered once the
  // CSS is parsed, and the late swap reflows the headline and shifts what's below it.
  const fonts = fs.readdirSync(path.join(DIST, 'assets'))
    .filter((f) => /^(geist-latin-wght-normal|instrument-serif-latin-400-italic)-.*\.woff2$/.test(f));
  const preloads = fonts
    .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
    .join('\n    ');
  const template = fs.readFileSync(templatePath, 'utf-8').replace('</head>', `  ${preloads}\n  </head>`);
  const routes = buildRoutes();

  for (const route of routes) {
    const appHtml = await render(route.path);
    const html = renderRoute(template, route, appHtml);
    const outDir = route.path === '/' ? DIST : path.join(DIST, route.path);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
    console.log(`  prerendered ${route.path.padEnd(42)} ${appHtml.length.toString().padStart(7)} B  ${route.title}`);
  }

  fs.writeFileSync(path.join(DIST, '404.html'), render404(template, await render('/404')), 'utf-8');
  console.log('  prerendered 404.html');

  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), renderSitemap(routes), 'utf-8');
  fs.writeFileSync(path.join(DIST, 'sitemap-index.xml'), renderSitemapIndex(routes), 'utf-8');
  console.log(`  generated sitemap.xml + sitemap-index.xml   ${routes.length} URLs`);

  console.log(`\nprerender: wrote ${routes.length} routes + 404`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
