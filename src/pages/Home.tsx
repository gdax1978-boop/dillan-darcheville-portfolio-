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
const FloatingCTA = lazy(() => import('../components/FloatingCTA'));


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
    'Websites built to be found by people, Google and AI. Web design, SEO, AEO and GEO in one build, from a founder-led studio in New York.',
    '/',
    homeSchemas
  );

  return (
    <main>
      <Hero />
      <Suspense fallback={null}>
        <Projects />
        <Services />
        <Process />
        <Pricing />
        <FAQ />
        <About />
        <Contact />
        <FloatingCTA />
      </Suspense>
    </main>
  );
}
