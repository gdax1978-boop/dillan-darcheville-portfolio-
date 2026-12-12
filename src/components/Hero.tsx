import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PrismHero from './prism/PrismHero';
import { STUDIO } from '../data/site';

/**
 * Primary CTA with a subtle magnetic pull toward the cursor (fine pointers only,
 * never under reduced motion).
 */
function MagneticLink({ href, children, className }: { href: string; children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rect = useRef<DOMRect | null>(null);
  const enabled = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onMouseEnter={() => { if (enabled()) rect.current = ref.current?.getBoundingClientRect() ?? null; }}
      onMouseMove={(e) => {
        const r = rect.current; const el = ref.current;
        if (!r || !el) return;
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
      }}
      onMouseLeave={() => { rect.current = null; if (ref.current) ref.current.style.transform = ''; }}
    >
      {children}
    </a>
  );
}

export default function Hero() {
  return (
    <section aria-label="Introduction" className="relative overflow-hidden lg:min-h-[min(100svh,980px)] lg:flex lg:items-center">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 pt-32 md:pt-36 pb-10 lg:pb-28 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-6">

          {/* One H1, one message. Each line rises in; nothing starts transparent, so
              the headline is the LCP element from the first frame. */}
          <h1 className="hero-line font-display font-[560] text-ink text-[clamp(2.5rem,1.25rem+3.7vw,4.6rem)] leading-[1.02] tracking-[-0.045em] mb-7 [text-wrap:balance]">
            Websites built to be <span className="serif-em text-accent whitespace-nowrap">found</span> by people, by Google and by&nbsp;AI.
          </h1>

          {/* Phones: the prism render sits between the headline and the copy, so the
              first screen has a visual. (Desktop shows the full-bleed stage instead.) */}
          <picture className="hero-poster-m block lg:hidden mb-6" aria-hidden="true">
            <source srcSet="/prism-poster-square.avif" type="image/avif" />
            <img src="/prism-poster-square.webp" alt="" width={1200} height={1200} decoding="async" />
          </picture>

          <p className="t-lead hero-fade hero-fade-1 max-w-xl mb-9">
            <span className="sm:hidden">
              A New York studio that designs premium websites and makes them visible on Google,
              ChatGPT and Perplexity. You work with the founder, start to finish.
            </span>
            <span className="hidden sm:inline">
              An independent New York studio that designs and builds premium websites, then makes them
              visible everywhere your customers search: Google, AI Overviews, ChatGPT and Perplexity.
              You work with the founder from first call to launch.
            </span>
          </p>

          <div className="hero-fade hero-fade-2 flex flex-col sm:flex-row gap-3 mb-5">
            <MagneticLink href={STUDIO.bookingUrl} className="btn btn-primary">
              Book a strategy call
              <ArrowUpRight className="nudge w-4 h-4" aria-hidden="true" />
            </MagneticLink>
            <Link to="/free-audit" className="btn btn-ghost">
              Get a free visibility audit
            </Link>
          </div>
          <p className="hero-fade hero-fade-2 text-sm text-ink-3 mb-10">
            Free 30-minute call · No pitch deck · Clear next steps
          </p>

          {/* Trust line: only facts anyone can check. */}
          <ul className="hero-fade hero-fade-3 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-ink-3">
            <li>You work directly with the founder</li>
            <li>Fast, secure and built to last</li>
            <li>Scores 100/100 on Google&rsquo;s own SEO check</li>
          </ul>
        </div>

      </div>
      <PrismHero />
    </section>
  );
}

