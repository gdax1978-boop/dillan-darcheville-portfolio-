import type { CSSProperties } from 'react';

// Replaced the self-rated skill bars (95%, 92%...) with the tools the case studies on
// this site actually show, which a visitor can verify by opening them.
const STACK = ['React', 'TypeScript', 'Astro', 'Tailwind CSS', 'Shopify Storefront API', 'Cloudflare Workers', 'Vite'];

/**
 * Founder note. "One person" is the selling point, not a caveat: senior attention,
 * no handoffs, faster decisions.
 */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-line">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <figure className="lg:col-span-5" data-reveal>
          <div className="aspect-[4/5] rounded-[1.25rem] overflow-hidden bg-elev border border-line">
            <picture>
              <source srcSet="/dillan-profile.avif" type="image/avif" />
              <source srcSet="/dillan-profile.webp" type="image/webp" />
              <img
                src="/dillan-profile.jpg"
                alt="Dillan Darcheville, founder of Canvex Studio"
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                className="w-full h-full object-cover grayscale-[0.15]"
              />
            </picture>
          </div>
          <figcaption className="t-micro mt-4">Dillan Darcheville · Founder · New York</figcaption>
        </figure>

        <div className="lg:col-span-7 lg:pt-6" data-reveal style={{ ['--reveal-delay' as string]: '90ms' } as CSSProperties}>
          <p className="section-index mb-6"><b>04</b> / Founder</p>
          <h2 id="about-title" className="t-h2 mb-10">
            You work with me directly, from the first call to <span className="serif-em">launch</span>.
          </h2>
          <div className="space-y-6 t-lead max-w-2xl mb-12">
            <p>
              I'm Dillan Darcheville. I design and build every Canvex site myself, then make it
              visible in search and AI answers. No account managers, no junior handoffs, no
              agency game of telephone.
            </p>
            <p>
              That means senior attention on every decision, faster answers, and one person who
              knows your site from strategy to code, which is why the design, the SEO and the AI
              visibility work as one system instead of three separate jobs.
            </p>
          </div>

          <h3 className="t-micro mb-4">Built with</h3>
          <ul className="flex flex-wrap gap-2">
            {STACK.map((tool) => (
              <li key={tool} className="px-4 py-2 rounded-full border border-line text-sm text-ink-2">{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
