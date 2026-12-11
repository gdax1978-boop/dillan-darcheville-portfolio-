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
  /** Shown on the homepage; every project is listed on /work. */
  featured?: boolean;
  metaDescription: string;
  client: string;
  role: string;
  duration: string;
  /** Desktop image, 1600x1000. */
  image: string;
  /** Phone screenshot of the live site, 1080x2160, shown whole on small screens. */
  mobileImage: string;
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  mockups: string[];
  link: string;
}

export const projectsData: Record<string, ProjectData> = {
  '1': {
    slug: 'nicholas-brooklyn',
    title: 'Nicholas Brooklyn',
    category: 'E-Commerce / Wellness',
    summary: 'A hybrid static/SSR storefront for a Brooklyn wellness apothecary, 1,200+ server-rendered product pages on Astro and the Shopify Storefront API.',
    featured: true,
    metaDescription:
      'How Canvex Studio built the Nicholas Brooklyn storefront: Astro on Cloudflare Workers with the Shopify Storefront API, serving the full catalogue.',
    client: 'Nicholas Brooklyn',
    role: 'Design & Development',
    duration: 'Ongoing',
    image: '/case-nicholas-brooklyn.webp',
    mobileImage: '/case-nicholas-brooklyn-mobile.webp',
    overview:
      'Nicholas Brooklyn is a Black-owned wellness apothecary that has operated in Brooklyn since 1974, now run by the founder’s daughter. The catalogue runs to hundreds of products across oils, botanicals, and body care, and the previous site could not keep up. It needed a storefront that could carry a 50-year-old brand’s history and still handle a catalogue that size without a punishing build.',
    challenge:
      'Hundreds of Shopify products, most with multiple variants and sizes, is a lot to pre-build as static pages, and the catalogue changes often. The site also had to load fast for shoppers on phones, hold up the story of a family business now in its second generation, and move off a fragile hosting setup with no version control onto something reproducible.',
    solution:
      'Astro with a static core for the marketing and editorial pages, and server-rendered product and collection pages running live on Cloudflare Workers through the Shopify Storefront API, so the 1,200+ product pages are generated on demand instead of at build time. The Shopify Admin API handles catalogue writes. GSAP and Lenis give the editorial pages restrained motion. The whole site deploys from GitHub through a gated CI pipeline.',
    results: [
      '1,200+ Server-Rendered Product Pages',
      'Reproducible Git-Based Deploys',
      'Catalogue-Scale Without Build Bloat',
    ],
    techStack: ['Astro', 'TypeScript', 'Shopify Storefront API', 'GraphQL', 'Cloudflare Workers', 'GSAP'],
    mockups: [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?fm=webp&auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fm=webp&auto=format&fit=crop&q=80&w=1200',
    ],
    link: 'https://www.nicholasbrooklyn.com/',
  },
  '2': {
    slug: 'life-architect-advisors-360',
    title: 'Life Architect Advisors 360',
    category: 'Financial Services / Retirement',
    summary: 'A fast, compliance-minded site for a fiduciary retirement-planning firm in Cherry Hill, NJ, with an interactive retirement calculator and no backend to maintain.',
    featured: true,
    metaDescription:
      'A fast, compliance-minded website for Life Architect Advisors 360, a fiduciary retirement firm in Cherry Hill, NJ: local SEO, calculator, no backend.',
    client: 'Life Architect Advisors 360',
    role: 'Design & Development',
    duration: '3 Weeks',
    image: '/case-life-architect.webp',
    mobileImage: '/case-life-architect-advisors-360-mobile.webp',
    overview:
      'Life Architect Advisors 360 is a fiduciary retirement-planning firm in Cherry Hill, New Jersey. They needed a site that reads as trustworthy to a pre-retiree audience, holds up to compliance scrutiny, and ranks in local search, without a backend to babysit.',
    challenge:
      'Financial advisory is regulated: claims have to be defensible, disclosures have to be present and easy to find, and there can be no implied performance promises. The audience skews 55-plus and less technical, so the interface had to feel current without getting in the way. And it had to compete for local search around retirement planning in the Cherry Hill area.',
    solution:
      'A React and TypeScript site built with Vite and Tailwind, with restrained GSAP and Lenis motion so it feels considered rather than flashy. Per-page SEO and JSON-LD structured data, machine-readable location metadata for local SEO, and a disclosures page built into the information architecture from the start. An interactive Roth IRA and retirement calculator gives visitors a reason to engage. The contact form runs on Web3Forms, so there is no server to patch. A Content-Security-Policy and the full security-header set ship with the build.',
    results: [
      'Disclosure-Ready Architecture',
      'Structured For Local Search',
      'No Backend To Maintain',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
    mockups: [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?fm=webp&auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fm=webp&auto=format&fit=crop&q=80&w=1200',
    ],
    link: 'https://www.lifearchitect360.com/',
  },
  '3': {
    slug: 'game-changers-gear',
    title: 'Game Changers Gear',
    category: 'E-Commerce / Sports',
    summary: 'Custom baseball and softball uniforms, ordered team by team on a dependency-free static site with a Google Apps Script order pipeline.',
    metaDescription:
      'How Canvex Studio built the Game Changers Gear custom uniform store as a fast static site with a Google Apps Script order pipeline and PayPal deposits.',
    client: 'Game Changers Gear',
    role: 'Design & Development',
    duration: '2 Weeks',
    image: '/case-game-changers-gear.webp',
    mobileImage: '/case-game-changers-gear-mobile.webp',
    overview:
      'Game Changers Gear sells custom baseball and softball uniforms to teams at every level, from pro and college down to rec league. They needed an online presence that could present the product range, take detailed team orders, and collect a deposit, without a hosted commerce subscription or a framework build to maintain.',
    challenge:
      'Custom uniform orders carry a lot of detail: team colors, rosters, sizing, sport-specific cuts, and the old process ran on back-and-forth email. The site needed to show the range clearly, walk a team through a structured order, and take a production deposit, on a budget that ruled out a hosted commerce platform.',
    solution:
      'A hand-built static site: plain HTML, CSS, and JavaScript, no framework and no bundler, so it loads instantly and costs almost nothing to run. Order and quote forms post to a Google Apps Script endpoint that logs each submission to a Google Sheet and emails the shop, which becomes their order queue. A PayPal link collects the production deposit. Deployed on Netlify.',
    results: [
      'Structured Team Ordering',
      'No Platform Fees',
      'Instant Static Loads',
    ],
    techStack: ['HTML', 'CSS', 'Vanilla JavaScript', 'Google Apps Script', 'Netlify'],
    mockups: [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?fm=webp&auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fm=webp&auto=format&fit=crop&q=80&w=1200',
    ],
    link: 'https://www.gamechangersgear.com/',
  },
  '4': {
    slug: 'the-coochie-coach',
    title: 'The Coochie Coach',
    category: 'Coaching / Women\u2019s Wellness',
    summary: 'A conversion-focused Astro site for a doula-led coaching brand: four priced offers, Calendly booking, an application flow, ad landing pages and a lead-magnet workbook.',
    featured: true,
    metaDescription:
      'How Canvex Studio built The Coochie Coach website: Astro on Cloudflare Pages with Calendly booking, serverless forms, ad landing pages and a lead magnet.',
    client: 'The Coochie Coach',
    role: 'Design & Development',
    duration: 'Ongoing',
    image: '/case-the-coochie-coach.webp',
    mobileImage: '/case-the-coochie-coach-mobile.webp',
    overview:
      'The Coochie Coach is a New York coaching and mentorship brand, founded in 2020 and led by a doula, for women over 35 who are ready to birth their babies, books and brands. The business sells four distinct offers, from a 45-minute call to a private VIP day, and needed a site that turns social media and referral traffic into booked, paid sessions.',
    challenge:
      'Four offers at four price points, two of them by application only, is easy to make confusing. The site had to work for visitors arriving from social media and ads on their phones, with a short, obvious path from first look to a booked session, and every form submission had to reach the business without a server to maintain.',
    solution:
      'An Astro site on Cloudflare Pages with every price, service and FAQ held in one data file, so the pages, the booking options and the llms.txt summary for AI assistants never disagree. A dedicated booking page routes each offer to Calendly or to an application form; forms post to a Cloudflare Pages Function that can email, forward to a webhook and keep a backup log. Single-offer landing pages for social bios and ads sit outside search results, and a free workbook captures name and email before download. Photos are resized and converted to WebP at build time.',
    results: [
      'One Booking Path Per Offer',
      'Serverless Forms, No Lost Leads',
      'Ad-Ready Landing Pages',
    ],
    techStack: ['Astro', 'Cloudflare Pages', 'Pages Functions', 'Calendly', 'Sharp'],
    mockups: [],
    link: 'https://thecoochiecoach.com/',
  },
  '5': {
    slug: 'yogisha',
    title: 'Yogisha',
    category: 'Holistic Wellness / Yoga',
    summary: 'A holistic wellness practice in New York, rebuilt in Astro on Cloudflare with Stripe package checkout, Calendly booking and forms that land in a Google Sheet.',
    featured: true,
    metaDescription:
      'How Canvex Studio built the Yogisha website: an Astro site on Cloudflare with Stripe Payment Links, Calendly, Google Sheets forms and service pages.',
    client: 'Yogisha',
    role: 'Design & Development',
    duration: 'Ongoing',
    image: '/case-yogisha.webp',
    mobileImage: '/case-yogisha-mobile.webp',
    overview:
      'Yogisha is a holistic wellness practice in New York offering yoga, guided meditation, breathwork, Pranic Healing, NLP coaching, autism advocacy coaching and retreats, mostly online. The practice needed one site that could present very different offers clearly, take payment for session packages and book consultations without back-and-forth email.',
    challenge:
      'The offer spans calm, sensory-friendly yoga sessions, a premium advocacy coaching program and retreats, each with its own audience, price and way to book. The site had to keep that clear for visitors, handle payments and bookings with no backend, and be found for each service on its own.',
    solution:
      'A warm, editorial design built first as plain static HTML, then rebuilt in Astro with the same pages and clean URLs, served from Cloudflare. Session packages sell through Stripe Payment Links, the free consultation books through an embedded Calendly, and every form posts to a Google Apps Script endpoint that saves a row to a Google Sheet and emails the practice. Separate pages for yoga, Pranic Healing and NLP, a blog with an RSS feed for email newsletters, structured data and an llms.txt give search engines and AI assistants a clear picture of each service.',
    results: [
      'Online Payments Without A Backend',
      'A Page For Every Service',
      'Leads Straight Into A Sheet',
    ],
    techStack: ['Astro', 'HTML', 'CSS', 'Cloudflare', 'Stripe Payment Links', 'Google Apps Script'],
    mockups: [],
    link: 'https://yogisha.net/',
  },
};
