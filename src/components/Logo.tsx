/**
 * The Canvex mark as SVG, traced from /canvex-logo.webp. The raster version's
 * hairlines and tiny "STUDIO" wordmark broke up at header size; this stays crisp
 * at any size, and the stroke never thins below 1.25px (non-scaling stroke).
 */
const MARK =
  'M250 3 L125 75 L125 221 L250 295 L378 221 L315 183 L250 295 M250 3 L378 75 L215 75 M250 3 L172 150 M125 75 L210 221 M125 221 L293 221 M295 75 L315 108 L378 75';

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="118 -4 268 306" className={className} aria-hidden="true" focusable="false">
      <path d={MARK} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Mark + wordmark lockup, set in live text so it stays legible at any size. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 text-ink ${className}`}>
      <LogoMark className="h-8 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="uppercase text-[0.8125rem] font-normal tracking-[0.42em] mr-[-0.42em]">Canvex</span>{' '}
        <span className="uppercase mt-1.5 text-[0.5625rem] font-medium tracking-[0.5em] text-ink-3">Studio</span>
      </span>
    </span>
  );
}
