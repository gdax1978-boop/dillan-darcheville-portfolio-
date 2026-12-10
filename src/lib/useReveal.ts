import { useEffect } from 'react';

/**
 * Reveal-on-scroll for any element marked `data-reveal` (optionally
 * `style={{ '--reveal-delay': '120ms' }}`). CSS in index.css does the animation.
 *
 * Content is never hidden before this runs: the hide rule only applies once
 * `html.reveal-ready` is set here, and anything already on screen is marked
 * visible first, so there is no flash and crawlers / no-JS visitors see everything.
 */
// [data-reveal] elements are hidden until seen; [data-inview] elements only get the
// is-visible class, for components that run their own entrance (e.g. .spectrum).
const SEL = '[data-reveal],[data-inview]';

export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    const track = (el: Element) => {
      if (el.classList.contains('is-visible')) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-visible');
      else io.observe(el);
    };

    document.querySelectorAll(SEL).forEach(track);
    root.classList.add('reveal-ready');

    // Route changes and lazy sections add new elements later.
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(SEL)) track(n);
          n.querySelectorAll?.(SEL).forEach(track);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, []);
}
