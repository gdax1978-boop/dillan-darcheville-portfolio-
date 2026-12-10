import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
// Self-hosted fonts (OFL). Each package ships unicode-range subsets, so the
// browser only downloads the latin files a page actually uses.
import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/geist-mono/wght.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './index.css';
import { reportWebVitals } from './lib/webVitals';
import { lenis } from './lib/lenisInstance';

// Lenis drives its own frame loop. (It used to be slaved to GSAP's ticker, which
// pulled ~110 KB of GSAP + ScrollTrigger into the entry bundle for two effects.)
function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages ship their real content in the HTML, so hydrate it. The 404 page
// (dist/404.html) is served for URLs that have no file of their own, so its markup
// is the generic 404 and may not match the route the browser is actually on; render
// that one fresh. Dev server pages are empty and also render fresh.
const prerendered = container.hasChildNodes() && !document.documentElement.hasAttribute('data-404');
if (prerendered) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

reportWebVitals();
