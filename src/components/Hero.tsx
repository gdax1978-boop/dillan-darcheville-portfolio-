import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PrismPoster from './PrismPoster';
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
    <section aria-label="Introduction" className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12 pt-32 md:pt-36 pb-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="t-micro hero-fade mb-7">Independent web studio · New York</p>

          {/* One H1, one message. Each line rises in; nothing starts transparent, so
              the headline is the LCP element from the first frame. */}
          <h1 className="hero-line font-display font-[560] text-ink text-[clamp(2.5rem,1.25rem+3.7vw,4.6rem)] leading-[1.02] tracking-[-0.045em] mb-7 [text-wrap:balance]">
            Websites built to be <span className="serif-em text-accent whitespace-nowrap">found</span> by people, by Google and by&nbsp;AI.
          </h1>

          <p className="t-lead hero-fade hero-fade-1 max-w-xl mb-9">
            Canvex designs and builds premium websites, then makes them visible everywhere your
            customers search: Google, AI Overviews, ChatGPT and Perplexity. One studio, one build,
            and you work with the founder from first call to launch.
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
          <ul className="hero-fade hero-fade-3 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 t-micro">
            <li>Founder-led, no handoffs</li>
            <li>Built on React, Astro &amp; Cloudflare</li>
            <li>Lighthouse SEO 100 on this site</li>
          </ul>
        </div>

        <div className="lg:col-span-5 hero-fade hero-fade-1">
          <PrismPoster className="mx-auto max-w-[560px] lg:max-w-none lg:-mr-6" />
        </div>
      </div>
    </section>
  );
}

