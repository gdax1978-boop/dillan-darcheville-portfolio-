// The four services. One source for the homepage (src/components/Services.tsx), the
// service pages (src/pages/ServicePage.tsx), the page metadata (staticPages.ts) and
// the JSON-LD (schemas.ts), so the site and its structured data always describe the
// same offer. Keep free of React imports: scripts/prerender.ts reads it.
//
// Rules for this copy: say what the client gets in plain words, never promise a
// ranking or a recommendation, and only cite client facts that are in caseStudies.ts.

import type { FAQ } from './faqs';

export interface Service {
  key: 'design' | 'seo' | 'aeo' | 'geo';
  /** Page lives at /services/<slug>. */
  slug: string;
  /** Short label used on the page. */
  name: string;
  /** Full name for structured data and AI-facing text. */
  fullName: string;
  /** Who reads the page in this service's example on the homepage. */
  reader: string;
  outcome: string;
  /** This service's beam colour in the hero prism; reused on dark ground. */
  beam: string;
  /** The same hue, dark enough to read on paper (4.5:1 or better). */
  beamInk: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  /** The direct answer to "what is this?". Quotable on its own. */
  definition: string;
  signs: string[];
  included: { title: string; body: string }[];
  /** What this service cannot do. Stated openly. */
  limit: string;
  proof: { slug: string; text: string };
  faqs: FAQ[];
}

