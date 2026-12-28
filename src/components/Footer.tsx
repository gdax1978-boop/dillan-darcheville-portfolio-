import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Availability from './Availability';
import { SERVICE_LINKS, WORK_LINKS, type NavLink } from '../data/nav';
import { Linkedin, Instagram, Twitter, Github, Dribbble } from 'lucide-react';
import { SOCIAL_LINKS, STUDIO, type SocialLink } from '../data/site';

const SOCIAL_ICONS: Record<SocialLink['label'], typeof Linkedin> = {
  LinkedIn: Linkedin,
  Instagram,
  X: Twitter,
  GitHub: Github,
  Dribbble,
};


const FOOTER_LINKS: { title: string; links: NavLink[] }[] = [
  { title: 'Services', links: SERVICE_LINKS },
  { title: 'Work', links: [...WORK_LINKS, ['All work', '/work']] },
  {
    title: 'Studio',
    links: [['Process', '/#process'], ['Pricing', '/#pricing'], ['About', '/#about'], ['Journal', '/blog'], ['Free audit', '/free-audit'], ['Contact', '/#contact']],
  },
];

/**
 * Local time at the studio, e.g. "New York 3:07 PM". Rendered after mount only
 * (the prerendered HTML can't know the time), so the server output just says
 * "New York" and nothing shifts.
 */
function NewYorkTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="tabular text-ink-2">
      New York <span className="inline-block min-w-[4.75rem]">{time}</span>
    </span>
  );
}

/** Pages that already end with their own invitation to book. */
const HAS_OWN_CTA = ['/', '/work', '/free-audit'];

export default function Footer() {
  const { pathname } = useLocation();
  const compact = HAS_OWN_CTA.includes(pathname.replace(/(.)\/$/, '$1'));
  return (
    <footer role="contentinfo" aria-label="Site footer" className="bg-base pt-16 md:pt-24 pb-24 lg:pb-28 border-t border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Final CTA band, unless the page has just made the same offer. */}
        {!compact && <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-24 mb-16 border-b border-line">
          <div className="lg:col-span-8">
            <Logo className="mb-12" />
            <h2 className="t-h1 mb-8">Ready to be the one they <span className="serif-em text-accent">find</span>?</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={STUDIO.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a free call</a>
              <Link to="/free-audit" className="btn btn-ghost">Check my site for free</Link>
            </div>
            <p className="text-sm text-ink-3 mt-4">30 minutes · No pitch deck · Scope and price in writing</p>
            <Availability className="mt-6" />
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <p className="text-sm text-ink-3 mb-3">Email</p>
            <a href={`mailto:${STUDIO.email}`} className="text-xl md:text-2xl text-ink border-b border-line-strong hover:border-accent hover:text-accent transition-colors pb-1">
              {STUDIO.email}
            </a>
          </div>
        </div>}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 mb-10 border-b border-line">
          <div className="md:col-span-5">
            {compact && <Logo className="mb-8" />}
            <p className="text-ink-2 max-w-sm">
              Canvex Studio is an independent web design, SEO, AEO and GEO studio in New York,
              founded by Dillan Darcheville.
            </p>
            <ul aria-label="Canvex Studio elsewhere" className="mt-8 flex gap-3">
              {SOCIAL_LINKS.map(({ label, url }) => {
                const Icon = SOCIAL_ICONS[label];
                if (url) {
                  return (
                    <li key={label}>
                      <a href={url} target="_blank" rel="noopener noreferrer me" aria-label={`Canvex Studio on ${label}`} className="w-11 h-11 rounded-full border border-line-strong flex items-center justify-center text-ink-2 hover:text-ink hover:border-ink-2 transition-colors">
                        <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      </a>
                    </li>
                  );
                }
                // No URL yet: hidden on the live site, a visible reminder on the dev server.
                return import.meta.env.DEV ? (
                  <li key={label} title={`TODO: add the ${label} URL in src/data/site.ts`} className="w-11 h-11 rounded-full border border-dashed border-amber-400/60 flex items-center justify-center text-amber-300">
                    <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                  </li>
                ) : null;
              })}
            </ul>
          </div>

          <div className="md:col-span-7 md:justify-self-end">
            <nav aria-label="Footer navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-12 text-sm">
              {FOOTER_LINKS.map(({ title, links }) => (
                <div key={title}>
                  <h2 className="text-ink-3 mb-3">{title}</h2>
                  <ul>
                    {links.map(([label, to]) => (
                      <li key={to}><Link to={to} className="inline-flex items-center min-h-11 min-w-11 lg:min-h-0 lg:py-1.5 hover:text-accent transition-colors">{label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm text-ink-3">
          <div className="flex flex-col gap-1">
            <div suppressHydrationWarning>© {new Date().getFullYear()} {STUDIO.name}. All rights reserved.</div>
            <address className="not-italic text-ink-2" itemScope itemType="https://schema.org/LocalBusiness">
              <meta itemProp="name" content={STUDIO.name} />
              <span itemProp="addressLocality">New York</span>, <span itemProp="addressRegion">NY</span> · <a href="mailto:canvexstudio@gmail.com" itemProp="email" className="inline-flex items-center min-h-11 lg:min-h-0 hover:text-accent transition-colors">canvexstudio@gmail.com</a>
            </address>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
            <NewYorkTime />
            <Link to="/privacy" className="inline-flex items-center min-h-11 hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="inline-flex items-center min-h-11 hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
