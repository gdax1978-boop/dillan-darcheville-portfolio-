import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import NotFound from '../components/NotFound';
import { PROJECTS_IN_ORDER, ProjectShot, shotSrcSet } from '../components/Projects';
import { projectsData } from '../data/caseStudies';
import { findCaseStudy } from '../data/lookup';
import { caseStudySchemas, SITE } from '../data/schemas';
import { scrollToTopInstant } from '../lib/lenisInstance';
import { useSEO } from '../lib/useSEO';

export default function CaseStudy() {
  const { id } = useParams();
  useEffect(() => { scrollToTopInstant(); }, [id]);

  const found = findCaseStudy(id);
  const project = found ?? projectsData['1'];

  useSEO(
    found ? `${project.title} Case Study | Canvex Studio` : 'Case Study Not Found | Canvex Studio',
    found ? project.metaDescription : 'This case study could not be found. Browse selected work by Canvex Studio, New York.',
    found ? `/case-study/${project.slug}` : undefined,
    found ? caseStudySchemas(project) : undefined,
    found ? `${SITE}/og/${project.slug}.jpg` : undefined,
    'article',
    !found
  );
  if (!found) return <NotFound kind="case study" backTo="/work" backLabel="Back to all work" />;

  const at = PROJECTS_IN_ORDER.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS_IN_ORDER[(at + 1) % PROJECTS_IN_ORDER.length];

  return (
    <main>
      <header className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-12 md:pb-16">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Work', to: '/work' }, { label: project.title }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end enter">
          <h1 className="t-h1 lg:col-span-7">{project.title}</h1>
          <div className="lg:col-span-5">
            <p className="t-lead mb-6">{project.summary}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Open the live site <ArrowUpRight className="nudge w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Never cropped. Phones get a phone screenshot in a device frame; wider screens
          get the full 16:10 image. */}
      <figure className="enter enter-2 max-w-7xl mx-auto px-6 md:px-12">
        <div className="case-shot">
          <picture>
            <source media="(max-width: 767px)" srcSet={project.phoneImage} width={780} height={1560} />
            <img src={project.image} srcSet={shotSrcSet(project.image, [800, 1600, 2400])} sizes="(min-width: 1280px) 1184px, 100vw" alt={`${project.title} website homepage`} width={1600} height={1000} loading="eager" decoding="async" />
          </picture>
        </div>
      </figure>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
        <div className="lg:col-span-7 prose-canvex">
          <h2 className="!mt-0">The business</h2>
          <p>{project.overview}</p>
          <h2>What made it hard</h2>
          <p>{project.challenge}</p>
          <h2>What was built</h2>
          <p>{project.solution}</p>
        </div>
        <aside aria-label="Project details" className="lg:col-span-5 lg:pl-8">
          <dl className="lg:sticky lg:top-28 border-t border-line text-[0.9375rem]">
            {[
              ['Sector', project.category.replace(' / ', ', ')],
              ['Role', project.role],
              ['Timeline', project.duration.replace('Weeks', 'weeks')],
              ['Built with', project.techStack.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4 border-b border-line">
                <dt className="text-ink-3">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <figure className="max-w-7xl mx-auto px-6 md:px-12 pb-20 md:pb-28">
        <img
          src={project.insideImage}
          srcSet={shotSrcSet(project.insideImage, [800, 1600])}
          sizes="(min-width: 1280px) 1184px, 100vw"
          alt={project.insideCaption}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-xl md:rounded-[1.25rem] border border-line-strong"
        />
        <figcaption className="text-sm text-ink-3 mt-4">{project.insideCaption}</figcaption>
      </figure>

      <section aria-labelledby="change-title" className="on-paper">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="md:col-span-8 lg:col-span-7">
            <h2 id="change-title" className="t-h2 mb-10">What it does now</h2>
            <ul className="border-t border-paper-line">
              {project.results.map((r) => (
                <li key={r} className="t-h3 py-6 border-b border-paper-line">{r}</li>
              ))}
            </ul>
          </div>
          <img
            src={project.phoneImage}
            alt={`${project.title} website on a phone`}
            width={780}
            height={1560}
            loading="lazy"
            decoding="async"
            className="hidden md:block md:col-span-4 lg:col-start-9 w-full max-w-[18rem] h-auto rounded-[2.25rem] border-[7px] border-[#0A0A0B]"
          />
        </div>
      </section>

      <section aria-labelledby="next-title" className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="project-card group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" data-inview>
          <div className="lg:col-span-5">
            <p className="text-ink-3 mb-3">Next project</p>
            <h2 id="next-title" className="t-h2 mb-5">{next.title}</h2>
            <p className="text-ink-2 mb-6 max-w-md">{next.summary}</p>
            <Link to={`/case-study/${next.slug}`} className="inline-flex items-center gap-2 font-medium group-hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']">
              View case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <ProjectShot project={next} className="lg:col-span-7" />
        </div>
      </section>
    </main>
  );
}
