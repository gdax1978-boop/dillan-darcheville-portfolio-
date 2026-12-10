import { useEffect, useState, type PointerEvent } from 'react';
import { motion, useSpring } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProofStrip from './ProofStrip';
import { projectsData, type ProjectData } from '../data/caseStudies';

const ALL = Object.values(projectsData);
const FEATURED = ALL.filter((p) => p.featured);

/**
 * A small "View case study" pill that follows the cursor over a project card, on a
 * spring so it trails the pointer instead of sticking to it. Decorative only: the
 * real link is always visible in the card. Mouse / trackpad only.
 */
function useCursorLabel() {
  const [enabled, setEnabled] = useState(false);
  const [on, setOn] = useState(false);
  const x = useSpring(0, { stiffness: 420, damping: 38, mass: 0.6 });
  const y = useSpring(0, { stiffness: 420, damping: 38, mass: 0.6 });

  useEffect(() => {
    setEnabled(window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const handlers = enabled ? {
    onPointerEnter: (e: PointerEvent) => { x.jump(e.clientX + 18); y.jump(e.clientY + 18); setOn(true); },
    onPointerMove: (e: PointerEvent) => {
      x.set(e.clientX + 18); y.set(e.clientY + 18);
      // Hide it over the separate "Visit site" link, which does something else.
      setOn(!(e.target as Element).closest('[data-external]'));
    },
    onPointerLeave: () => setOn(false),
  } : {};

  const label = enabled ? (
    <motion.div className="cursor-label" style={{ x, y }} data-on={on || undefined} aria-hidden="true">
      View case study
    </motion.div>
  ) : null;

  return { handlers, label };
}

/**
 * Project cards: large editorial rows, all text always visible (no hover-only
 * content, so touch, keyboard and crawlers get the same thing). Each card has one
 * clear link label, "View case study", stretched over the card, plus a separate
 * live-site link. Images wipe in with a clip-path as they scroll into view.
 * Used by the homepage (featured projects) and /work (all of them).
 */
export function ProjectList({ projects, headingLevel = 3 }: { projects: ProjectData[]; headingLevel?: 2 | 3 }) {
  const Title = headingLevel === 2 ? 'h2' : 'h3';
  const { handlers, label } = useCursorLabel();

  return (
    <>
      <ol className="flex flex-col gap-6 md:gap-8">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <article className="project-card card group relative overflow-hidden grid grid-cols-1 lg:grid-cols-12" data-inview {...handlers}>
              <div className="project-media lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-elev-2">
                <img
                  src={project.image}
                  alt={`${project.title} website homepage hero`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  width={1600}
                  height={1000}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 flex flex-col p-8 md:p-10 lg:p-12">
                <p className="t-micro mb-6">{project.category.replace(' / ', ' · ')}</p>
                <Title className="t-h3 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] mb-4">{project.title}</Title>
                <p className="text-ink-2 mb-10">{project.summary}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-line">
                  <Link
                    to={`/case-study/${project.slug}`}
                    className="inline-flex items-center gap-2 font-medium text-ink hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']"
                  >
                    View case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-external
                    className="relative z-10 inline-flex items-center gap-1.5 text-sm text-ink-2 hover:text-ink transition-colors"
                    aria-label={`Visit site: ${project.title} (opens in a new tab)`}
                  >
                    Visit site <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
      {label}
    </>
  );
}

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
        <h2 id="work-title" className="t-h2 lg:col-span-7">Recent builds, live and in use.</h2>
        <div className="lg:col-span-5">
          <p className="t-lead mb-6">
            Client sites across wellness e-commerce, financial services and coaching, each
            designed and built end to end by the studio.
          </p>
          <Link to="/work" className="inline-flex items-center gap-2 font-medium text-ink border-b border-line-strong pb-1 hover:text-accent hover:border-accent transition-colors">
            See all {ALL.length} projects <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ProjectList projects={FEATURED} />

      <ProofStrip />
    </section>
  );
}
