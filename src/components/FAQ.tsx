import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { HOME_FAQS } from '../data/faqs';
import { STUDIO } from '../data/site';

/**
 * Native <details>: the answer is always in the HTML (crawlers, AI assistants and
 * no-JS visitors read it), opens with keyboard and screen readers out of the box,
 * and needs no JavaScript. The old accordion only rendered an answer after a click.
 */
export function FAQItem({ q, a, open }: { q: string; a: string; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex items-center justify-between py-6 text-left gap-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded">
        <h3 className="text-ink font-medium text-[1.0625rem] md:text-lg tracking-[-0.01em] group-hover:text-accent transition-colors">{q}</h3>
        <ChevronDown aria-hidden="true" className="w-5 h-5 text-ink-3 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180 group-open:text-accent" />
      </summary>
      <p className="text-ink-2 leading-relaxed pb-8 max-w-2xl">{a}</p>
    </details>
  );
}

export default function FAQ() {
  return (
      <section id="faq" aria-labelledby="faq-title" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 id="faq-title" className="t-h2 mb-6">Common questions</h2>
            <p className="text-ink-2 mb-6 max-w-xs">
              Straight answers on cost, timing and how the work runs. Anything else, ask me on a call.
            </p>
            <a
              href={STUDIO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-ink border-b border-line-strong pb-1 hover:text-accent hover:border-accent transition-colors"
            >
              Book a free 30-minute call <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-8 border-t border-line">
          {HOME_FAQS.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} open={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
