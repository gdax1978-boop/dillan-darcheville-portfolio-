import { Check, Minus, X } from 'lucide-react';
import { Link } from 'react-router-dom';

/** Shape returned by api/_visibility.js. */
export interface VisibilityScan {
  score: number;
  checks: { id: string; points: number; earned: number; status: 'pass' | 'partial' | 'fail'; title: string; detail: string }[];
  llmsTxt: boolean;
}

const STATUS = {
  pass: { icon: Check, label: 'Passed', className: 'text-accent' },
  partial: { icon: Minus, label: 'Partly there', className: 'text-[#FFB800]' },
  fail: { icon: X, label: 'Needs work', className: 'text-[#FF7A7A]' },
} as const;

/** "Can AI read it?" section of the audit result. */
export default function VisibilityReport({ scan }: { scan: VisibilityScan }) {
  return (
    <section aria-labelledby="visibility-title" className="mb-14 border-t border-line pt-10">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 mb-8">
        <div>
          <h2 id="visibility-title" className="t-h3 text-[clamp(1.5rem,1.2rem+1vw,2rem)] mb-2">Can AI assistants read it?</h2>
          <p className="text-ink-2 max-w-xl">Whether ChatGPT, Perplexity, Claude and Google&rsquo;s AI can get in, read your text and tell who you are.</p>
        </div>
        <p className="font-display font-[560] text-5xl tracking-[-0.04em] leading-none tabular">
          {scan.score}<span className="text-[1rem] font-normal tracking-normal text-ink-3"> / 100</span>
        </p>
      </div>
      <ul className="border-t border-line">
        {scan.checks.map((c) => {
          const s = STATUS[c.status];
          return (
            <li key={c.id} className="grid grid-cols-[1.5rem_1fr] gap-4 py-5 border-b border-line">
              <s.icon className={`w-5 h-5 mt-1 ${s.className}`} aria-hidden="true" />
              <div>
                <h3 className="font-medium"><span className="sr-only">{s.label}: </span>{c.title}</h3>
                <p className="text-[0.9375rem] text-ink-2 mt-1 max-w-2xl">{c.detail}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-ink-3 mt-5 max-w-2xl">
        This measures whether your homepage can be read and quoted. It does not measure whether an assistant recommends you today.
        {scan.llmsTxt ? ' You also have an llms.txt file, which is a courtesy and not scored.' : ''}{' '}
        <Link to="/services/geo" className="text-ink-2 underline underline-offset-4 hover:text-ink">How AI visibility works</Link>
      </p>
    </section>
  );
}
