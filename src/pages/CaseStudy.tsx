import { scrollToTopInstant } from '../lib/lenisInstance';
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useSEO } from '../lib/useSEO';
import { projectsData } from '../data/caseStudies';
import { findCaseStudy } from '../data/lookup';
import { caseStudySchemas } from '../data/schemas';
import NotFound from '../components/NotFound';

export default function CaseStudy() {
  const { id } = useParams();

  useEffect(() => {
    scrollToTopInstant();
  }, []);

  const found = findCaseStudy(id);
  const notFound = !found;
  const caseStudy = found ?? projectsData['1'];

  const [breadcrumbSchema, caseStudySchema] = caseStudySchemas(caseStudy);

  useSEO(
    notFound
      ? 'Case Study Not Found | Canvex Studio'
      : `${caseStudy.title} Case Study | Canvex Studio`,
    notFound
      ? 'This case study could not be found. Browse selected work by Canvex Studio, New York.'
      : caseStudy.metaDescription,
    notFound ? undefined : `/case-study/${caseStudy.slug}`,
    notFound ? undefined : [breadcrumbSchema, caseStudySchema],
    notFound ? undefined : caseStudy.image,
    'article',
    notFound
  );

  if (notFound) {
    return <NotFound kind="case study" backTo="/work" backLabel="Back to all work" />;
  }

  return (
    <main className="min-h-screen pt-32 pb-20 bg-base text-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-ink-2 mb-6 font-medium uppercase tracking-widest">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <span>/</span>
          <Link to="/work" className="hover:text-accent transition-colors">Work</Link>
          <span>/</span>
          <span className="text-ink-2">{caseStudy.title}</span>
        </nav>

        <Link to="/work" className="inline-flex items-center gap-2 text-ink-2 hover:text-accent transition-all mb-8 uppercase tracking-widest text-xs font-bold">
          <ArrowLeft className="w-4 h-4" /> All work
        </Link>

        <div className="enter">
          <h1 className="text-5xl md:text-8xl font-display font-[560] tracking-[-0.035em] mb-8 text-ink">
            {caseStudy.title}
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 pt-8 border-t border-line">
            <div>
              <p className="font-bold uppercase tracking-widest text-[10px] text-ink-3 mb-2">Client</p>
              <p className="font-medium text-sm text-ink">{caseStudy.client}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-widest text-[10px] text-ink-3 mb-2">Role</p>
              <p className="font-medium text-sm text-ink">{caseStudy.role}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-widest text-[10px] text-ink-3 mb-2">Duration</p>
              <p className="font-medium text-sm text-ink">{caseStudy.duration}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-widest text-[10px] text-ink-3 mb-2">Live Link</p>
              <a href={caseStudy.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-sm text-accent transition-all">
                View Site <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Never cropped. Phones get a screenshot of the live site as a phone shows
          it, framed like a device; wider screens get the full 16:10 image. */}
      <figure className="enter enter-2 max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <div className="case-shot">
          <picture>
            <source media="(max-width: 767px)" srcSet={caseStudy.mobileImage} width={1080} height={2160} />
            <img
              src={caseStudy.image}
              alt={`${caseStudy.title} website, as designed and built by Canvex Studio`}
              width={1600}
              height={1000}
              loading="eager"
              decoding="async"
            />
          </picture>
        </div>
      </figure>

      <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-20 relative z-10">
        <section>
          <h2 className="text-2xl font-display font-[560] mb-6 text-ink">Overview</h2>
          <p className="text-ink-2 text-lg leading-relaxed">{caseStudy.overview}</p>
        </section>

        <section>
          <h2 className="text-2xl font-display font-[560] mb-6 text-ink">The Challenge</h2>
          <p className="text-ink-2 text-lg leading-relaxed">{caseStudy.challenge}</p>
        </section>

        <section>
          <h2 className="text-2xl font-display font-[560] mb-6 text-ink">The Solution</h2>
          <p className="text-ink-2 text-lg leading-relaxed">{caseStudy.solution}</p>
        </section>

        <section>
          <h2 className="text-2xl font-display font-[560] mb-8 text-ink">Key Results</h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudy.results.map((result: string, idx: number) => (
              <li key={idx} className="bg-elev/80 border border-line p-8 rounded-2xl flex items-center justify-center text-center">
                <span className="font-display font-[560] text-xl text-accent">{result}</span>
              </li>
            ))}
          </ul>
        </section>

        {caseStudy.techStack && caseStudy.techStack.length > 0 && (
          <section>
            <h2 className="text-2xl font-display font-[560] mb-8 text-ink">Tech Stack</h2>
            <div className="flex flex-wrap gap-4">
              {caseStudy.techStack.map((tech: string, idx: number) => (
                <span key={idx} className="px-6 py-3 rounded-full border border-line-strong text-ink font-medium text-sm tracking-wide bg-elev hover:bg-elev transition-colors">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="pt-8 border-t border-line">
          <p className="text-ink-3 text-sm mb-6">Ready to build something like this?</p>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-ink rounded-full font-medium transition-all"
          >
            Start a Project
          </Link>
        </section>
      </div>
    </main>
  );
}
