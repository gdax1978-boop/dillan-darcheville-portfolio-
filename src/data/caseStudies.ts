// Case study content. Imported by src/pages/CaseStudy.tsx at runtime and by
// scripts/prerender.ts at build time. Keep free of React imports.
//
// Every entry here is real client work. The described stack, scope, and
// outcomes are checked against the actual project repo before they go in —
// see public/llms.txt, which must be kept consistent with this file by hand.

export interface ProjectData {
  slug: string;
  title: string;
  metaDescription: string;
  client: string;
  role: string;
  duration: string;
  image: string;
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
    metaDescription:
      'How Canvex Studio rebuilt Nicholas Brooklyn — a Black-owned wellness apothecary operating in Brooklyn since 1974 — as a hybrid static/SSR storefront on Astro and the Shopify Storefront API, serving roughly 1,100 server-rendered product pages from Cloudflare Workers.',
    client: 'Nicholas Brooklyn',
    role: 'Design & Development',
    duration: 'Ongoing',
    image: '/case-nicholas-brooklyn.webp',
    overview:
      'Nicholas Brooklyn is a Black-owned wellness apothecary that has operated in Brooklyn since 1974, now run by the founder’s daughter. The catalogue runs to hundreds of products across oils, botanicals, and body care, and the previous site could not keep up. It needed a storefront that could carry a 50-year-old brand’s history and still handle a catalogue that size without a punishing build.',
    challenge:
      'Hundreds of Shopify products, most with multiple variants and sizes, is a lot to pre-build as static pages, and the catalogue changes often. The site also had to load fast for shoppers on phones, hold up the story of a family business now in its second generation, and move off a fragile hosting setup with no version control onto something reproducible.',
    solution:
      'Astro with a static core for the marketing and editorial pages, and server-rendered product and collection pages running live on Cloudflare Workers through the Shopify Storefront API, so roughly 1,100 product pages are generated on demand instead of at build time. The Shopify Admin API handles catalogue writes. GSAP and Lenis give the editorial pages restrained motion. The whole site deploys from GitHub through a gated CI pipeline.',
    results: [
      '~1,100 Server-Rendered Product Pages',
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
    metaDescription:
      'How Canvex Studio designed and built a fast, compliance-minded website for Life Architect Advisors 360, a fiduciary retirement-planning firm in Cherry Hill, NJ — per-page SEO, structured data, an interactive retirement calculator, and a contact pipeline with no backend to maintain.',
    client: 'Life Architect Advisors 360',
    role: 'Design & Development',
    duration: '3 Weeks',
    image: '/case-life-architect.webp',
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
    metaDescription:
      'How Canvex Studio built Game Changers Gear, a custom baseball and softball uniform store, as a fast dependency-free static site with a Google Apps Script order pipeline and PayPal deposits — no framework and no monthly platform fee.',
    client: 'Game Changers Gear',
    role: 'Design & Development',
    duration: '2 Weeks',
    image: '/case-game-changers-gear.webp',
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
};
