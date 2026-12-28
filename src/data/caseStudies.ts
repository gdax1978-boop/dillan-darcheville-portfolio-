// Case study content. Imported by src/pages/CaseStudy.tsx at runtime and by
// scripts/prerender.ts at build time. Keep free of React imports.
//
// Every entry here is real client work. The described stack, scope, and
// outcomes are checked against the actual project repo before they go in —
// see public/llms.txt, which must be kept consistent with this file by hand.

export interface ProjectData {
  slug: string;
  title: string;
  /** "Sector / Niche", shown above the title on project cards. */
  category: string;
  /** One-sentence card summary (homepage and /work). */
  summary: string;
  metaDescription: string;
  client: string;
  role: string;
  duration: string;
  /** Desktop screenshot of the live site, 1600x1000. */
  image: string;
  /** The same phone screenshot at 400x800, for cards. */
  phoneImage: string;
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  /** An inner page that shows the hard part working. */
  insideImage: string;
  insideCaption: string;
  link: string;
}

export const projectsData: Record<string, ProjectData> = {
  '1': {
    slug: 'nicholas-brooklyn',
    title: 'Nicholas Brooklyn',
    category: 'E-Commerce / Wellness',
    summary: 'An online store for a Brooklyn apothecary open since 1974, with more than 1,200 product pages that load on demand.',
    metaDescription:
      'How a Brooklyn apothecary open since 1974 got an online store with more than 1,200 product pages that stays current as its catalog changes.',
    client: 'Nicholas Brooklyn',
    role: 'Design & Development',
    duration: 'Ongoing',
    image: '/case-nicholas-brooklyn-site.webp',
    phoneImage: '/case-nicholas-brooklyn-phone.webp',
    insideImage: '/case-nicholas-brooklyn-inside.webp',
    insideCaption: 'The full store: every product by category, straight from the live catalog.',
    overview:
      'Nicholas Brooklyn is a Black-owned wellness apothecary that has operated in Brooklyn since 1974, now run by the founder’s daughter. The catalog runs to more than 1,200 products across oils, botanicals, and body care, and the previous site could not keep up. It needed a storefront that could carry a 50-year-old brand’s history and still handle a catalog that size without slowing down.',
    challenge:
      'More than 1,200 Shopify products, most with multiple variants and sizes, is a lot to keep current, and the catalog changes often. The site also had to load fast for shoppers on phones, hold up the story of a family business now in its second generation, and move off a fragile hosting setup where changes could not be tracked or undone.',
    solution:
      'The story and information pages are prepared in advance, so they open quickly. Product pages are created when a shopper asks for one, straight from the Shopify catalog, so new products appear without rebuilding the site. Motion is kept to the editorial pages, where it supports the brand\u2019s history. Every change is tracked and can be undone, which the old hosting did not allow.',
    results: [
      'More than 1,200 product pages, served live from the catalog',
      'Every change is tracked and can be undone',
      'New products appear without rebuilding the site',
    ],
    techStack: ['Astro', 'TypeScript', 'Shopify Storefront API', 'GraphQL', 'Cloudflare Workers', 'GSAP'],
    link: 'https://www.nicholasbrooklyn.com/',
  },
  '2': {
    slug: 'life-architect-advisors-360',
    title: 'Life Architect Advisors 360',
    category: 'Financial Services / Retirement',
    summary: 'A calm, compliance-minded site for a retirement-planning firm in Cherry Hill, New Jersey, with its own retirement calculator.',
    metaDescription:
      'How a retirement-planning firm in Cherry Hill, NJ got a calm website with clear disclosures, its own calculator and details Google can read.',
    client: 'Life Architect Advisors 360',
    role: 'Design & Development',
    duration: '3 Weeks',
    image: '/case-life-architect-site.webp',
    phoneImage: '/case-life-architect-phone.webp',
    insideImage: '/case-life-architect-inside.webp',
    insideCaption: 'The Roth IRA calculator, which visitors can use before they ever call.',
    overview:
      'Life Architect Advisors 360 is a fiduciary retirement-planning firm in Cherry Hill, New Jersey. They needed a site that reads as trustworthy to a pre-retiree audience, holds up to compliance scrutiny, and ranks in local search, without a server to look after.',
    challenge:
      'Financial advisory is regulated: claims have to be defensible, disclosures have to be present and easy to find, and there can be no implied performance promises. The audience skews 55-plus and less technical, so the interface had to feel current without getting in the way. And it had to compete for local search around retirement planning in the Cherry Hill area.',
    solution:
      'The design is quiet on purpose: large type, few colors and very little motion. Disclosures have their own page and were planned in from the start, not added at the end. Every page has its own title and description, and the firm\u2019s name and location are labeled in the code so Google can read them. A Roth IRA and retirement calculator gives visitors something useful to do before they call. The contact form needs no server, so there is nothing for the firm to patch, and modern browser security settings ship with the site.',
    results: [
      'Disclosures are easy to find on every visit',
      'Location details Google can read',
      'No server to maintain or patch',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
    link: 'https://www.lifearchitect360.com/',
  },
  '3': {
    slug: 'game-changers-gear',
    title: 'Game Changers Gear',
    category: 'E-Commerce / Sports',
    summary: 'Custom team uniforms for baseball, softball, basketball, football and more, ordered through one structured form.',
    metaDescription:
      'How a custom team uniform shop replaced back-and-forth email with one structured order form, and no monthly store fees.',
    client: 'Game Changers Gear',
    role: 'Design & Development',
    duration: '2 Weeks',
    image: '/case-game-changers-gear-site.webp',
    phoneImage: '/case-game-changers-gear-phone.webp',
    insideImage: '/case-game-changers-gear-inside.webp',
    insideCaption: 'The order page: request a quote, then submit the team roster.',
    overview:
      'Game Changers Gear sells custom uniforms to teams across several sports, at every level from pro and college down to rec league. They needed an online presence that could present the product range, take detailed team orders, without a monthly store subscription.',
    challenge:
      'Custom uniform orders carry a lot of detail: team colors, rosters, sizing, sport-specific cuts, and the old process ran on back-and-forth email. The site needed to show the range clearly and walk a team through a structured order, on a budget that ruled out a store platform.',
    solution:
      'The site is hand-built from plain, lightweight pages, so it costs very little to run. Teams fill in one structured order or quote form. Each submission is saved to a spreadsheet and emailed to the shop, and that list becomes its order queue.',
    results: [
      'Team orders arrive complete, not by email thread',
      'No monthly platform fees',
      'Plain, lightweight pages that load fast',
    ],
    techStack: ['HTML', 'CSS', 'Vanilla JavaScript', 'Google Apps Script'],
    link: 'https://www.gamechangersgear.com/',
  },
  '4': {
    slug: 'the-coochie-coach',
    title: 'The Coochie Coach',
    category: 'Coaching / Women\u2019s Wellness',
    summary: 'Four priced offers for a doula-led coaching brand, each with one clear way to book.',
    metaDescription:
      'How a doula-led coaching brand in New York turned four offers at four prices into a site with one clear way to book each.',
    client: 'The Coochie Coach',
    role: 'Design & Development',
    duration: 'Ongoing',
    image: '/case-the-coochie-coach-site.webp',
    phoneImage: '/case-the-coochie-coach-phone.webp',
    insideImage: '/case-the-coochie-coach-inside.webp',
    insideCaption: 'The services page, with each offer explained side by side.',
    overview:
      'The Coochie Coach is a New York coaching and mentorship brand, founded in 2020 and led by a doula, for women over 35 who are ready to birth their babies, books and brands. The business sells four distinct offers, from a 45-minute call to a private VIP day, and needed a site that turns social media and referral traffic into booked, paid sessions.',
    challenge:
      'Four offers at four price points, two of them by application only, is easy to make confusing. The site had to work for visitors arriving from social media and ads on their phones, with a short, obvious path from first look to a booked session, and every form submission had to reach the business without a server to maintain.',
    solution:
      'Every price, service and FAQ is kept in one file, so the pages, the booking options and the summary for AI assistants never disagree. One booking page sends each offer to the right place: a calendar for booked sessions, an application form for the programs that need one. Form entries reach the business by email and are kept in a backup log. Visitors from ads and social media land on pages with a single offer, and a free workbook collects their name and email.',
    results: [
      'One booking path for each offer',
      'Form entries reach the business, with a backup log',
      'Landing pages ready for ads and social bios',
    ],
    techStack: ['Astro', 'Cloudflare Pages', 'Pages Functions', 'Calendly', 'Sharp'],
    link: 'https://thecoochiecoach.com/',
  },
  '5': {
    slug: 'yogisha',
    title: 'Yogisha',
    category: 'Holistic Wellness / Yoga',
    summary: 'Yoga, energy healing and coaching for a New York practice, with session packages paid for online.',
    metaDescription:
      'How a New York wellness practice got one site for yoga, energy healing and coaching, with online payment and booking built in.',
    client: 'Yogisha',
    role: 'Design & Development',
    duration: 'Ongoing',
    image: '/case-yogisha-site.webp',
    phoneImage: '/case-yogisha-phone.webp',
    insideImage: '/case-yogisha-inside.webp',
    insideCaption: 'Pranic Healing has its own page, so it can be found on its own.',
    overview:
      'Yogisha is a holistic wellness practice in New York offering yoga, guided meditation, breathwork, Pranic Healing, NLP coaching, autism advocacy coaching and retreats, mostly online. The practice needed one site that could present very different offers clearly, take payment for session packages and book consultations without back-and-forth email.',
    challenge:
      'The offer spans calm, sensory-friendly yoga sessions, a premium advocacy coaching program and retreats, each with its own audience, price and way to book. The site had to keep that clear for visitors, handle payments and bookings with no backend, and be found for each service on its own.',
    solution:
      'A warm, editorial design with separate pages for yoga, Pranic Healing and NLP coaching, so each can be found on its own. Session packages are paid for online by card, and the free consultation is booked from a calendar on the page. Every form saves a row to a spreadsheet and emails the practice. A blog, structured data and a plain summary for AI assistants describe each service in words machines can read.',
    results: [
      'Packages are paid for online',
      'Main services each have their own page',
      'Inquiries land in one spreadsheet',
    ],
    techStack: ['Astro', 'HTML', 'CSS', 'Cloudflare', 'Stripe Payment Links', 'Google Apps Script'],
    link: 'https://yogisha.net/',
  },
};
