import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarDays, X } from 'lucide-react';
import { STUDIO } from '../data/site';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!dismissed) setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-3rem)] max-w-lg"
        >
          <div className="flex items-center justify-between gap-4 bg-elev/90 text-ink px-6 py-4 rounded-full border border-line-strong">
            <p className="text-sm leading-snug hidden sm:block">
              Free 30-minute strategy call, no pitch deck.
            </p>
            <a
              href={STUDIO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setVisible(false)}
              className="flex items-center gap-2 bg-accent text-accent-ink px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all shrink-0 focus-visible:ring-2 focus-visible:ring-white"
            >
              <CalendarDays className="w-4 h-4" />
              Book a call
            </a>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="text-ink-2 hover:text-ink transition-colors shrink-0"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
