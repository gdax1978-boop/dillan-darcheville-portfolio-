import { useEffect } from 'react';

/**
 * Reveal-on-scroll for any element marked `data-reveal` (optionally
 * `style={{ '--reveal-delay': '120ms' }}`). CSS in index.css does the animation.
 *
 * Content is never hidden before this runs: the hide rule only applies once
 * `html.reveal-ready` is set here, and anything already on screen is marked
 * visible first, so there is no flash and crawlers / no-JS visitors see everything.
 */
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

    document.querySelectorAll('[data-reveal]').forEach(track);
    root.classList.add('reveal-ready');

    // Route changes and lazy sections add new elements later.
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches('[data-reveal]')) track(n);
          n.querySelectorAll?.('[data-reveal]').forEach(track);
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
