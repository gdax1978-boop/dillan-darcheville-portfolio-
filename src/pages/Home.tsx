import { lazy, Suspense, useEffect } from 'react';
import Hero from '../components/Hero';
import { useSEO } from '../lib/useSEO';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lenis } from '../lib/lenisInstance';
import { homeSchemas } from '../data/schemas';

const Projects    = lazy(() => import('../components/Projects'));
const Services    = lazy(() => import('../components/Services'));
const About       = lazy(() => import('../components/About'));
const BlogSection = lazy(() => import('../components/BlogSection'));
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

  useEffect(() => {
    // Section reveal animations via ScrollTrigger.
    //
    // gsap.from() writes opacity:0 inline the moment it is created, and GSAP is
    // then the only thing that can take it back off. So a trigger that never
    // fires does not merely skip an animation, it leaves the content
    // permanently invisible. Two things guard against that here:
    //
    //   1. [data-self-reveal] sections are skipped. Those animate their own
    //      children (BlogSection uses motion's whileInView), and two systems
    //      writing the same nodes meant GSAP's opacity:0 outlived motion's
    //      transform, stranding the cards.
    //   2. Positions are recomputed on layout change. Every section below the
    //      hero is lazy() and mounts *after* this effect, so each one growing
    //      the document invalidates the start/end offsets ScrollTrigger cached
    //      at creation. Lenis drives scrolling through gsap.ticker and never
    //      refreshes on its own, so without this a trigger keeps comparing
    //      scroll position against offsets for a much shorter page and stays
    //      un-fired.
    const ctx = gsap.context(() => {
      gsap.utils
        .toArray<HTMLElement>('section:not([data-self-reveal])')
        .forEach((section) => {
          const children = section.querySelectorAll<HTMLElement>(
            'h2, h3, p, [class*="card"], [class*="grid"] > *, article, .reveal-item'
          );
          if (!children.length) return;
          gsap.from(children, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          });
        });
    });

    // Debounced: ScrollTrigger.refresh() can itself alter layout, and an
    // undebounced ResizeObserver would feed that straight back in.
    let pending: number | undefined;
    const refresh = () => {
      window.clearTimeout(pending);
      pending = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(document.body);
    window.addEventListener('load', refresh);

    return () => {
      window.clearTimeout(pending);
      observer.disconnect();
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  useSEO(
    'Dillan Darcheville | Web Designer & Developer, New York',
    'New York-based web designer and developer specializing in creative direction, interface design, web development, and experience design for brands globally.',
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
        <BlogSection />
        <Contact />
        <FloatingCTA />
      </Suspense>
    </main>
  );
}