export const SERVICES: Service[] = [
  {
    key: 'design',
    slug: 'web-design',
    name: 'Design & Build',
    fullName: 'Website Design & Development',
    reader: 'A person',
    outcome: 'A site that earns trust in seconds and converts the visitors it gets.',
    beam: '#CFFAFE',
    beamInk: '#0A0A0B',
    metaTitle: 'Web Design & Development in New York | Canvex Studio',
    metaDescription:
      'Custom websites designed and built by one person in New York. From $1,500, live in about two weeks, with search and AI visibility built in.',
    headline: 'A website people trust, built to be found.',
    definition:
      'Canvex designs and builds custom websites for small and growing businesses. One person does the design and the code, so what you approve is what goes live, and the search and AI groundwork is part of the build instead of an extra.',
    signs: [
      'People find you, look at your site and never get in touch.',
      'Your site looks like everyone else who bought the same template.',
      'It is slow on a phone, or awkward to update.',
      'You are launching something new and need it to look established.',
    ],
    included: [
      { title: 'Direction before design', body: 'We agree what the site has to do, who it is for and what makes you the better choice. Everything after that is judged against it.' },
      { title: 'Your key pages, designed first', body: 'You see and approve real page designs before any code is written, so there are no surprises at the end.' },
      { title: 'A custom build', body: 'Written by hand, with no page builder and no theme. That keeps it fast, and it means the site can do what your business needs.' },
      { title: 'Speed, security and access', body: 'Tuned for phones, protected with modern security settings and built with accessibility in mind.' },
    ],
    limit: 'A good site cannot fix an offer people do not want. If the first call shows the problem is not the website, I will tell you.',
    proof: { slug: 'nicholas-brooklyn', text: 'A Brooklyn apothecary open since 1974 now sells from a storefront with more than 1,200 product pages.' },
    faqs: [
      { q: 'How much does a custom website cost?', a: 'A focused landing page or portfolio site starts at $1,500. A full brand and web build runs from $3,500 to $10,000 or more, and online stores start at $3,500. You get the exact figure in writing after a free call.' },
      { q: 'How long does it take?', a: 'A focused site takes about two weeks. A site with a content system, a store or custom features usually takes three to four.' },
      { q: 'Can you redesign the site I already have?', a: 'Yes. A redesign starts with an audit of what you have now, so the parts that already work for you are kept.' },
    ],
  },
  {
    key: 'seo',
    slug: 'seo',
    name: 'SEO',
    fullName: 'Search Engine Optimization (SEO)',
    reader: 'Google',
    outcome: 'Built to show up when people search for what you sell, not just for your name.',
    beam: '#6EE7F9',
    beamInk: '#0E7490',
    metaTitle: 'SEO for Small Business in New York | Canvex Studio',
    metaDescription:
      'SEO built into your website: pages Google can read, content organized around real searches, local search setup and fast loading. By Canvex Studio, New York.',
    headline: 'Show up when people search for what you sell.',
    definition:
      'Search engine optimization (SEO) is the work that helps Google find, understand and rank your pages. It covers how a site is built, what each page is about, how fast it loads and whether your business details match everywhere they appear.',
    signs: [
      'You appear when someone types your name, but not when they type what you do.',
      'Competitors with weaker work sit above you.',
      'You do not know which searches bring people to you today.',
      'Your business does not show up on the map for nearby searches.',
    ],
    included: [
      { title: 'A site Google can read', body: 'Clean page structure, correct titles and descriptions, a working sitemap, and no dead ends or duplicate pages.' },
      { title: 'Pages built around real searches', body: 'One clear page for each thing you want to be found for, written in the words your customers use.' },
      { title: 'Local search', body: 'Your name, address, hours and services stated the same way on your site and on your Google Business Profile.' },
      { title: 'Search Console, connected', body: 'Google\u2019s own free reporting, set up in your name, so you can see which searches show your site and which ones bring clicks.' },
    ],
    limit: 'Nobody can guarantee a position on Google, and rankings take months, not days. What I can control is the groundwork: pages Google can read, clear titles and fast loading.',
    proof: { slug: 'life-architect-advisors-360', text: 'A retirement-planning firm in Cherry Hill, New Jersey has a site structured for local search, with location details Google can read.' },
    faqs: [
      { q: 'How long does SEO take to work?', a: 'Usually a few months. Google has to revisit your pages, compare them with others and see how people respond. New sites and competitive searches take longer.' },
      { q: 'Can you improve the SEO on my current site?', a: 'Often, yes. The free audit shows what is holding it back. If the problems are in how the site was built, a rebuild can cost less than repairing it, and I will tell you which one applies.' },
      { q: 'Do I need SEO if I already run ads?', a: 'They do different jobs. Ads stop the day you stop paying. Pages that rank keep bringing visitors, and a faster, clearer site helps your ads too.' },
    ],
  },
  {
    key: 'aeo',
    slug: 'aeo',
    name: 'AEO',
    fullName: 'Answer Engine Optimization (AEO)',
    reader: 'An answer box',
    outcome: 'Make your pages easy to quote in snippets, People Also Ask and AI Overviews.',
    beam: '#38BDF8',
    beamInk: '#0369A1',
    metaTitle: 'Answer Engine Optimization (AEO) Services | Canvex Studio',
    metaDescription:
      'AEO makes your pages easy to quote in featured snippets, People Also Ask and Google AI Overviews. What it is, what you get, and what it cannot do.',
    headline: 'Be the answer, not the tenth link.',
    definition:
      'Answer engine optimization (AEO) is the practice of writing and structuring pages so a search engine can lift a direct answer from them. The aim is to be the source quoted in featured snippets, People Also Ask and Google AI Overviews.',
    signs: [
      'Customers ask you the same five questions on every call.',
      'Google shows an answer at the top of your searches, and it comes from a competitor.',
      'Your site describes what you do but never says what it costs or how long it takes.',
      'Your best explanations are in emails, not on your website.',
    ],
    included: [
      { title: 'The questions worth answering', body: 'Taken from what your customers ask you and what people search, then sorted by how close each one is to a sale.' },
      { title: 'Answers that stand alone', body: 'The direct answer comes first, in a sentence or two that still makes sense when it is quoted without the page around it.' },
      { title: 'Structure machines can follow', body: 'Clear headings, lists and tables, so a search engine can find the answer and lift it cleanly.' },
      { title: 'Facts kept in one place', body: 'Prices, timings and policies stated once and reused, so your own pages never contradict each other.' },
    ],
    limit: 'Google decides when to show an answer box and whose words go in it. AEO makes you easy to quote. It does not book the spot.',
    proof: { slug: 'the-coochie-coach', text: 'A coaching brand keeps every price, service and FAQ in one file, so its pages and its summary for AI assistants never disagree.' },
    faqs: [
      { q: 'What is the difference between SEO and AEO?', a: 'SEO helps a page rank in the list of results. AEO helps a sentence from that page get used as the answer above the list. AEO builds on SEO, because Google can only quote pages it has indexed.' },
      { q: 'If Google answers the question, will people still visit my site?', a: 'Some will not. The ones who do have already read your answer and want more. For questions about price, timing and fit, being the business that is quoted is worth more than being missing.' },
      { q: 'Do I need a blog for AEO?', a: 'No. Many of the best answers belong on your service and pricing pages. Articles help when a question needs more room.' },
    ],
  },
  {
    key: 'geo',
    slug: 'geo',
    name: 'GEO',
    fullName: 'Generative Engine Optimization (GEO)',
    reader: 'An AI assistant',
    outcome: 'Give ChatGPT, Perplexity and Gemini clear facts to name and cite you by.',
    beam: '#8B9CFF',
    beamInk: '#4338CA',
    metaTitle: 'GEO Services: Get Found by ChatGPT & AI | Canvex Studio',
    metaDescription:
      'Generative engine optimization (GEO) helps ChatGPT, Perplexity and Gemini read, understand and cite your business. What it involves and what it cannot promise.',
    headline: 'When they ask AI, be a name it knows.',
    definition:
      'Generative engine optimization (GEO) is the work that helps AI assistants such as ChatGPT, Perplexity and Gemini read your site, understand who you are and cite you in their answers. It is about access, clear facts and being described the same way across the web.',
    signs: [
      'You asked ChatGPT about your business and it was wrong, or had nothing.',
      'It recommends competitors when you ask for someone who does what you do.',
      'Your site needs JavaScript to show any text, which most AI crawlers do not run.',
      'Your business is described differently on every site that lists it.',
    ],
    included: [
      { title: 'Open the door', body: 'Check that the crawlers behind ChatGPT, Perplexity, Claude and Google are allowed in, and that your text is there when they arrive.' },
      { title: 'One consistent identity', body: 'The same name, place, services and founder on your site, your profiles and your listings, so an assistant can be sure they are all you.' },
      { title: 'Facts worth citing', body: 'Specific, checkable statements with your name on them. Assistants quote facts and skip slogans.' },
      { title: 'A baseline check', body: 'A set of buyer questions put to the main assistants, with a record of whether you are mentioned and what they say, so you can repeat it later and compare.' },
    ],
    limit: 'No one can make an AI recommend you, and answers change from one day to the next. A guide file (llms.txt) is included because it is cheap, but it is a courtesy, not a ranking factor.',
    proof: { slug: 'yogisha', text: 'A New York wellness practice has separate pages for its main services, structured data and a plain summary written for AI assistants.' },
    faqs: [
      { q: 'Is GEO different from SEO?', a: 'They overlap. Assistants often search the web before they answer, so pages that do well in search have a head start. GEO adds crawler access, consistent facts about your business and content that can be quoted without its page.' },
      { q: 'How do I know if ChatGPT can read my website?', a: 'Run the free audit on this site. It checks whether AI crawlers are allowed in, how much of your text they can see without JavaScript and whether your code says who you are.' },
      { q: 'Can you guarantee ChatGPT will mention my business?', a: 'No, and be careful with anyone who says they can. I can make you easy to read, easy to verify and easy to quote. The assistant decides the rest.' },
    ],
  },
];

export const servicePath = (s: Pick<Service, 'slug'>) => `/services/${s.slug}`;
