import React from 'react';
import { motion } from 'motion/react';

// Replaced the self-rated skill bars (95%, 92%...) with the tools the case studies on
// this site actually show, which a visitor can verify by opening them.
const STACK = ['React', 'TypeScript', 'Astro', 'Tailwind CSS', 'Shopify Storefront API', 'Cloudflare Workers', 'Vite'];

export default function About() {
  return (
    <section id="about" aria-label="About" className="py-32 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ x: -20 }}
          whileInView={{ x: 0 }}
          viewport={{ once: true, amount: 0 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-[#0A0A0A] border border-white/5 relative z-10">
            <picture>
              <source srcSet="/dillan-profile.avif" type="image/avif" />
              <source srcSet="/dillan-profile.webp" type="image/webp" />
              <img
                src="/dillan-profile.jpg"
                alt="Dillan Darcheville portrait"
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                className="w-full h-full object-cover"
              />
            </picture>
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#00F0FF]/15 rounded-full blur-[100px] -z-10" />
        </motion.div>

        <motion.div
          initial={{ x: 20 }}
          whileInView={{ x: 0 }}
          viewport={{ once: true, amount: 0 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-8 uppercase">
            BEYOND THE <br /> PIXELS.
          </h2>

          <div className="space-y-6 text-muted font-light text-lg leading-relaxed mb-12">
            <p>
              I'm Dillan Darcheville, a web designer and developer based in <strong className="text-white font-medium">New York, NY</strong>. I care about both sides of the work: design that converts and code that holds up under real use.
            </p>
            <p>
              Every project starts from scratch: no templates, no account managers, no handoffs. Just one person doing the work start to finish.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="font-bold uppercase tracking-widest text-xs text-white/60 mb-4">Built with</h3>
            <ul className="flex flex-wrap gap-2">
              {STACK.map((tool) => (
                <li key={tool} className="px-4 py-2 rounded-full border border-white/15 text-sm text-white/80">{tool}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
