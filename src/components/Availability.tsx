import { AVAILABILITY } from '../data/site';

/**
 * "Booking projects for …" line. Only ever shows text Dillan has set in
 * src/data/site.ts; empty means nothing renders on the live site.
 */
export default function Availability({ className = '' }: { className?: string }) {
  if (!AVAILABILITY) {
    return import.meta.env.DEV ? (
      <p className={`inline-flex items-center gap-2.5 text-sm text-amber-300 border border-dashed border-amber-400/60 rounded-full px-3 py-1 ${className}`}>
        TODO: set AVAILABILITY in src/data/site.ts
      </p>
    ) : null;
  }
  return (
    <p className={`inline-flex items-center gap-2.5 text-sm text-ink-2 ${className}`}>
      <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
      {AVAILABILITY}
    </p>
  );
}
