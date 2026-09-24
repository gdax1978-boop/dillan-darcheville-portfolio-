import Lenis from 'lenis';

export const lenis = new Lenis({
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 2,
});

// Route changes must jump to the top instantly. A bare window.scrollTo(0, 0)
// leaves Lenis holding its old target, so it glides back through the whole
// page (footer -> top) and the navigation looks like it did nothing.
export function scrollToTopInstant() {
  lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}
