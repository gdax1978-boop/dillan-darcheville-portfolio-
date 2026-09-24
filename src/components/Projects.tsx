import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { GlowingStarsBackgroundCard } from '@/src/components/ui/glowing-stars';

const PROJECTS = [
  {
    slug: 'nicholas-brooklyn',
    title: 'Nicholas Brooklyn',
    category: 'E-Commerce / Wellness',
    description: 'A hybrid static/SSR storefront for a Brooklyn wellness apothecary, ~1,100 server-rendered product pages on Astro and the Shopify Storefront API.',
    image: '/case-nicholas-brooklyn.webp',
    link: 'https://www.nicholasbrooklyn.com/',
    span: 'col-span-1 md:col-span-2 row-span-2'
  },
  {
    slug: 'life-architect-advisors-360',
    title: 'Life Architect Advisors 360',
    category: 'Financial Services / Retirement',
    description: 'A fast, compliance-minded site for a fiduciary retirement-planning firm in Cherry Hill, NJ, with an interactive retirement calculator and no backend to maintain.',
    image: '/case-life-architect.webp',
    link: 'https://www.lifearchitect360.com/',
    span: 'col-span-1 md:col-span-2 row-span-1'
  },
  {
    slug: 'game-changers-gear',
    title: 'Game Changers Gear',
    category: 'E-Commerce / Sports',
    description: 'Custom baseball and softball uniforms, ordered team by team on a dependency-free static site with a Google Apps Script order pipeline.',
    image: '/case-game-changers-gear.webp',
    link: 'https://www.gamechangersgear.com/',
    span: 'col-span-1 md:col-span-2 row-span-1'
  },
];

function TiltCard({ children, className, onClick }: {
  children: React.ReactNode;
  className: string;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1200px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) scale3d(1.02,1.02,1.02)`;
    cardRef.current.style.transition = 'transform 0.08s ease';
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
    cardRef.current.style.transition = 'transform 0.5s ease';
  };

  return (
    <div
      ref={cardRef}
      className={className}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ willChange: 'transform' }}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  const navigate = useNavigate();

  return (
    <section id="work" aria-label="Selected Work" className="py-32 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6 uppercase">SELECTED WORK</h2>
          <p className="text-muted font-light text-lg">A curated collection of digital products and visual experiments that push the boundaries of the web.</p>
        </div>
      </div>

      {/* Dock target for the cinematic hero reel (desktop only). The fixed reel
          scales down and lands exactly here, so the hero becomes the portfolio. */}
      <div className="hidden lg:block mb-12">
        <div className="flex items-center gap-3 mb-3 text-[10px] font-mono uppercase tracking-widest text-white/40">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
          Showreel · 2.39:1
        </div>
        <div
          id="reel-dock"
          aria-hidden="true"
          className="relative w-full rounded-3xl overflow-hidden border border-white/10 bg-black/40"
          style={{ aspectRatio: '2.39 / 1' }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ delay: index * 0.1 }}
            className={project.span}
          >
            <TiltCard
              className="w-full h-full group relative overflow-hidden rounded-3xl bg-[#0A0A0A] border border-white/5 cursor-pointer hover:shadow-[0_0_40px_rgba(0,240,255,0.2)] transition-shadow duration-500"
              onClick={() => navigate(`/case-study/${project.slug}`)}
            >
              <img
                src={project.image}
                alt={project.title}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                width={1200}
                height={800}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Revealed on hover, on keyboard focus, and always on touch screens
                  where there is no hover — otherwise the live-site link is unreachable. */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 group-focus-within:translate-y-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100 transition-all duration-500">
                <span className="text-[#00F0FF] text-xs font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h3 className="text-white text-3xl font-display font-bold mb-4 uppercase drop-shadow-lg">{project.title}</h3>
                <p className="text-white/80 font-light text-sm mb-6 max-w-xs">{project.description}</p>
                <div className="flex items-center gap-4">
                  <a
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                    aria-label={`Visit ${project.title} live site (opens in a new tab)`}
                  >
                    Visit site <ExternalLink className="w-4 h-4" />
                  </a>
                  <Link
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    to={`/case-study/${project.slug}`}
                    className="p-3 rounded-full bg-black/50 backdrop-blur-md text-white border border-white/20 hover:scale-110 hover:border-[#00F0FF]/50 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                    aria-label={`View ${project.title} Case Study`}
                  >
                    <Plus className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

    </section>
  );
}

