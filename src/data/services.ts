// The four services, shared by the homepage (src/components/Services.tsx), the
// JSON-LD (src/data/schemas.ts, index.html) and the AI-facing files, so the site and
// its structured data always describe the same offer.

export interface Service {
  key: 'design' | 'seo' | 'aeo' | 'geo';
  /** Short label used on the page. */
  name: string;
  /** Full name for structured data and AI-facing text. */
  fullName: string;
  outcome: string;
  deliverables: string[];
  /** This service's beam colour in the hero prism; reused on the services list. */
  beam: string;
}

// The four services: one build, four ways to be found. Outcome lines from the
// positioning brief; deliverables are what each engagement actually includes.
export const SERVICES: Service[] = [
  {
    key: 'design',
    name: 'Design & Build',
    fullName: 'Website Design & Development',
    outcome: 'A site that earns trust in seconds and converts the visitors it gets.',
    deliverables: ['Strategy & creative direction', 'UI design system', 'Custom build on React or Astro', 'Performance & security hardening'],
    beam: '#CFFAFE',
  },
  {
    key: 'seo',
    name: 'SEO',
    fullName: 'Search Engine Optimization (SEO)',
    outcome: 'Rank for the searches that bring in revenue, not vanity traffic.',
    deliverables: ['Technical SEO', 'On-page & content architecture', 'Local SEO', 'Core Web Vitals'],
    beam: '#6EE7F9',
  },
  {
    key: 'aeo',
    name: 'AEO',
    fullName: 'Answer Engine Optimization (AEO)',
    outcome: 'Become the answer in snippets, People Also Ask and AI Overviews.',
    deliverables: ['Question-led content structure', 'Answer-first copy', 'FAQ & how-to formatting', 'Entity-rich schema'],
    beam: '#38BDF8',
  },
  {
    key: 'geo',
    name: 'GEO',
    fullName: 'Generative Engine Optimization (GEO)',
    outcome: 'Get named and cited when buyers ask ChatGPT, Perplexity or Gemini for a recommendation.',
    deliverables: ['Entity consistency across the web', 'llms.txt & AI crawler policy', 'Quotable facts & clear authorship', 'AI visibility tracking'],
    beam: '#8B9CFF',
  },
];
