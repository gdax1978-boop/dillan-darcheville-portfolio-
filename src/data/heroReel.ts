// Hero showreel frames. Imported by src/components/HeroReel.tsx at runtime and by
// scripts/prerender.ts at build time (to paint the first frame before any JS
// runs). Keep free of React imports.

export interface HeroShot {
  id: number;
  title: string;
  category: string;
  image: string;
}

export const HERO_SHOTS: HeroShot[] = [
  { id: 1, title: 'Nicholas Brooklyn', category: 'E-Commerce · Wellness', image: '/case-nicholas-brooklyn.webp' },
  { id: 2, title: 'Life Architect Advisors 360', category: 'Financial Services · Retirement', image: '/case-life-architect.webp' },
  { id: 3, title: 'Game Changers Gear', category: 'E-Commerce · Sports', image: '/case-game-changers-gear.webp' },
];
