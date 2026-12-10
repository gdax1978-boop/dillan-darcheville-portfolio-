/**
 * "The Visibility Prism", static version.
 *
 * One beam of white light (the client's website) enters a glass prism and splits
 * into four beams: Design · SEO · AEO · GEO, each travelling to a faint destination
 * glyph (a browser, a search bar, an answer card, an AI chat bubble). Message: one
 * build, found everywhere.
 *
 * This is pure SVG + CSS: it costs no JavaScript and never blocks the LCP (the hero
 * headline). Phase 7 layers the interactive WebGL prism over it on capable devices;
 * this stays as the poster until WebGL is ready, and as the fallback for reduced
 * motion, no WebGL and low-power devices.
 *
 * Decorative: aria-hidden. The same information is in the hero copy and Services.
 */

import type { CSSProperties } from 'react';

const BEAMS = [
  { label: 'Design', y: 118, exit: [322, 250] as const },
  { label: 'SEO', y: 222, exit: [334, 284] as const },
  { label: 'AEO', y: 326, exit: [346, 318] as const },
  { label: 'GEO', y: 430, exit: [357, 349] as const },
];

const ENTRY: [number, number] = [190, 292];

function Glyph({ kind, x, y }: { kind: string; x: number; y: number }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'Design': // browser window
      return (
        <g transform={`translate(${x} ${y})`} {...common}>
          <rect x="-15" y="-11" width="30" height="22" rx="3" />
          <path d="M-15 -5 H15" />
          <circle cx="-11" cy="-8" r="0.8" fill="currentColor" />
          <circle cx="-8" cy="-8" r="0.8" fill="currentColor" />
        </g>
      );
    case 'SEO': // search bar
      return (
        <g transform={`translate(${x} ${y})`} {...common}>
          <rect x="-17" y="-7" width="34" height="14" rx="7" />
          <circle cx="-9" cy="0" r="3" />
          <path d="M-6.8 2.2 L-5 4" />
          <path d="M-1 0 H10" opacity="0.6" />
        </g>
      );
    case 'AEO': // answer card
      return (
        <g transform={`translate(${x} ${y})`} {...common}>
          <rect x="-15" y="-12" width="30" height="24" rx="3" />
          <path d="M-10 -5 H10 M-10 0 H6 M-10 5 H2" opacity="0.8" />
        </g>
      );
    default: // AI chat bubble
      return (
        <g transform={`translate(${x} ${y})`} {...common}>
          <path d="M-15 -10 H15 A3 3 0 0 1 18 -7 V5 A3 3 0 0 1 15 8 H-4 L-10 13 V8 H-15 A3 3 0 0 1 -18 5 V-7 A3 3 0 0 1 -15 -10 Z" />
          <path d="M-7 -1 h0.01 M0 -1 h0.01 M7 -1 h0.01" strokeWidth="2.4" />
        </g>
      );
  }
}

export default function PrismPoster({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 640 540" className="w-full h-auto overflow-visible" role="presentation">
        <defs>
          <linearGradient id="prism-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EDEDEA" stopOpacity="0.10" />
            <stop offset="0.5" stopColor="#EDEDEA" stopOpacity="0.03" />
            <stop offset="1" stopColor="#EDEDEA" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="beam-in" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#EDEDEA" stopOpacity="0" />
            <stop offset="1" stopColor="#EDEDEA" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="beam-out" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6EE7F9" stopOpacity="0.95" />
            <stop offset="1" stopColor="#6EE7F9" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#6EE7F9" stopOpacity="0.12" />
            <stop offset="1" stopColor="#6EE7F9" stopOpacity="0" />
          </radialGradient>
          <clipPath id="prism-clip">
            <path d="M262 88 L376 404 L148 404 Z" />
          </clipPath>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>

        {/* faint halo behind the prism */}
        <circle cx="262" cy="290" r="210" fill="url(#halo)" />

        {/* incoming white beam: the client's website */}
        <path d={`M0 300 L${ENTRY[0]} ${ENTRY[1]}`} stroke="url(#beam-in)" strokeWidth="6" filter="url(#soft)" opacity="0.5" />
        <path d={`M0 300 L${ENTRY[0]} ${ENTRY[1]}`} stroke="url(#beam-in)" strokeWidth="1.6" />

        {/* dispersion inside the glass */}
        {BEAMS.map((b) => (
          <path key={`in-${b.label}`} d={`M${ENTRY[0]} ${ENTRY[1]} L${b.exit[0]} ${b.exit[1]}`} stroke="#EDEDEA" strokeOpacity="0.35" strokeWidth="1" />
        ))}

        {/* the prism */}
        <path d="M262 88 L376 404 L148 404 Z" fill="url(#prism-glass)" stroke="#EDEDEA" strokeOpacity="0.55" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M262 88 L250 404" stroke="#EDEDEA" strokeOpacity="0.12" strokeWidth="1" />
        <path d="M270 120 L355 372" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="0.75" />
        <g clipPath="url(#prism-clip)">
          <rect className="prism-sweep" x="120" y="60" width="110" height="380" fill="url(#sweep)" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
        </g>

        {/* four outgoing beams, destination glyphs and labels */}
        {BEAMS.map((b, i) => {
          const end: [number, number] = [584, b.y];
          const len = Math.hypot(end[0] - b.exit[0], end[1] - b.exit[1]);
          return (
            <g key={b.label}>
              <path d={`M${b.exit[0]} ${b.exit[1]} L${end[0]} ${end[1]}`} stroke="url(#beam-out)" strokeWidth="5" filter="url(#soft)" opacity="0.35" />
              <path
                className="beam-draw"
                d={`M${b.exit[0]} ${b.exit[1]} L${end[0]} ${end[1]}`}
                stroke="url(#beam-out)"
                strokeWidth="1.5"
                style={{ ['--len' as string]: Math.ceil(len), animationDelay: `${0.5 + i * 0.12}s` } as CSSProperties}
              />
              <g style={{ color: '#A8A8A3' }}>
                <Glyph kind={b.label} x={614} y={b.y} />
              </g>
              <text x={end[0] - 6} y={b.y - 12} textAnchor="end" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.6" fill="#EDEDEA" opacity="0.85">
                {b.label.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
