import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import NotFoundPage from './pages/NotFoundPage';

const loadCaseStudy = () => import('./pages/CaseStudy');
const loadBlogPost  = () => import('./pages/BlogPost');
const CaseStudy     = lazy(loadCaseStudy);
const BlogPost      = lazy(loadBlogPost);
const BlogIndex     = lazy(() => import('./pages/BlogIndex'));
const FreeAudit       = lazy(() => import('./pages/FreeAudit'));
const TermsOfService  = lazy(() => import('./pages/TermsOfService'));
const PrivacyPolicy   = lazy(() => import('./pages/PrivacyPolicy'));
const CookieConsent = lazy(() => import('./components/CookieConsent'));
const AIChatWidget  = lazy(() => import('./components/AIChatWidget'));
const ScrollProgress = lazy(() => import('./components/ScrollProgress'));
const CursorGlow    = lazy(() => import('./components/CursorGlow'));

/**
 * Renders nothing on the server and during hydration, then mounts its children.
 * For widgets that depend on the browser (cookie banner reads localStorage, cursor
 * glow reads pointer type, chat, scroll bar) and add nothing to the page's content:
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
  // Fetch the detail-page chunks once the home page has settled, so tapping a
  // case-study or blog link swaps the page immediately instead of leaving the
  // old page on screen while the chunk downloads.
  useEffect(() => {
    const warm = () => { loadCaseStudy(); loadBlogPost(); };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warm, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(warm, 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#00F0FF] focus:text-black focus:rounded-full focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>
      <ClientOnly>
        <ScrollProgress />
        <CursorGlow />
      </ClientOnly>
      <div className="grain min-h-screen font-sans selection:bg-accent selection:text-black flex flex-col">
        <Header />
        {/* Each page renders its own <main>; this wrapper is only the skip-link target
            (a <main> inside a <main> is invalid). */}
        <div id="main-content" className="flex-grow" tabIndex={-1}>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home />} />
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
          <CookieConsent />
          <AIChatWidget />
        </ClientOnly>
      </div>
    </>
  );
}
