import type React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Specimen from './Specimen';
import { SERVICES, servicePath } from '../data/services';

/**
 * The offer, shown instead of described: one real price from this site, as a person,
 * Google, an answer box and an AI assistant each read it (see Specimen.tsx). The
 * four beams from the hero prism land here in the same order. When the list enters
 * view each beam draws in and the shared fact is marked, the page's signature motion.
 */
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="on-paper py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 md:mb-20">
          <h2 id="services-title" className="t-h2 lg:col-span-7">One build. Four ways to be <span className="serif-em">found</span>.</h2>
          <p className="t-lead lg:col-span-5">
            Here is one fact from this website, our starting price, as each kind of reader sees it.
            Your site has to work for all four, so Canvex builds for all four at once.
          </p>
        </div>

        <ol className="spectrum grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14 md:gap-y-20" data-inview>
          {SERVICES.map((service, i) => (
            <li
              key={service.key}
              style={{ '--beam': service.beamInk, '--i': i } as React.CSSProperties}
              className="spectrum-item relative flex flex-col pt-5"
            >
              <p className="text-sm font-medium mb-4" style={{ color: service.beamInk }}>{service.reader} reads</p>
              <Specimen service={service} className="flex-1 mb-7" />
              <h3 className="t-h3 text-[clamp(1.5rem,1.2rem+1vw,2rem)] mb-2">
                {service.name}
                <span className="block text-[0.9375rem] font-normal tracking-normal text-paper-ink-2 mt-1.5">{service.fullName.replace(/ \(.*\)$/, '')}</span>
              </h3>
              <p className="text-paper-ink-2 max-w-md mb-4">{service.outcome}</p>
              <Link to={servicePath(service)} className="paper-link w-fit">
                {service.key === 'design' ? 'What a build includes' : `How ${service.name} works`} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
