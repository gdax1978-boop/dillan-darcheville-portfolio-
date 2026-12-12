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
    deliverables: ['Strategy & creative direction', 'A consistent look across every page', 'Custom-built, no templates', 'Fast loading and secure'],
    beam: '#CFFAFE',
  },
  {
    key: 'seo',
    name: 'SEO',
    fullName: 'Search Engine Optimization (SEO)',
    outcome: 'Rank for the searches that bring in revenue, not vanity traffic.',
    deliverables: ['Search set-up Google can read', 'Pages organised around what people search', 'Showing up in local searches', 'Pages that load fast on phones'],
    beam: '#6EE7F9',
  },
  {
    key: 'aeo',
    name: 'AEO',
    fullName: 'Answer Engine Optimization (AEO)',
    outcome: 'Become the answer in snippets, People Also Ask and AI Overviews.',
    deliverables: ['Pages built around real customer questions', 'Clear answers placed first', 'FAQs and how-to guides', 'Labels that tell Google who you are'],
    beam: '#38BDF8',
  },
  {
    key: 'geo',
    name: 'GEO',
    fullName: 'Generative Engine Optimization (GEO)',
    outcome: 'Get named and cited when buyers ask ChatGPT, Perplexity or Gemini for a recommendation.',
    deliverables: ['The same business details everywhere online', 'A guide file for ChatGPT and other AI tools', 'Clear facts they can quote, with your name on them', 'Tracking when AI mentions you'],
    beam: '#8B9CFF',
  },
];
