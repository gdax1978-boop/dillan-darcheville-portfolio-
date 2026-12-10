import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PROJECTS = [
  {
    slug: 'nicholas-brooklyn',
    title: 'Nicholas Brooklyn',
    category: 'E-Commerce / Wellness',
    description: 'A hybrid static/SSR storefront for a Brooklyn wellness apothecary, 1,200+ server-rendered product pages on Astro and the Shopify Storefront API.',
    image: '/case-nicholas-brooklyn.webp',
    link: 'https://www.nicholasbrooklyn.com/',
  },
  {
    slug: 'life-architect-advisors-360',
    title: 'Life Architect Advisors 360',
    category: 'Financial Services / Retirement',
    description: 'A fast, compliance-minded site for a fiduciary retirement-planning firm in Cherry Hill, NJ, with an interactive retirement calculator and no backend to maintain.',
    image: '/case-life-architect.webp',
    link: 'https://www.lifearchitect360.com/',
  },
  {
    slug: 'game-changers-gear',
    title: 'Game Changers Gear',
    category: 'E-Commerce / Sports',
    description: 'Custom baseball and softball uniforms, ordered team by team on a dependency-free static site with a Google Apps Script order pipeline.',
    image: '/case-game-changers-gear.webp',
    link: 'https://www.gamechangersgear.com/',
  },
];

/**
 * Selected work: large editorial rows, all text always visible (no hover-only
 * content, so touch, keyboard and crawlers get the same thing). Each card has one
 * clear link label, "View case study", stretched over the card, plus a separate
 * live-site link.
 */
export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24" data-reveal>
        <div className="lg:col-span-7">
          <p className="section-index mb-6"><b>01</b> / Selected work</p>
          <h2 id="work-title" className="t-h2">Recent builds, live and in use.</h2>
        </div>
        <p className="t-lead lg:col-span-5 lg:pt-14">
          Three client sites across wellness e-commerce, financial services and sports, each
          designed and built end to end by the studio.
        </p>
      </div>

      <ol className="flex flex-col gap-6 md:gap-8">
        {PROJECTS.map((project, index) => (
          <li key={project.slug} data-reveal>
            <article className="card group relative overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-elev-2">
                <img
                  src={project.image}
                  alt={`${project.title} website homepage hero`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  width={1600}
                  height={1000}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="lg:col-span-5 flex flex-col p-8 md:p-10 lg:p-12">
                <p className="t-micro mb-6">
                  <span className="text-accent">{String(index + 1).padStart(2, '0')}</span> · {project.category.replace(' / ', ' · ')}
                </p>
                <h3 className="t-h3 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] mb-4">{project.title}</h3>
                <p className="text-ink-2 mb-10">{project.description}</p>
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
    </section>
  );
}
