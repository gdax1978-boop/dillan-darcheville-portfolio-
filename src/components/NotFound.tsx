import { Link } from 'react-router-dom';
import { ProjectCard, PROJECTS_IN_ORDER } from './Projects';

interface NotFoundProps {
  /** What was being looked for, e.g. "article" or "case study". */
  kind: string;
  backTo: string;
  backLabel: string;
}

/**
 * Shown when a route or id does not exist. The matching useSEO() call marks these
 * pages noindex, so they are never recorded as soft 404s.
 */
export default function NotFound({ kind, backTo, backLabel }: NotFoundProps) {
  return (
    <main className="max-w-7xl mx-auto w-full px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-28">
      <h1 className="t-h1 max-w-4xl mb-7">
        This {kind} can&rsquo;t be <span className="serif-em text-accent">found</span>.
      </h1>
      <p className="t-lead max-w-xl mb-9">The link may be out of date, or the address may have a typo in it.</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to={backTo} className="btn btn-primary">{backLabel}</Link>
        <Link to="/blog" className="btn btn-ghost">Read the journal</Link>
      </div>
      <h2 className="t-h3 mt-20 md:mt-28 mb-8 pt-8 border-t border-line">Or see some recent work</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
        {PROJECTS_IN_ORDER.slice(0, 2).map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </main>
  );
}
