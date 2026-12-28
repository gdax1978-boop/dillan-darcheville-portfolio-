// Homepage FAQ. Rendered visibly by src/components/Services.tsx and emitted as the
// FAQPage JSON-LD by src/data/schemas.ts, so the structured data can never drift
// from what visitors actually read (Google requires the two to match).
//
// Each answer leads with the direct answer in its first sentence, so search answer
// boxes and AI assistants can lift it cleanly. Keep it that way.
//
// Prices and timelines here are the figures already published on this site and in
// public/llms.txt. Change them in all three places together.

export interface FAQ {
  q: string;
  a: string;
}

export const HOME_FAQS: FAQ[] = [
  {
    q: 'How much does a web design project cost?',
    a: 'Projects start at $1,500 for a focused landing page or portfolio site, and full brand and web builds range from $3,500 to $10,000 or more. E-commerce builds start at $3,500. The exact figure depends on scope, which is set on a free 30-minute call before any commitment.',
  },
  {
    q: 'How long does a web design and development project take?',
    a: 'A focused site typically takes about two weeks from kickoff to launch. Builds with a CMS, e-commerce or custom features usually take three to four weeks. The timeline is agreed before work begins.',
  },
  {
    q: 'What services does Canvex Studio offer?',
    a: 'Canvex Studio offers four services that work as one build: website design and development, SEO, AEO (answer engine optimization) and GEO (generative engine optimization). The site is designed, built and made visible to Google and to AI assistants by the same studio.',
  },
  {
    q: 'Do you work with clients outside New York?',
    a: 'Yes. Canvex Studio is based in New York and works with clients anywhere, remotely, over Google Meet, Figma and async tools.',
  },
  {
    q: 'What industries do you design for?',
    a: 'Recent work covers e-commerce, wellness, coaching, financial services and sports: a Shopify store for a wellness apothecary (Nicholas Brooklyn), a fiduciary retirement-planning firm (Life Architect Advisors 360), a doula-led coaching brand (The Coochie Coach), a holistic wellness practice (Yogisha) and a custom sports uniform store (Game Changers Gear).',
  },
  {
    q: 'What technologies do you use to build websites?',
    a: 'Sites are written by hand in modern tools, mainly React and Astro, instead of a page builder. Online stores run on Shopify or a lighter custom setup. You don\u2019t need to know any of it.',
  },
  {
    q: 'Do I own the website when it is finished?',
    a: 'Yes. Once the project is paid in full, you own the final deliverables, as set out in your project agreement.',
  },
  {
    q: 'How do payments work?',
    a: 'A deposit is required before work begins, and the balance is due when the project is complete, unless your agreement says otherwise. The price is quoted in writing first.',
  },
  {
    q: 'Can you redesign an existing website?',
    a: 'Yes. A redesign starts with an audit of the current site for performance, conversion and brand fit, then a rebuild with a clear strategy behind it, not just a fresh coat of paint.',
  },
  {
    q: 'What makes Canvex Studio different from other web design agencies?',
    a: 'You work directly with the founder, who designs the site and builds it. There are no account managers and no handoffs, and the same person does the search and AI setup, so you don\u2019t need a designer and a separate SEO agency.',
  },
  {
    q: 'How do I get started with Canvex Studio?',
    a: 'Book a free 30-minute call at calendly.com/canvexstudio/30min, or send a message through the contact form on this site. Replies come within 24 hours.',
  },
];
