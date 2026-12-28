// Pure JSON-LD builders shared by the page components (runtime) and
// scripts/prerender.ts (build time). Keeping one implementation means the
// schema in the prerendered HTML can never drift from the schema React
// injects after hydration.

import { OG_IMAGE, SITE } from './site';
import type { Post } from './posts';
import { readMinutes } from '../lib/readTime';
import type { ProjectData } from './caseStudies';
import { HOME_FAQS } from './faqs';
import { SERVICES, servicePath, type Service } from './services';

export { SITE, OG_IMAGE };

const AUTHOR = {
  '@type': 'Person',
  name: 'Dillan Darcheville',
  url: `${SITE}/`,
  jobTitle: 'Founder, Canvex Studio',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New York',
    addressRegion: 'NY',
    addressCountry: 'US',
  },
};

const PUBLISHER = {
  '@type': 'Organization',
  name: 'Canvex Studio',
  url: SITE,
  logo: { '@type': 'ImageObject', url: `${SITE}/canvex-logo.webp` },
};

/** The @id each service already has in index.html's site-wide graph. */
const serviceId = (s: Service) => `${SITE}/#service-${s.key === 'design' ? 'web-design' : s.key}`;

const faqPage = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

/** /services/<slug>: breadcrumb, the page's subject, and the FAQ it shows. */
export function serviceSchemas(service: Service) {
  const url = `${SITE}${servicePath(service)}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: service.fullName, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      url,
      name: service.metaTitle,
      description: service.metaDescription,
      inLanguage: 'en-US',
      mainEntity: { '@id': serviceId(service) },
    },
    faqPage(service.faqs),
  ];
}

export function blogPostSchemas(post: Post) {
  const postId = post.slug;
  const wordCount = post.content.trim().split(/\s+/).length;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    wordCount,
    timeRequired: `PT${readMinutes(post)}M`,
    inLanguage: 'en-US',
    author: AUTHOR,
    publisher: PUBLISHER,
    image: { '@type': 'ImageObject', url: `${SITE}/og/${post.slug}.jpg`, width: 1200, height: 630 },
    articleSection: post.category,
    url: `${SITE}/blog/${postId}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}/blog/${postId}` },
    isPartOf: { '@type': 'Blog', '@id': `${SITE}/blog`, name: 'The Journal, Canvex Studio' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE}/blog/${postId}` },
    ],
  };

  return [articleSchema, breadcrumbSchema];
}

export function caseStudySchemas(caseStudy: ProjectData) {
  const caseStudyId = caseStudy.slug;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE}/work` },
      {
        '@type': 'ListItem',
        position: 3,
        name: caseStudy.title,
        item: `${SITE}/case-study/${caseStudyId}`,
      },
    ],
  };

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${caseStudy.title} Case Study, Canvex Studio`,
    description: caseStudy.metaDescription,
    url: `${SITE}/case-study/${caseStudyId}`,
    image: { '@type': 'ImageObject', url: /^https?:\/\//.test(caseStudy.image) ? caseStudy.image : `${SITE}${caseStudy.image}` },
    author: { '@type': 'Organization', name: 'Canvex Studio', url: SITE },
    about: {
      '@type': 'CreativeWork',
      name: caseStudy.title,
      sourceOrganization: { '@type': 'Organization', name: caseStudy.client, url: caseStudy.link },
      description: caseStudy.overview,
      creator: { '@type': 'Organization', name: 'Canvex Studio', url: SITE },
      contributor: { '@type': 'Person', name: 'Dillan Darcheville', jobTitle: caseStudy.role },
      keywords: caseStudy.techStack.join(', '),
    },
    provider: { '@type': 'Organization', name: 'Canvex Studio', url: SITE },
  };

  return [breadcrumbSchema, caseStudySchema];
}

// Homepage-only structured data. Prerendered into dist/index.html by
// scripts/prerender.ts and re-injected by Home.tsx on hydration.
export const homeSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Canvex Studio',
    description: 'Book a free 30-minute discovery call or send a message to Canvex Studio.',
    url: 'https://www.canvexstudio.com/#contact',
    mainEntity: {
      '@type': 'LocalBusiness',
      name: 'Canvex Studio',
      email: 'canvexstudio@gmail.com',
      url: 'https://www.canvexstudio.com',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Services, Canvex Studio',
    description: 'Website design and development, SEO, AEO and GEO, delivered as one build by Canvex Studio.',
    // Built from the same list the homepage renders.
    itemListElement: SERVICES.map((svc, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@id': serviceId(svc) },
    })),
  },
  // Built from the same list the page renders, so schema and visible text match.
  faqPage(HOME_FAQS),
];

/** /blog: breadcrumb + the list of articles. */
export function blogIndexSchemas(posts: Post[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE}/blog` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${SITE}/blog`,
      name: 'The Journal, Canvex Studio',
      description: 'Writing on websites, search and AI visibility, design and engineering by Dillan Darcheville.',
      url: `${SITE}/blog`,
      publisher: PUBLISHER,
      author: AUTHOR,
      blogPost: posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${SITE}/blog/${p.slug}`,
        datePublished: p.isoDate,
        articleSection: p.category,
        author: { '@type': 'Person', name: 'Dillan Darcheville' },
      })),
    },
  ];
}

/** /work: breadcrumb + the list of case studies. */
export function workSchemas(projects: ProjectData[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE}/work` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE}/work`,
      name: 'Work, Canvex Studio',
      url: `${SITE}/work`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${p.title} case study`,
          url: `${SITE}/case-study/${p.slug}`,
        })),
      },
    },
  ];
}
