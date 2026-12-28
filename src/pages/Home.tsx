import { lazy, Suspense, useEffect } from 'react';
import Hero from '../components/Hero';
import { useSEO } from '../lib/useSEO';
import { lenis } from '../lib/lenisInstance';
import { homeSchemas } from '../data/schemas';

const Projects    = lazy(() => import('../components/Projects'));
const Services    = lazy(() => import('../components/Services'));
const Process     = lazy(() => import('../components/Process'));
const Pricing     = lazy(() => import('../components/Pricing'));
const FAQ         = lazy(() => import('../components/FAQ'));
const About       = lazy(() => import('../components/About'));
const Contact     = lazy(() => import('../components/Contact'));


export default function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const scrollToHash = () => {
      const el = document.querySelector(hash);
      if (el) {
        lenis.scrollTo(el as HTMLElement, { immediate: true, offset: 0 });
      } else {
        requestAnimationFrame(scrollToHash);
      }
    };
    scrollToHash();
  }, []);

  useSEO(
    'Canvex Studio | Web Design, SEO, AEO & GEO in New York',
    'Websites for small businesses, designed and built by one person in New York and set up for Google and AI search. From $1,500. Free 30-minute call.',
    '/',
    homeSchemas
  );

  return (
    <main>
      <Hero />
      <Suspense fallback={null}>
        <Projects />
        <Services />
        <About />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </Suspense>
    </main>
  );
}
