import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO } from '../data/site';

/**
 * Phones and tablets, every page: a slim booking bar pinned to the bottom, sitting in one row with the
 * chat button (it stops short of it, never under it). It appears once the hero has
 * scrolled away and steps aside when the contact section or footer, which carry
 * their own booking buttons, are on screen. Desktop has "Book a call" in the header.
 */
export default function FloatingCTA() {
  const [pastHero, setPastHero] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
      setNearEnd(seen.size > 0);
    });
    document.querySelectorAll('#contact, footer').forEach((el) => io.observe(el));

    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, [pathname]);

  return (
    <AnimatePresence>
      {pastHero && !nearEnd && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:hidden fixed bottom-4 left-4 right-[calc(1rem+3.5rem+0.5rem)] z-50 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="h-14 flex items-center justify-between gap-3 pl-5 pr-1.5 rounded-full bg-elev border border-line-strong">
            <p className="text-sm text-ink-2 truncate">Free 30-min call</p>
            <a
              href={STUDIO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary min-h-0 h-11 px-5 text-sm shrink-0"
            >
              Book a call
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
