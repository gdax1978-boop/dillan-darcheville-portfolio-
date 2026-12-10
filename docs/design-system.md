# Canvex Studio design system

Source of truth: `src/index.css` (`@theme` tokens + component classes). This file
explains the decisions.

## Principle

Premium comes from restraint: one accent, one easing family, hairline borders,
generous space, and a strict type scale. No neon glows, glassmorphism, spotlight
cursors or stock gradients.

## Colour

| Token | Value | Use | Contrast on `base` |
|---|---|---|---|
| `base` | `#0A0A0B` | Page ground | — |
| `elev` / `elev-2` | `#111113` / `#18181B` | Cards, inputs, hover surfaces | — |
| `ink` | `#EDEDEA` | Primary text | 16.9:1 |
| `ink-2` | `#A8A8A3` | Secondary text | 8.3:1 |
| `ink-3` | `#8C8C87` | Labels, metadata | 5.9:1 (AA at 12px) |
| `line` / `line-strong` | ink at 10% / 18% | Hairline borders | — |
| `accent` "Signal" | `#6EE7F9` | CTAs, focus, key data only | 13.6:1 |
| `paper` / `paper-ink` / `paper-ink-2` | `#F3F2EE` / `#0A0A0B` / `#55554F` | Optional light sections (case studies, long reading) | 17.7:1 / 6.7:1 |

Why this accent: a cool, clean cyan reads as "signal / visibility", which is the
offer, and it keeps continuity with the Canvex logo's cyan without the old neon glow.

## Type

- **Geist** (variable, OFL): display headlines and UI.
- **Instrument Serif** italic (OFL): one emphasis word per headline, e.g. *found*.
- **Geist Mono** (OFL): micro-labels and metadata.

All self-hosted through `@fontsource` (no Google Fonts request; the CSP allows fonts
from `'self'` only). Fluid scale:

| Class | Size | Tracking | Use |
|---|---|---|---|
| `.t-display` | 2.6rem → 6.5rem | -0.045em | Rare, very large statements |
| `.t-h1` | 2.4rem → 4.75rem | -0.04em | Page titles, footer CTA |
| `.t-h2` | 2rem → 3.5rem | -0.035em | Section titles |
| `.t-h3` | 1.2rem → 1.5rem | -0.02em | Card titles |
| `.t-lead` | 1.125rem → 1.375rem | — | Intro paragraphs (`ink-2`) |
| body | 17px → 18px, 1.6 line height | — | Everything else |
| `.t-micro` | 12px mono, uppercase, 0.12em | — | Metadata |
| `.serif-em` | inherits size | -0.01em | Italic emphasis word |

## Layout

12-column grid inside `max-w-7xl` with `px-6 md:px-12`. Spacing on the 8px scale
(Tailwind steps 2, 4, 6, 8…). Sections use `py-24 md:py-36` and a top hairline.

## Components

`.btn` + `.btn-primary` (accent fill) / `.btn-ghost` (hairline) · `.card` (elev
surface, hairline border, 20px radius) · `.hairline` · `.t-micro` · `Logo` / `LogoMark`
(SVG, src/components/Logo.tsx; the raster logo is only used in structured data).

No eyebrow or "01 / Section" labels above headings: the heading carries the section.
Numbers only where order is information (the Process steps).

## Motion

- One easing family: `--ease-out` `cubic-bezier(0.22, 1, 0.36, 1)`; durations 400 /
  650 / 900ms (`--dur-1..3`).
- Hero: headline rises in but never starts transparent, so it is the LCP element from
  the first frame. Pure CSS.
- Signature moment (one per page): the services **spectrum**. The four prism beam
  colours (`beam` in src/data/services.ts) draw in across the four services, then a
  single highlight runs along each once. Nothing else on the page has an entrance.
- Project images wipe in with a `clip-path` as each card enters view, and a
  spring-follow "View case study" pill trails the cursor (fine pointers only).
- Page changes cross-fade with the View Transitions API (src/lib/viewTransitions.ts).
- `data-inview` adds `is-visible` when an element enters view, for components that
  own their entrance. `data-reveal` (fade + rise) still exists but is no longer used on
  the homepage. Content is only hidden after JS sets `html.reveal-ready`, so crawlers
  and no-JS visitors always see everything.
- Primary hero CTA has a subtle magnetic pull (fine pointers only).
- `prefers-reduced-motion`: animations and transitions off, reveal disabled, Lenis
  smooth scroll off.

## Not in this system (on purpose)

Skill-percentage bars, neon `box-shadow` glows, `backdrop-blur` glass cards,
mouse-follow spotlights and cursor glows were removed in Phase 2.
