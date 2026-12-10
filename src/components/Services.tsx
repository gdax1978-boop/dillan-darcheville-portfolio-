import type React from 'react';
import { SERVICES } from '../data/services';


export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 md:py-36 border-t border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
            <h2 id="services-title" className="t-h2 lg:col-span-7">One build. Four ways to be <span className="serif-em">found</span>.</h2>
            <p className="t-lead lg:col-span-5">
              Design gets attention, SEO earns the traffic, AEO wins the answer and GEO gets you
              cited. Canvex does all four in one build, so you don't need a designer and a separate
              SEO agency.
            </p>
          </div>

          {/* The spectrum: the four beams leaving the hero prism land here, one per
              service, in the same colours. They draw in once when the list enters view
              (the page's one signature motion; see .spectrum in index.css). */}
          <ol className="spectrum grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto_auto_auto]" data-inview>
            {SERVICES.map((service, i) => (
              <li
                key={service.key}
                style={{ ['--beam' as string]: service.beam, ['--i' as string]: i } as React.CSSProperties}
                className="spectrum-item relative pt-10 pb-12 md:pr-8 lg:px-8 lg:first:pl-0 lg:last:pr-0 flex flex-col lg:grid lg:grid-rows-subgrid lg:row-span-4 lg:gap-0"
              >
                <p className="text-sm font-medium mb-5 flex items-center gap-2.5" style={{ color: service.beam }}>
                  <span className="spectrum-dot" aria-hidden="true" />
                  {service.fullName.replace(/ \(.*\)$/, '')}
                </p>
                <h3 className="t-h3 text-[clamp(1.5rem,1.2rem+1vw,2rem)] mb-3">{service.name}</h3>
                <p className="text-ink-2 mb-8">{service.outcome}</p>
                <ul className="space-y-2.5 text-[0.9375rem] text-ink">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-baseline gap-3">
                      <span className="w-3 h-px shrink-0 translate-y-[-0.3em] bg-line-strong" aria-hidden="true" />{d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
  );
}
