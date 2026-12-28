/**
 * How an engagement runs, in four steps. Numbered because the order is the point.
 * Timings repeat the figures already published in the FAQ (src/data/faqs.ts);
 * change them in both places together.
 */
const STEPS = [
  {
    name: 'Discover',
    body: 'A free 30-minute call about your business, your customers and how they search. You get a written scope and a quote before you commit to anything.',
    out: 'Scope & quote',
  },
  {
    name: 'Design',
    body: 'A design direction and your key pages, designed and reviewed with you before a line of production code is written.',
    out: 'Approved designs',
  },
  {
    name: 'Build',
    body: 'Your site, built by hand for speed, security and ease of use on every device, on safe hosting where every update can be undone.',
    out: 'A fast, secure site',
  },
  {
    name: 'Get found',
    body: 'Search and AI setup goes live with the site: clear answers to customers\u2019 questions, labels Google understands and pages AI assistants can read. Rankings take months; the groundwork is there from launch.',
    out: 'Ready for Google & AI',
  },
];

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="py-24 md:py-28 border-t border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 id="process-title" className="t-h2 mb-6">From first call to found.</h2>
            <p className="text-ink-2 max-w-xs">
              Most focused sites launch in about two weeks. Builds with a CMS, e-commerce or custom
              features usually take three to four.
            </p>
          </div>
        </div>
        <ol className="lg:col-span-8 border-t border-line">
          {STEPS.map((step, i) => (
            <li key={step.name} className="grid grid-cols-[3rem_1fr] md:grid-cols-[5rem_1fr_11rem] gap-x-6 gap-y-3 py-8 md:py-10 border-b border-line">
              <span className="font-mono text-sm text-ink-3 tabular pt-1.5" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="t-h3 mb-3">{step.name}</h3>
                <p className="text-ink-2 max-w-xl">{step.body}</p>
              </div>
              <p className="col-start-2 md:col-start-3 text-sm text-ink md:text-right md:pt-1.5">
                <span className="text-ink-3">You get: </span>{step.out}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
