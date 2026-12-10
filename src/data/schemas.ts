// Pure JSON-LD builders shared by the page components (runtime) and
// scripts/prerender.ts (build time). Keeping one implementation means the
// schema in the prerendered HTML can never drift from the schema React
// injects after hydration.

import type { Post } from './posts';
import type { ProjectData } from './caseStudies';
import { HOME_FAQS } from './faqs';
import { SERVICES } from './services';

export const SITE = 'https://www.canvexstudio.com';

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
  logo: { '@type': 'ImageObject', url: `${SITE}/dillan-profile.webp` },
};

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
    timeRequired: post.readTime,
    inLanguage: 'en-US',
    author: AUTHOR,
    publisher: PUBLISHER,
    image: { '@type': 'ImageObject', url: post.image, width: 2000, height: 1333 },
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
      item: { '@id': `${SITE}/#service-${svc.key === 'design' ? 'web-design' : svc.key}` },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    // Built from the same list the page renders, so schema and visible text match.
    mainEntity: HOME_FAQS.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
];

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
