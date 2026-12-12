import { ArrowUpRight } from 'lucide-react';

/**
 * "Measured, not claimed": this site's own Google Lighthouse scores, with a link
 * that re-runs the test on PageSpeed Insights so any visitor can check them.
 *
 * Update SCORES and MEASURED after a production run of PageSpeed Insights (mobile).
 * Only publish numbers you have just seen on the live URL.
 */
const MEASURED = 'December 2026';
const SCORES: { label: string; value: number }[] = [
  { label: 'Performance', value: 93 },
  { label: 'Accessibility', value: 100 },
  { label: 'Best practices', value: 100 },
  { label: 'SEO', value: 100 },
];
const PSI = 'https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fwww.canvexstudio.com%2F';

export default function ProofStrip() {
  return (
    <aside aria-labelledby="proof-title" className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-t border-line pt-10">
      <div className="lg:col-span-4">
        <h3 id="proof-title" className="t-h3 mb-3">Measured, not claimed.</h3>
        <p className="text-ink-2 text-[0.9375rem] max-w-sm">
          This site, scored by Google&rsquo;s own free speed and quality test (Lighthouse) on a phone, {MEASURED}.
          Run it yourself; scores move a point or two between runs.
        </p>
      </div>
      <dl className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {SCORES.map((s) => (
          <div key={s.label}>
            <dt className="text-sm text-ink-3 mb-2">{s.label}</dt>
            <dd className="font-display font-[560] text-[2.5rem] leading-none tracking-[-0.04em] tabular text-ink">{s.value}</dd>
          </div>
        ))}
      </dl>
      <a
        href={PSI}
        target="_blank"
        rel="noopener noreferrer"
        className="lg:col-span-2 lg:justify-self-end inline-flex items-center gap-1.5 text-sm text-ink border-b border-line-strong pb-1 hover:text-accent hover:border-accent transition-colors w-fit"
      >
        Run the test <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </aside>
  );
}
