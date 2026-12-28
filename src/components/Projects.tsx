import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProofStrip from './ProofStrip';
import { projectsData, type ProjectData } from '../data/caseStudies';

const ALL = Object.values(projectsData);
const bySlug = (slug: string) => ALL.find((p) => p.slug === slug)!;

// Homepage order: the store leads, then pairs with contrasting palettes.
const HOME = [
  bySlug('nicholas-brooklyn'),
  bySlug('yogisha'),
  bySlug('life-architect-advisors-360'),
  bySlug('game-changers-gear'),
  bySlug('the-coochie-coach'),
];

/** The -800 and -2400 files sit next to each 1600px screenshot in /public. */
export const shotSrcSet = (src: string, widths: number[]) =>
  widths.map((w) => `${w === 1600 ? src : src.replace('.webp', `-${w}.webp`)} ${w}w`).join(', ');

/** The live site: a desktop view on wide screens, its phone view on phones. Never cropped at the sides. */
export function ProjectShot({ project, eager = false, sizes = '(min-width: 1280px) 584px, 50vw', className = '' }: { project: ProjectData; eager?: boolean; sizes?: string; className?: string }) {
  return (
    <div className={`project-media ${className}`}>
      <picture>
        <source media="(max-width: 767px)" srcSet={project.phoneImage} width={780} height={1560} />
        <img
          src={project.image}
          srcSet={shotSrcSet(project.image, [800, 1600, 2400])}
          sizes={sizes}
          alt={`${project.title} website`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          width={1600}
          height={1000}
          className="project-desktop"
        />
      </picture>
    </div>
  );
}

/**
 * A project: screenshot, then text that is always visible (no hover-only content, so
 * touch, keyboard and crawlers get the same thing). The case-study link is stretched
 * over the whole card; "Visit site" sits above it.
 */
export function ProjectCard({ project, headingLevel = 3, lead = false, className = '' }: { project: ProjectData; headingLevel?: 2 | 3; lead?: boolean; className?: string }) {
  const Title = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className={`project-card group relative ${lead ? 'project-card-lead' : ''} ${className}`} data-inview>
      <ProjectShot project={project} sizes={lead ? '(min-width: 1280px) 1184px, 100vw' : undefined} />
      <div className={`pt-6 ${lead ? 'lg:grid lg:grid-cols-12 lg:gap-8' : ''}`}>
        <div className={lead ? 'lg:col-span-5' : ''}>
          <Title className="t-h3 text-[clamp(1.5rem,1.2rem+1vw,2rem)]">{project.title}</Title>
          <p className="text-sm text-ink-3 mt-1.5 mb-4">{project.category.replace(' / ', ', ')}</p>
        </div>
        <div className={lead ? 'lg:col-span-7' : ''}>
          <p className="text-ink-2 max-w-xl mb-5">{project.summary}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              to={`/case-study/${project.slug}`}
              aria-label={`View case study: ${project.title}`}
              className="inline-flex items-center gap-2 font-medium text-ink group-hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']"
            >
              View case study <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 py-2 text-sm text-ink-2 hover:text-ink transition-colors"
              aria-label={`Visit site: ${project.title} (opens in a new tab)`}
            >
              Visit site <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/** One lead project across the page, then rows of two. */
export function ProjectGrid({ projects, headingLevel = 3 }: { projects: ProjectData[]; headingLevel?: 2 | 3 }) {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 md:gap-y-20">
      {projects.map((project, i) => (
        <li key={project.slug} className={i === 0 ? 'md:col-span-2' : ''}>
          <ProjectCard project={project} headingLevel={headingLevel} lead={i === 0} />
        </li>
      ))}
    </ol>
  );
}

export const PROJECTS_IN_ORDER = HOME;

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-16 md:pt-20 pb-24 md:pb-28 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-14 md:mb-20">
        <h2 id="work-title" className="t-h2 lg:col-span-7">Real businesses, live&nbsp;today.</h2>
        <p className="t-lead lg:col-span-5">
          Each one designed and built by the studio from start to finish. Open any of them and
          judge for yourself.
        </p>
      </div>

      <ProjectGrid projects={HOME} />
      <ProofStrip />
    </section>
  );
}
