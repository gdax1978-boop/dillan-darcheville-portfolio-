// Link labels only, for the footer and anything else on every page. Importing
// services.ts or caseStudies.ts there would put all their copy in the first download.
// scripts/prerender.ts fails the build if these stop matching the real pages.

export type NavLink = [label: string, to: string];

export const SERVICE_LINKS: NavLink[] = [
  ['Design & Build', '/services/web-design'],
  ['SEO', '/services/seo'],
  ['AEO', '/services/aeo'],
  ['GEO', '/services/geo'],
];

export const WORK_LINKS: NavLink[] = [
  ['Nicholas Brooklyn', '/case-study/nicholas-brooklyn'],
  ['Life Architect Advisors 360', '/case-study/life-architect-advisors-360'],
  ['Game Changers Gear', '/case-study/game-changers-gear'],
  ['The Coochie Coach', '/case-study/the-coochie-coach'],
  ['Yogisha', '/case-study/yogisha'],
];
