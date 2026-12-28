import type React from 'react';
import { HOME_FAQS } from '../data/faqs';
import { SERVICES, servicePath, type Service } from '../data/services';

/**
 * One fact from this site ($1,500, the starting price) as each kind of reader gets it.
 * Nothing here is mocked up: the search result is the /services/web-design page's own
 * title and description, the answer is the first FAQ, and the AI lines are quoted from
 * public/llms.txt. Change the price and all four change with it.
 */
export const FACT = '$1,500';

const design = SERVICES.find((s) => s.key === 'design')!;
const priceFaq = HOME_FAQS[0];
const firstSentence = priceFaq.a.slice(0, priceFaq.a.indexOf('. ') + 1);

// Quoted from the Pricing section of public/llms.txt.
const LLMS_LINES = [
  '## Pricing',
  '- **Landing page / portfolio site:** from $1,500',
  '- **Full brand + web build:** $3,500 – $10,000+',
  '- **E-commerce (Shopify or headless):** from $3,500',
];

function Fact({ children }: { children: string }) {
  const at = children.indexOf(FACT);
  if (at < 0) return <>{children}</>;
  return (
    <>
      {children.slice(0, at)}
      <mark className="fact">{FACT}</mark>
      {children.slice(at + FACT.length)}
    </>
  );
}

const BODY: Record<Service['key'], () => React.ReactElement> = {
  design: () => (
    <div className="flex flex-col items-start">
      <p className="font-medium">Focused site</p>
      <p className="font-display font-[560] text-[clamp(2.25rem,1.2rem+3vw,3.75rem)] leading-none tracking-[-0.045em] mt-3 mb-4">
        <Fact>{`From ${FACT}`}</Fact>
      </p>
      <p className="text-paper-ink-2 max-w-[26ch]">A landing page or portfolio site for a person, a launch or a single offer.</p>
    </div>
  ),
  seo: () => (
    <div>
      <p className="text-sm leading-tight">Canvex Studio</p>
      <p className="text-[0.8125rem] text-paper-ink-2 mb-2">https://www.canvexstudio.com{servicePath(design).replace(/\//g, ' › ')}</p>
      <p className="text-[1.25rem] leading-snug text-[#1a0dab] mb-1.5">{design.metaTitle}</p>
      <p className="text-[0.9375rem] leading-normal text-paper-ink-2"><Fact>{design.metaDescription}</Fact></p>
    </div>
  ),
  aeo: () => (
    <div>
      <p className="font-medium text-[1.0625rem] mb-3">{priceFaq.q}</p>
      <p className="text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-snug tracking-[-0.01em]"><Fact>{firstSentence}</Fact></p>
    </div>
  ),
  geo: () => (
    <div className="font-mono text-[0.8125rem] leading-[1.75] break-words">
      {LLMS_LINES.map((line) => (
        <p key={line} className={line.includes(FACT) ? '' : 'text-paper-ink-2'}><Fact>{line}</Fact></p>
      ))}
    </div>
  ),
};

const SOURCE: Record<Service['key'], string> = {
  design: 'From the pricing on this site',
  seo: 'The title and description this site gives Google',
  aeo: 'From the questions on this page',
  geo: 'From this site\u2019s llms.txt file',
};

export default function Specimen({ service, className = '' }: { service: Service; className?: string }) {
  const Body = BODY[service.key];
  return (
    <figure data-key={service.key} className={`specimen ${className}`} style={{ '--beam': service.beamInk } as React.CSSProperties}>
      <div className="specimen-body"><Body /></div>
      <figcaption className="text-[0.8125rem] text-paper-ink-2 border-t border-paper-line px-6 md:px-8 py-3">
        {service.key === 'aeo' && className.includes('solo') ? 'From the questions on this site' : SOURCE[service.key]}
      </figcaption>
    </figure>
  );
}
