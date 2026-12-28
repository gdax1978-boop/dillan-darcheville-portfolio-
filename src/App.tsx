import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import NotFoundPage from './pages/NotFoundPage';
import { useReveal } from './lib/useReveal';
import { useViewTransitions } from './lib/viewTransitions';

const loadCaseStudy = () => import('./pages/CaseStudy');
const loadBlogPost  = () => import('./pages/BlogPost');
const CaseStudy     = lazy(loadCaseStudy);
const BlogPost      = lazy(loadBlogPost);
const BlogIndex     = lazy(() => import('./pages/BlogIndex'));
const Work          = lazy(() => import('./pages/Work'));
const ServicePage   = lazy(() => import('./pages/ServicePage'));
const FreeAudit       = lazy(() => import('./pages/FreeAudit'));
const TermsOfService  = lazy(() => import('./pages/TermsOfService'));
const PrivacyPolicy   = lazy(() => import('./pages/PrivacyPolicy'));
const AIChatWidget  = lazy(() => import('./components/AIChatWidget'));
const FloatingCTA   = lazy(() => import('./components/FloatingCTA'));
const ScrollProgress = lazy(() => import('./components/ScrollProgress'));

/**
 * Renders nothing on the server and during hydration, then mounts its children.
 * For widgets that depend on the browser (cursor glow reads pointer type, chat,
 * scroll bar) and add nothing to the page's content:
 * keeping them out of the prerendered HTML avoids hydration mismatches and keeps
 * their code off the critical path.
 */
function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <Suspense fallback={null}>{children}</Suspense> : null;
}

/**
 * The app, without a router: main.tsx wraps it in <BrowserRouter> and hydrates the
 * prerendered HTML; entry-server.tsx wraps it in <StaticRouter> at build time.
 */
export default function App() {
  useReveal();
  useViewTransitions();

  // Fetch the detail-page chunks once the home page has settled, so tapping a
  // case-study or blog link swaps the page immediately instead of leaving the
  // old page on screen while the chunk downloads.
  useEffect(() => {
    let idle = 0;
    let timer = 0;
    const warm = () => { loadCaseStudy(); loadBlogPost(); };
    // Not before `load`: on a slow phone this would compete with the hero image.
    const queue = () => {
      if ('requestIdleCallback' in window) idle = window.requestIdleCallback(warm, { timeout: 4000 });
      else timer = setTimeout(warm, 2000) as unknown as number;
    };
    if (document.readyState === 'complete') queue();
    else window.addEventListener('load', queue, { once: true });
    return () => {
      window.removeEventListener('load', queue);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-ink focus:rounded-full focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>
      <ClientOnly>
        <ScrollProgress />
      </ClientOnly>
      <div className="grain min-h-screen font-sans flex flex-col">
        <Header />
        {/* Each page renders its own <main>; this wrapper is only the skip-link target
            (a <main> inside a <main> is invalid). */}
        <div id="main-content" className="flex-grow" tabIndex={-1}>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/services/:slug" element={<ServicePage />} />
              <Route path="/case-study/:id" element={<CaseStudy />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/free-audit" element={<FreeAudit />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>
        <Footer />
        <ClientOnly>
          <FloatingCTA />
          <AIChatWidget />
        </ClientOnly>
      </div>
    </>
  );
}
