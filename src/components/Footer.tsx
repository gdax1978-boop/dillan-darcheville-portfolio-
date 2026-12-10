import React from 'react';

import { Link } from 'react-router-dom';
import { projectsData } from '../data/caseStudies';
import { SOCIAL_LINKS, STUDIO } from '../data/site';



export default function Footer() {
  return (
    <footer role="contentinfo" aria-label="Site footer" className="bg-[#030303] py-20 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-16">
          <div className="relative h-20 w-20 md:h-32 md:w-32 flex-shrink-0">
            <img
              src="/canvex-logo.webp"
                  width={512}
                  height={459}
                  decoding="async"
              alt="CANVEX Studio"
              className="h-full w-full object-contain"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(0, 240, 255, 1)) brightness(1.5) contrast(1.8)',
              }}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-end border-b border-white/10 pb-20 mb-12">
          <div>
            <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-12 uppercase">
              STAY <br /> CONNECTED.
            </h2>
            <div className="flex flex-col gap-6">
              <a
                href="mailto:canvexstudio@gmail.com"
                className="text-2xl md:text-4xl font-serif italic border-b border-[#00F0FF]/30 hover:border-[#00F0FF] hover:text-[#00F0FF] hover:shadow-[0_4px_20px_rgba(0,240,255,0.3)] transition-all pb-2 w-fit"
              >
                canvexstudio@gmail.com
              </a>

            </div>
          </div>

          <div className="md:justify-self-end">
            <nav role="navigation" aria-label="Footer navigation" className="grid grid-cols-2 gap-12 text-sm">
              <div className="space-y-4">
                <h3 className="font-bold uppercase tracking-widest text-[10px] text-white/50">Navigation</h3>
                <div className="flex flex-col gap-2 text-white/80">
                  <Link to="/" className="hover:text-[#00F0FF] hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all">Home</Link>
                  <Link to="/#work" className="hover:text-[#00F0FF] hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all">Work</Link>
                  <Link to="/#services" className="hover:text-[#00F0FF] hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all">Services</Link>
                  <Link to="/#about" className="hover:text-[#00F0FF] hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all">About</Link>
                  <Link to="/blog" className="hover:text-[#00F0FF] hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all">Blog</Link>
                  <Link to="/free-audit" className="hover:text-[#00F0FF] hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all">Free Site Audit</Link>
                  <Link to="/#contact" className="hover:text-[#00F0FF] hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all">Contact</Link>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold uppercase tracking-widest text-[10px] text-white/50">Work</h3>
                <div className="flex flex-col gap-2 text-white/80 text-xs font-light">
                  {Object.values(projectsData).map((project) => (
                    <a
                      key={project.slug}
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} (opens the live site in a new tab)`}
                      className="hover:text-[#00F0FF] transition-colors py-1"
                    >
                      {project.title}
                    </a>
                  ))}
                </div>
              </div>
            </nav>
            {SOCIAL_LINKS.length > 0 ? (
              <ul aria-label="Canvex Studio elsewhere" className="mt-10 flex flex-wrap gap-6 text-sm text-white/80">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer me" className="hover:text-[#00F0FF] transition-colors">{s.label}</a>
                  </li>
                ))}
              </ul>
            ) : import.meta.env.DEV ? (
              <p className="mt-10 text-xs border border-dashed border-amber-400/60 text-amber-300 px-3 py-2 rounded">
                DEV ONLY: add real social profile URLs in src/data/site.ts
              </p>
            ) : null}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-white/50 font-medium uppercase tracking-widest">
          <div className="flex flex-col gap-1">
            <div suppressHydrationWarning>© {new Date().getFullYear()} {STUDIO.name.toUpperCase()}. ALL RIGHTS RESERVED.</div>
            <address className="not-italic text-white/60 normal-case tracking-normal" itemScope itemType="https://schema.org/LocalBusiness">
              <meta itemProp="name" content={STUDIO.name} />
              <span itemProp="addressLocality">New York</span>, <span itemProp="addressRegion">NY</span> · <a href="mailto:canvexstudio@gmail.com" itemProp="email" className="hover:text-[#00F0FF] transition-colors">canvexstudio@gmail.com</a>
            </address>
          </div>
          <div className="flex gap-6 items-center">
            <Link to="/privacy" className="hover:text-[#00F0FF] transition-colors normal-case tracking-normal not-italic font-light">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#00F0FF] transition-colors normal-case tracking-normal not-italic font-light">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
