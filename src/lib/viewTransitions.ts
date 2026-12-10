import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';

/**
 * Soft cross-fade between pages using the browser's View Transitions API (CSS in
 * index.css). Zero dependencies; browsers without the API, reduced-motion users and
 * modified clicks (new tab, etc.) get a normal instant navigation.
 *
 * It listens to internal link clicks in the capture phase, so it runs before
 * React Router's <Link> handler and takes over the navigation. Hash links
 * (/#work, #contact) are left alone: they have their own scroll handling.
 */
export function useViewTransitions() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!('startViewTransition' in document)) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onClick = (e: MouseEvent) => {
      if (reduce.matches || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      e.preventDefault();
      const oldMain = document.querySelector('#main-content main');
      document.startViewTransition(async () => {
        flushSync(() => navigate(url.pathname + url.search));
        // Lazy pages may suspend for a frame or two; hold the old frame until the
        // new page has rendered (capped, so a slow chunk never blocks the click).
        const start = performance.now();
        while (performance.now() - start < 600) {
          const main = document.querySelector('#main-content main');
          if (main && main !== oldMain) break;
          // setTimeout, not rAF: frames are paused while the transition captures.
          await new Promise((r) => setTimeout(r, 16));
        }
      });
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);
}
