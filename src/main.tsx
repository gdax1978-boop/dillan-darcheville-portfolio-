import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

reportWebVitals();
