import Lenis from 'lenis';

// Lenis touches window/document, so it only exists in the browser. This module is
// also imported by the build-time renderer (scripts/prerender.ts), where it must
// import cleanly and nothing may call into it during render.
export const lenis: Lenis =
  typeof window === 'undefined'
    ? (undefined as unknown as Lenis)
    : new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        // Smooth scrolling is motion: off entirely for prefers-reduced-motion.
        smoothWheel: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        touchMultiplier: 2,
      });

// Route changes must jump to the top instantly. A bare window.scrollTo(0, 0)
// leaves Lenis holding its old target, so it glides back through the whole
// page (footer -> top) and the navigation looks like it did nothing.
export function scrollToTopInstant() {
  if (typeof window === 'undefined') return;
  lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}
