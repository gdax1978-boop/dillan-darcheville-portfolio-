import React from 'react';

import { Link } from 'react-router-dom';
import { projectsData } from '../data/caseStudies';
import { Linkedin, Instagram, Twitter, Github, Dribbble } from 'lucide-react';
import { SOCIAL_LINKS, STUDIO, type SocialLink } from '../data/site';

const SOCIAL_ICONS: Record<SocialLink['label'], typeof Linkedin> = {
  LinkedIn: Linkedin,
  Instagram,
  X: Twitter,
  GitHub: Github,
  Dribbble,
};



export default function Footer() {
  return (
    <footer role="contentinfo" aria-label="Site footer" className="bg-base py-20 md:py-28 border-t border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Final CTA band, on every page. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 md:pb-24 mb-16 border-b border-line">
          <div className="lg:col-span-8">
            <img src="/canvex-logo.webp" width={512} height={459} decoding="async" loading="lazy" alt="Canvex Studio" className="h-12 w-auto mb-12" />
            <h2 className="t-h1 mb-8">Ready to be the one they <span className="serif-em text-accent">find</span>?</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={STUDIO.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a strategy call</a>
              <Link to="/free-audit" className="btn btn-ghost">Get a free visibility audit</Link>
            </div>
            <p className="text-sm text-ink-3 mt-4">Free 30-minute call · No pitch deck · Clear next steps</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <p className="t-micro mb-3">Email</p>
            <a href={`mailto:${STUDIO.email}`} className="text-xl md:text-2xl text-ink border-b border-line-strong hover:border-accent hover:text-accent transition-colors pb-1">
              {STUDIO.email}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 mb-10 border-b border-line">
          <div className="md:col-span-5">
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
            <nav role="navigation" aria-label="Footer navigation" className="grid grid-cols-2 gap-12 text-sm">
              <div className="space-y-4">
                <h3 className="t-micro">Navigation</h3>
                <div className="flex flex-col gap-2 text-ink">
                  <Link to="/" className="hover:text-accent transition-all">Home</Link>
                  <Link to="/#work" className="hover:text-accent transition-all">Work</Link>
                  <Link to="/#services" className="hover:text-accent transition-all">Services</Link>
                  <Link to="/#about" className="hover:text-accent transition-all">About</Link>
                  <Link to="/blog" className="hover:text-accent transition-all">Blog</Link>
                  <Link to="/free-audit" className="hover:text-accent transition-all">Free Site Audit</Link>
                  <Link to="/#contact" className="hover:text-accent transition-all">Contact</Link>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="t-micro">Work</h3>
                <div className="flex flex-col gap-2 text-ink text-xs">
                  {Object.values(projectsData).map((project) => (
                    <a
                      key={project.slug}
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} (opens the live site in a new tab)`}
                      className="hover:text-accent transition-colors py-1"
                    >
                      {project.title}
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-ink-3 font-medium uppercase tracking-widest">
          <div className="flex flex-col gap-1">
            <div suppressHydrationWarning>© {new Date().getFullYear()} {STUDIO.name.toUpperCase()}. ALL RIGHTS RESERVED.</div>
            <address className="not-italic text-ink-2 normal-case tracking-normal" itemScope itemType="https://schema.org/LocalBusiness">
              <meta itemProp="name" content={STUDIO.name} />
              <span itemProp="addressLocality">New York</span>, <span itemProp="addressRegion">NY</span> · <a href="mailto:canvexstudio@gmail.com" itemProp="email" className="hover:text-accent transition-colors">canvexstudio@gmail.com</a>
            </address>
          </div>
          <div className="flex gap-6 items-center">
            <Link to="/privacy" className="hover:text-accent transition-colors normal-case tracking-normal not-italic">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent transition-colors normal-case tracking-normal not-italic">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
