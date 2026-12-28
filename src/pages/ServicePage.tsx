import type React from 'react';
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import { FAQItem } from '../components/FAQ';
import NotFound from '../components/NotFound';
import { ProjectShot } from '../components/Projects';
import Specimen from '../components/Specimen';
import { findCaseStudy } from '../data/lookup';
import { serviceSchemas } from '../data/schemas';
import { SERVICES, servicePath } from '../data/services';
import { STUDIO } from '../data/site';
import { scrollToTopInstant } from '../lib/lenisInstance';
import { useSEO } from '../lib/useSEO';

/** /services/<slug>. All copy lives in src/data/services.ts. */
export default function ServicePage() {
  const { slug } = useParams();
  useEffect(() => { scrollToTopInstant(); }, [slug]);

  const found = SERVICES.find((s) => s.slug === slug);
  const service = found ?? SERVICES[0];
  useSEO(
    found ? service.metaTitle : 'Service Not Found | Canvex Studio',
    found ? service.metaDescription : 'This service page could not be found.',
    found ? servicePath(service) : undefined,
    found ? serviceSchemas(service) : undefined,
    undefined,
    'website',
    !found
  );
  if (!found) return <NotFound kind="service" backTo="/#services" backLabel="See all services" />;

  const proof = findCaseStudy(service.proof.slug)!;
  const short = service.key === 'design' ? 'web design' : service.name;
  const others = SERVICES.filter((s) => s.key !== service.key);

  return (
    <main>
      <header className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-20 md:pb-28">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/#services' }, { label: service.name }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 enter">
            <h1 className="t-h1 mb-7">{service.headline}</h1>
            <p className="t-lead max-w-2xl mb-9">{service.definition}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={STUDIO.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Book a free call <ArrowUpRight className="nudge w-4 h-4" aria-hidden="true" />
              </a>
              <Link to="/free-audit" className="btn btn-ghost">Check my site for free</Link>
            </div>
          </div>
          <div className="lg:col-span-5 enter enter-2">
            <p className="text-sm font-medium mb-3" style={{ color: service.beam }}>What {service.reader.toLowerCase().replace('google', 'Google').replace(' ai ', ' AI ')} reads on this site</p>
            <Specimen service={service} className="solo" />
          </div>
        </div>
      </header>

      <section aria-labelledby="signs-title" className="border-t border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <h2 id="signs-title" className="t-h2 lg:col-span-5">You probably need this if</h2>
          <ul className="lg:col-span-7 border-t border-line">
            {service.signs.map((sign) => (
              <li key={sign} className="py-6 border-b border-line text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-snug tracking-[-0.01em]">{sign}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="included-title" className="on-paper">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <h2 id="included-title" className="t-h2 mb-12 md:mb-16">What you get</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 md:gap-y-14">
            {service.included.map((item) => (
              <div key={item.title} className="border-t border-paper-line pt-5">
                <dt className="t-h3 mb-2.5">{item.title}</dt>
                <dd className="text-paper-ink-2 max-w-lg">{item.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16 md:mt-20 pt-8 border-t-[3px] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8" style={{ borderColor: service.beamInk }}>
            <h3 className="t-h3 lg:col-span-4">What {service.key === 'design' ? 'it' : service.name} cannot do</h3>
            <p className="lg:col-span-8 text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-snug max-w-2xl">{service.limit}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="proof-title" className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="project-card group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" data-inview>
          <ProjectShot project={proof} className="lg:col-span-7" />
          <div className="lg:col-span-5">
            <h2 id="proof-title" className="t-h3 text-[clamp(1.5rem,1.2rem+1vw,2rem)] mb-4">{proof.title}</h2>
            <p className="t-lead mb-6">{service.proof.text}</p>
            <Link to={`/case-study/${proof.slug}`} className="inline-flex items-center gap-2 font-medium group-hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']">
              View case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <h2 id="faq-title" className="t-h2 lg:col-span-4">Questions about {short}</h2>
          <div className="lg:col-span-8 border-t border-line">
            {service.faqs.map((f, i) => <FAQItem key={f.q} q={f.q} a={f.a} open={i === 0} />)}
          </div>
        </div>
      </section>

      <nav aria-label="Other services" className="border-t border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <h2 className="t-h3 mb-8">Works together with</h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-8">
            {others.map((s) => (
              <li key={s.key}>
                <Link to={servicePath(s)} className="group block h-full py-6 border-t-2 border-(--b) hover:text-accent transition-colors" style={{ '--b': s.beam } as React.CSSProperties}>
                  <span className="flex items-center justify-between font-medium text-lg mb-1.5">{s.name}<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                  <span className="block text-[0.9375rem] text-ink-2">{s.outcome}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  );
}
