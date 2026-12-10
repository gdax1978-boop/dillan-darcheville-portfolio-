import React from 'react';
import { motion } from 'motion/react';
import { Globe, Figma, Zap, Layers, ChevronDown } from 'lucide-react';
import { SpotlightCard } from '@/src/components/ui/spotlight';
import { HOME_FAQS } from '../data/faqs';

const SERVICES = [
  {
    title: 'Creative Direction',
    description: 'I set the mood, palette, and visual language for your brand: the parts that make it recognizable at a glance.',
    icon: Globe
  },
  {
    title: 'Interface Design',
    description: 'UI systems where design and function aren\'t separate problems. Every screen is built for conversion, clarity, and brand consistency from the start, not bolted on later.',
    icon: Figma
  },
  {
    title: 'Web Development',
    description: 'Fast, responsive, secure builds with React, TypeScript, Astro, and Tailwind CSS. Hardened with secure headers, dependency auditing, and OWASP best practices, and built to actually rank in search, not just look good.',
    icon: Zap
  },
  {
    title: 'Experience Design',
    description: 'I look at how people actually move through your site, then cut the friction: fewer dead ends, clearer paths to the thing they came for.',
    icon: Layers
  }
];

/**
 * Native <details>: the answer is always in the HTML (crawlers, AI assistants and
 * no-JS visitors read it), opens with keyboard and screen readers out of the box,
 * and needs no JavaScript. The old accordion only rendered an answer after a click.
 */
function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-white/10">
      <summary className="flex items-center justify-between py-6 text-left gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:ring-2 focus-visible:ring-[#00F0FF] focus-visible:outline-none rounded">
        <h3 className="text-white font-medium text-base md:text-lg group-hover:text-[#00F0FF] transition-colors">{q}</h3>
        <ChevronDown aria-hidden="true" className="w-5 h-5 text-[#00F0FF] shrink-0 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <p className="text-white/70 font-light leading-relaxed pb-6 text-sm md:text-base">{a}</p>
    </details>
  );
}

export default function Services() {
  return (
    <>
      <section id="services" aria-label="Services" className="py-32 bg-[#050505] text-white overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00F0FF]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                CRAFTING <br />
                SYSTEMS OF <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#00F0FF]">VALUE.</span>
              </h2>
              <p className="text-white/60 text-xl font-light leading-relaxed max-w-md">
                A New York studio that handles the full build: brand identity, interface design,
                and the code that ships it.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ x: 20 }}
                  whileInView={{ x: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SpotlightCard className="group relative p-6 h-full">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-[#00F0FF]/10 group-hover:border-[#00F0FF]/30 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] group-hover:-translate-y-2 transition-all duration-500">
                      <service.icon className="w-6 h-6 text-white group-hover:text-[#00F0FF] transition-colors" />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-wide">{service.title}</h3>
                    <p className="text-white/50 font-light leading-relaxed">{service.description}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" aria-label="Frequently Asked Questions" className="py-24 bg-[#030303] text-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="mb-16">
            <span className="text-[#00F0FF] text-xs font-bold uppercase tracking-widest mb-4 block">FAQ</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight uppercase">Common Questions</h2>
          </div>
          <div>
            {HOME_FAQS.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
