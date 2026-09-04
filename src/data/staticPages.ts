// Metadata for routes whose content is not driven by src/data/posts.ts or
// src/data/caseStudies.ts. Consumed by scripts/prerender.ts at build time.
//
// `title` and `description` MUST match the useSEO() call in the matching page
// component, otherwise the prerendered HTML and the hydrated DOM disagree and
// Google sees a different title on each crawl pass.

/**
 * One section of the crawlable fallback block. `heading` becomes an <h2>, and
 * is omitted for lead copy that belongs directly under the <h1>. `items`
 * becomes a <ul>, for content that is a list rather than prose.
 */
export interface PageSection {
  heading?: string;
  paragraphs?: string[];
  items?: string[];
}

export interface StaticPage {
  path: string;
  title: string;
  description: string;
  ogType: string;
  /** Rendered into the crawlable fallback block as its <h1>. Plain text. */
  heading: string;
  /**
   * Rendered into the crawlable fallback block. Mirror the real section
   * structure of the page component so a crawler sees the shape a reader does,
   * not one undifferentiated wall of text.
   *
   * Do not repeat `description` here. That string is what the per-route
   * <noscript> block prints; duplicating it puts the same sentence on the page
   * twice, which is the bug this structure replaced.
   */
  sections: PageSection[];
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
    title: 'Dillan Darcheville | Web Designer & Developer, New York',
    description:
      'New York-based web designer and developer specializing in creative direction, interface design, web development, and experience design for brands globally.',
    ogType: 'website',
    heading: 'Dillan Darcheville, Web Designer & Developer, New York',
    sections: [
      {
        paragraphs: [
          'Canvex Studio is the independent design and engineering practice of Dillan Darcheville, working from New York with brands worldwide. Every engagement is handled by the founder directly, from the first call through launch.',
        ],
      },
      {
        heading: 'Services',
        items: [
          'Creative Direction: brand strategy, mood direction, and narrative design.',
          'Interface Design: high-fidelity UI systems and component libraries.',
          'Web Development: React, TypeScript, Next.js, Tailwind CSS, and Vite.',
          'Experience Design: user journey mapping, UX audits, and conversion rate optimization.',
        ],
      },
      {
        heading: 'Selected Work',
        paragraphs: [
          'Lumina Real Estate, a cinematic property platform; Volt Fitness, a high-contrast fitness app UI; Osteria Roasters, a narrative-driven Shopify storefront; and Game Changers Gear, a custom uniform e-commerce platform.',
        ],
      },
      {
        heading: 'Pricing',
        paragraphs: [
          'Landing pages and portfolio sites start at $1,500. Full brand and web builds range from $3,500 to $10,000 and up. Most projects are delivered within 2 weeks of kickoff.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Based in New York, NY 10001. Serving clients globally. Email: canvexstudio@gmail.com. Book a free 30-minute discovery call: calendly.com/canvexstudio/30min',
        ],
      },
    ],
    priority: 1.0,
    changefreq: 'weekly',
    lastmod: '2026-09-04',
  },
  {
    path: '/blog',
    title: 'The Journal | Canvex Studio: Design & Development Insights',
    description:
      'Web design and development insights by Dillan Darcheville of Canvex Studio, New York. Deep dives on UI design, React engineering, and creative direction.',
    ogType: 'website',
    heading: 'The Journal, Canvex Studio',
    sections: [
      {
        paragraphs: [
          'Long-form writing on how these interfaces actually get built: engineering notes, design reasoning, and the tradeoffs behind the work in the portfolio.',
        ],
      },
      {
        heading: 'Topics',
        items: [
          'Interface design and design systems',
          'React and TypeScript engineering',
          'Motion, animation, and interaction design',
          'Typography and creative direction',
        ],
      },
    ],
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: '2026-09-04',
  },
  {
    path: '/free-audit',
    title: 'Free Website Audit | Canvex Studio: Real Google Lighthouse Report',
    description:
      'Get a free instant website audit powered by real Google Lighthouse data: Core Web Vitals, SEO, performance, and accessibility scored live. Built by Canvex Studio, New York.',
    ogType: 'website',
    heading: 'Free Website Audit, Real Google Lighthouse Data',
    sections: [
      {
        paragraphs: [
          'Enter any URL and the tool runs it through Google Lighthouse, then translates the raw scores into a plain-English action plan. No signup, no email gate.',
        ],
      },
      {
        heading: 'What It Measures',
        items: [
          'Core Web Vitals: LCP, CLS, and INP',
          'Performance: load time, render blocking, and asset weight',
          'SEO: metadata, crawlability, and structured data',
          'Accessibility: contrast, labelling, and semantic structure',
        ],
      },
      {
        heading: 'Who Runs It',
        paragraphs: [
          'Built and operated by Canvex Studio, a New York web design and development studio. Email: canvexstudio@gmail.com',
        ],
      },
    ],
    priority: 0.9,
    changefreq: 'monthly',
    lastmod: '2026-09-04',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Canvex Studio',
    description: 'How Canvex Studio collects, uses, and protects your personal information.',
    ogType: 'website',
    heading: 'Privacy Policy',
    sections: [
      {
        paragraphs: [
          'What Canvex Studio collects when you use canvexstudio.com or engage the studio, how that information is used and stored, which third-party processors are involved, and the rights you hold over your own data.',
        ],
      },
    ],
    priority: 0.3,
    changefreq: 'yearly',
    lastmod: '2026-07-02',
  },
  {
    path: '/terms',
    title: 'Terms of Service | Canvex Studio',
    description: 'Terms and conditions governing the use of Canvex Studio services and website.',
    ogType: 'website',
    heading: 'Terms of Service',
    sections: [
      {
        paragraphs: [
          'The conditions governing use of this website and engagement of Canvex Studio services, covering scope of work, payment, intellectual property, and liability.',
        ],
      },
    ],
    priority: 0.3,
    changefreq: 'yearly',
    lastmod: '2026-07-02',
  },
];
