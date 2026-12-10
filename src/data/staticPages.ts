// Metadata for routes whose content is not driven by src/data/posts.ts or
// src/data/caseStudies.ts. Consumed by scripts/prerender.ts at build time.
//
// `title` and `description` MUST match the useSEO() call in the matching page
// component, otherwise the prerendered HTML and the hydrated DOM disagree and
// Google sees a different title on each crawl pass.

export interface StaticPage {
  path: string;
  title: string;
  description: string;
  ogType: string;
  /** sitemap.xml <priority>. Higher means "crawl this first". */
  priority: number;
  /** sitemap.xml <changefreq>. */
  changefreq: 'weekly' | 'monthly' | 'yearly';
  /** sitemap.xml <lastmod>, ISO date. Bump when the page's copy changes. */
  lastmod: string;
}

export const STATIC_PAGES: StaticPage[] = [
  {
    path: '/',
    title: 'Canvex Studio | Web Design, SEO, AEO & GEO in New York',
    description:
      'Websites built to be found by people, Google and AI. Web design, SEO, AEO and GEO in one build, from a founder-led studio in New York.',
    ogType: 'website',
    priority: 1.0,
    changefreq: 'weekly',
    lastmod: '2026-12-10',
  },
  {
    path: '/work',
    title: 'Work | Client Websites by Canvex Studio, New York',
    description:
      'Client websites designed and built by Canvex Studio: e-commerce, financial services, coaching and wellness sites, each built to be found by Google and AI.',
    ogType: 'website',
    priority: 0.9,
    changefreq: 'monthly',
    lastmod: '2026-12-10',
  },
  {
    path: '/blog',
    title: 'The Journal | Design & Development Insights, Canvex Studio',
    description:
      'Web design and development insights by Dillan Darcheville of Canvex Studio, New York. Deep dives on UI design, React engineering, and creative direction.',
    ogType: 'website',
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: '2026-09-24',
  },
  {
    path: '/free-audit',
    title: 'Free Website Audit, Real Lighthouse Data | Canvex Studio',
    description:
      'Free instant website audit using real Google Lighthouse data: Core Web Vitals, SEO, performance and accessibility scored live. By Canvex Studio, New York.',
    ogType: 'website',
    priority: 0.9,
    changefreq: 'monthly',
    lastmod: '2026-09-24',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Canvex Studio',
    description: 'How Canvex Studio collects, uses, and protects your personal information.',
    ogType: 'website',
    priority: 0.3,
    changefreq: 'yearly',
    lastmod: '2026-07-02',
  },
  {
    path: '/terms',
    title: 'Terms of Service | Canvex Studio',
    description: 'Terms and conditions governing the use of Canvex Studio services and website.',
    ogType: 'website',
    priority: 0.3,
    changefreq: 'yearly',
    lastmod: '2026-07-02',
  },
];
