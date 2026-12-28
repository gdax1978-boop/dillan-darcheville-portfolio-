import { Fragment } from 'react';
import { Link } from 'react-router-dom';

/** Breadcrumb for inner pages. The last item is the current page. */
export default function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 md:mb-10">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink-3">
        {items.map(({ label, to }, i) => (
          <Fragment key={label}>
            {i > 0 && <li aria-hidden="true">/</li>}
            <li>
              {to
                ? <Link to={to} className="inline-block py-1 hover:text-ink transition-colors">{label}</Link>
                : <span aria-current="page" className="text-ink-2">{label}</span>}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
