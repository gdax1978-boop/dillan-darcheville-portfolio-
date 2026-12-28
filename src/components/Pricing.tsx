import { ArrowUpRight } from 'lucide-react';
import { STUDIO } from '../data/site';
import Availability from './Availability';

/**
 * Starting prices, shown openly. Figures match the FAQ (src/data/faqs.ts) and
 * public/llms.txt; change all three together.
 * TODO(dillan): confirm the "Includes" lists match what each tier really ships with.
 */
const TIERS = [
  {
    name: 'Focused site',
    price: 'From $1,500',
    fit: 'A landing page or portfolio site for a person, a launch or a single offer.',
    includes: ['Custom design, no templates', 'Search setup so Google understands every page', 'A FAQ that answers your customers\' questions', 'Set up so ChatGPT and other AI tools can read it'],
  },
  {
    name: 'Brand & web build',
    price: '$3,500–$10,000+',
    fit: 'A full site for an established business that needs to win search and earn trust.',
    includes: ['Strategy & creative direction', 'One consistent look across every page', 'Search and AI visibility on every page', 'Local search setup where it applies'],
  },
  {
    name: 'E-commerce',
    price: 'From $3,500',
    fit: "An online store built for speed and search, on Shopify or a lighter custom setup.",
    includes: ['Easy-to-browse product and collection pages', 'Prices and ratings labeled so Google can show them', 'Product pages designed for phones first', 'Stays fast as your catalog grows'],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="on-paper py-24 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-20">
          <h2 id="pricing-title" className="t-h2 lg:col-span-7">Clear prices, before the first call.</h2>
          <div className="lg:col-span-5">
            <p className="t-lead mb-5">
              Every project is scoped and quoted in writing before you commit. These are the
              starting points, so you know if we're a fit.
            </p>
            <Availability className="!text-paper-ink-2" />
          </div>
        </div>

        <ul className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_auto] gap-px bg-paper-line border border-paper-line rounded-[1.25rem] overflow-hidden">
          {TIERS.map((tier) => (
            <li key={tier.name} className="bg-paper-card p-8 md:p-10 flex flex-col lg:grid lg:grid-rows-subgrid lg:row-span-4 lg:gap-0">
              <h3 className="font-medium mb-6">{tier.name}</h3>
              <p className="font-display font-[560] text-[clamp(1.75rem,1rem+1.5vw,2.5rem)] tracking-[-0.035em] leading-none tabular whitespace-nowrap mb-5">{tier.price}</p>
              <p className="text-paper-ink-2 mb-8">{tier.fit}</p>
              <ul className="self-start w-full space-y-2.5 text-[0.9375rem] border-t border-paper-line pt-6">
                {tier.includes.map((item) => (
                  <li key={item} className="flex items-baseline gap-3">
                    <span className="w-3 h-px shrink-0 translate-y-[-0.3em] bg-paper-accent" aria-hidden="true" />{item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <a href={STUDIO.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn bg-paper-ink text-paper hover:bg-[#2A2A2C] w-full sm:w-auto">
            Get a quote on a free call <ArrowUpRight className="nudge w-4 h-4" aria-hidden="true" />
          </a>
          <p className="text-sm text-paper-ink-2">Scope and quote in writing before any commitment.</p>
        </div>
      </div>
    </section>
  );
}
