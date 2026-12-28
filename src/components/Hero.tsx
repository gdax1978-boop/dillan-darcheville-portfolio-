import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PrismHero from './prism/PrismHero';
import { WORK_LINKS } from '../data/nav';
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
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 pt-28 md:pt-36 pb-10 lg:pb-20 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-6">

          {/* One H1, one message. Each line rises in; nothing starts transparent, so
              the headline is the LCP element from the first frame. */}
          <h1 className="hero-line font-display font-[560] text-ink text-[clamp(2.5rem,1.25rem+3.7vw,4.6rem)] leading-[1.02] tracking-[-0.045em] mb-7 [text-wrap:balance]">
            Websites built to be <span className="serif-em text-accent whitespace-nowrap">found</span> by people, by Google and by&nbsp;AI.
          </h1>

          {/* Phones: the prism render sits between the headline and the copy, so the
              first screen has a visual. (Desktop shows the full-bleed stage instead.) */}
          <picture className="hero-poster-m block lg:hidden mb-6" aria-hidden="true">
            {/* Hidden at lg and up, so desktop gets a blank pixel instead of the file. */}
            <source media="(min-width: 1024px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
            <source srcSet="/prism-poster-square.avif" type="image/avif" />
            <img src="/prism-poster-square.webp" alt="" width={1200} height={1200} decoding="async" />
          </picture>

          <p className="t-lead hero-fade hero-fade-1 max-w-xl mb-9">
            <span className="sm:hidden">
              Websites for small businesses, designed and built by one person in New York.
              From $1,500, with most focused sites live in about two weeks.
            </span>
            <span className="hidden sm:inline">
              I design and build websites for small businesses, and set them up so Google, ChatGPT
              and Perplexity can read them. One person from first call to launch. From $1,500, with
              most focused sites live in about two weeks.
            </span>
          </p>

          <div className="hero-fade hero-fade-2 flex flex-col sm:flex-row gap-3 mb-5">
            <MagneticLink href={STUDIO.bookingUrl} className="btn btn-primary">
              Book a free call
              <ArrowUpRight className="nudge w-4 h-4" aria-hidden="true" />
            </MagneticLink>
            <Link to="/free-audit" className="btn btn-ghost">
              Check my site for free
            </Link>
          </div>
          <p className="hero-fade hero-fade-2 text-sm text-ink-3 mb-10">
            30 minutes · No pitch deck · Scope and price in writing
          </p>

          {/* Trust line: only facts anyone can check. */}
          <ul className="hero-fade hero-fade-3 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-ink-3">
            <li>Prices published, quotes in writing</li>
            
            <li>Scores 100/100 on Google&rsquo;s own SEO check</li>
          </ul>
          <p className="hero-fade hero-fade-3 mt-4 text-sm text-ink-3">
            Live client work:{' '}
            {WORK_LINKS.map(([label, to], i) => (
              <React.Fragment key={to}>
                {i > 0 && ', '}
                <Link to={to} className="text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-accent transition-colors">{label}</Link>
              </React.Fragment>
            ))}
          </p>
        </div>

      </div>
      <PrismHero />
    </section>
  );
}

