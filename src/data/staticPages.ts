// Metadata for routes whose content is not driven by src/data/posts.ts or
// src/data/caseStudies.ts. Consumed by scripts/prerender.ts at build time.
//
// `title` and `description` MUST match the useSEO() call in the matching page
// component, otherwise the prerendered HTML and the hydrated DOM disagree and
// Google sees a different title on each crawl pass.

import { SERVICES, servicePath } from './services';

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
      'Websites for small businesses, designed and built by one person in New York and set up for Google and AI search. From $1,500. Free 30-minute call.',
    ogType: 'website',
    priority: 1.0,
    changefreq: 'weekly',
    lastmod: '2026-12-27',
  },
  {
    path: '/work',
    title: 'Work | Client Websites by Canvex Studio, New York',
    description:
      'Client websites designed and built by Canvex Studio: e-commerce, financial services, coaching and wellness sites, each built to be found by Google and AI.',
    ogType: 'website',
    priority: 0.9,
    changefreq: 'monthly',
    lastmod: '2026-12-27',
  },
  ...SERVICES.map((service): StaticPage => ({
    path: servicePath(service),
    title: service.metaTitle,
    description: service.metaDescription,
    ogType: 'website',
    priority: 0.9,
    changefreq: 'monthly',
    lastmod: '2026-12-27',
  })),
  {
    path: '/blog',
    title: 'Journal: Websites, Search & AI Visibility | Canvex Studio',
    description:
      'Plain-English writing on websites, search and AI visibility for business owners, plus design and engineering notes, by Dillan Darcheville of Canvex Studio.',
    ogType: 'website',
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: '2026-12-27',
  },
  {
    path: '/free-audit',
    title: 'Free Website & AI Visibility Audit | Canvex Studio',
    description:
      'Check your website for free: can Google and AI assistants read it, how fast is it on a phone, and is it secure? Real measurements in about 30 seconds.',
    ogType: 'website',
    priority: 0.9,
    changefreq: 'monthly',
    lastmod: '2026-12-27',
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
