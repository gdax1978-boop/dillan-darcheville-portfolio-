import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';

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
    <Router>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#00F0FF] focus:text-black focus:rounded-full focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <CursorGlow />
      <div className="grain min-h-screen font-sans selection:bg-accent selection:text-black flex flex-col">
        <Header />
        <main id="main-content" className="flex-grow" tabIndex={-1}>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/case-study/:id" element={<CaseStudy />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/free-audit" element={<FreeAudit />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <CookieConsent />
        <AIChatWidget />
      </div>
    </Router>
  );
}
