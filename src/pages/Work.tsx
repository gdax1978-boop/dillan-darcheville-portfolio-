import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { scrollToTopInstant } from '../lib/lenisInstance';
import { useSEO } from '../lib/useSEO';
import { projectsData } from '../data/caseStudies';
import { workSchemas } from '../data/schemas';
import { STUDIO } from '../data/site';
import { ProjectList } from '../components/Projects';

const PROJECTS = Object.values(projectsData);

/** Every client project. Title and description must match src/data/staticPages.ts. */
export default function Work() {
  useEffect(() => { scrollToTopInstant(); }, []);
  useSEO(
    'Work | Client Websites by Canvex Studio, New York',
    'Client websites designed and built by Canvex Studio: e-commerce, financial services, coaching and wellness sites, each built to be found by Google and AI.',
    '/work',
    workSchemas(PROJECTS)
  );

  return (
    <main className="pt-36 md:pt-44 pb-24 md:pb-36 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24 enter">
        <h1 className="t-h1 lg:col-span-7">Client work, live and in use.</h1>
        <p className="t-lead lg:col-span-5 lg:pt-4">
          {PROJECTS.length} sites for real businesses: e-commerce, financial services, coaching and
          wellness. Each one designed and built end to end by the studio, and every one is live, so
          you can open it and judge for yourself.
        </p>
      </div>

      <ProjectList projects={PROJECTS} headingLevel={2} />

      <div className="mt-20 md:mt-28 border-t border-line pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h2 className="t-h3 max-w-xl">Want yours to be the next one people find?</h2>
        <a href={STUDIO.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full md:w-auto">
          Book a strategy call <ArrowUpRight className="nudge w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </main>
  );
}
