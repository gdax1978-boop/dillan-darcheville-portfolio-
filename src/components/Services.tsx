import type React from 'react';
import { ChevronDown } from 'lucide-react';
import { HOME_FAQS } from '../data/faqs';
import { SERVICES } from '../data/services';


/**
 * Native <details>: the answer is always in the HTML (crawlers, AI assistants and
 * no-JS visitors read it), opens with keyboard and screen readers out of the box,
 * and needs no JavaScript. The old accordion only rendered an answer after a click.
 */
function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex items-center justify-between py-6 text-left gap-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded">
        <h3 className="text-ink font-medium text-[1.0625rem] md:text-lg tracking-[-0.01em] group-hover:text-accent transition-colors">{q}</h3>
        <ChevronDown aria-hidden="true" className="w-5 h-5 text-ink-3 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180 group-open:text-accent" />
      </summary>
      <p className="text-ink-2 leading-relaxed pb-8 max-w-2xl">{a}</p>
    </details>
  );
}

export default function Services() {
  return (
    <>
      <section id="services" aria-labelledby="services-title" className="py-24 md:py-36 border-t border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-20" data-reveal>
            <div className="lg:col-span-7">
              <p className="section-index mb-6"><b>02</b> / Services</p>
              <h2 id="services-title" className="t-h2">One build. Four ways to be <span className="serif-em">found</span>.</h2>
            </div>
            <p className="t-lead lg:col-span-5 lg:pt-14">
              Design gets attention, SEO earns the traffic, AEO wins the answer and GEO gets you
              cited. Canvex does all four in one build, so you don't need a designer and a separate
              SEO agency.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line rounded-[1.25rem] overflow-hidden">
            {SERVICES.map((service, i) => (
              <li
                key={service.key}
                data-reveal
                style={{ ['--reveal-delay' as string]: `${(i % 2) * 90}ms` } as React.CSSProperties}
                className="bg-base p-8 md:p-10 lg:p-12 flex flex-col"
              >
                <p className="t-micro mb-10 flex items-center gap-3">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="t-h3 text-[clamp(1.5rem,1.2rem+1vw,2rem)] mb-3">{service.name}</h3>
                <p className="text-ink-2 mb-8 max-w-md">{service.outcome}</p>
                <ul className="mt-auto border-t border-line">
                  {service.deliverables.map((d) => (
                    <li key={d} className="py-3 border-b border-line text-[0.9375rem] text-ink flex items-baseline gap-3">
                      <span className="t-micro text-ink-3" aria-hidden="true">—</span>{d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="py-24 md:py-36 border-t border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="section-index mb-6"><b>03</b> / FAQ</p>
            <h2 id="faq-title" className="t-h2">Common questions</h2>
          </div>
          <div className="lg:col-span-8 border-t border-line">
            {HOME_FAQS.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
