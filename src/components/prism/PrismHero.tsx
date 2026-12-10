/**
 * Hero visual: poster first, WebGL when the device can carry it.
 *
 * - The poster (a real render of the 3D scene, /prism-poster-*.webp) is in the
 *   prerendered HTML, so the hero is never empty and needs no JavaScript.
 * - The WebGL scene loads lazily after the page has finished loading and the
 *   browser is idle, and only on capable devices: no reduced motion, a fine
 *   pointer, a wide viewport, more than 4 CPU cores, and a hardware GPU (software
 *   renderers such as SwiftShader/llvmpipe get the poster). It cross-fades in once
 *   its first frames have rendered. `?3d=force` skips the checks for testing.
 * - Rendering pauses while the hero is off-screen or the tab is hidden.
 */
import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const PrismScene = lazy(() => import('./PrismScene'));

function canRun3D(): boolean {
  if (typeof window === 'undefined') return false;
  const mode = new URLSearchParams(window.location.search).get('3d');
  const force = mode === 'force' || mode === 'still';
  if (force) return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (!window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return false;
  if ((navigator.hardwareConcurrency ?? 8) <= 4) return false;
  try {
    const c = document.createElement('canvas');
    const gl = (c.getContext('webgl2') || c.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) return false;
  } catch {
    return false;
  }
  return true;
}

export default function PrismHero() {
  const wrap = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const pointer = useRef<[number, number]>([0, 0]);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);
  const [frozen, setFrozen] = useState(false);

  // Decide after load + idle, so the 3D chunk never competes with first paint.
  useEffect(() => {
    if (!canRun3D()) return;
    let idle = 0;
    let timer = 0;
    const start = () => {
      const ric = (window as any).requestIdleCallback as ((cb: () => void, o?: { timeout: number }) => number) | undefined;
      if (ric) idle = ric(() => setEnabled(true), { timeout: 2000 });
      else timer = window.setTimeout(() => setEnabled(true), 600);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.removeEventListener('load', start);
      if (idle) (window as any).cancelIdleCallback?.(idle);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Scroll progress through the hero, and pointer position, fed to the scene by ref.
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const h = wrap.current?.offsetHeight || window.innerHeight;
      scroll.current = Math.min(1, Math.max(0, window.scrollY / h));
    };
    const onMove = (e: PointerEvent) => {
      pointer.current = [(e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1];
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, [enabled]);

  // Test/poster capture only (?3d=still): render for a few seconds, then freeze the
  // frame so a headless browser without a GPU can screenshot it.
  useEffect(() => {
    if (!ready || new URLSearchParams(window.location.search).get('3d') !== 'still') return;
    const t = window.setTimeout(() => { setFrozen(true); window.setTimeout(() => { (window as any).__prismFrozen = true; }, 2500); }, 10000);
    return () => clearTimeout(t);
  }, [ready]);

  // Pause rendering off-screen or in a hidden tab.
  useEffect(() => {
    if (!enabled || !wrap.current) return;
    let inView = true;
    const update = () => { if (!(window as any).__prismFrozen) setRunning(inView && document.visibilityState === 'visible'); };
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; update(); }, { threshold: 0 });
    io.observe(wrap.current);
    document.addEventListener('visibilitychange', update);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, [enabled]);

  return (
    <div ref={wrap} className="prism-stage" aria-hidden="true" data-ready={ready || undefined}>
      <picture className="prism-poster">
        <source media="(min-width: 1024px)" srcSet="/prism-poster-wide.avif" type="image/avif" />
        <source media="(min-width: 1024px)" srcSet="/prism-poster-wide.webp" type="image/webp" />
        <source srcSet="/prism-poster-square.avif" type="image/avif" />
        <img src="/prism-poster-square.webp" alt="" width={1200} height={1200} decoding="async" fetchPriority="high" />
      </picture>
      {enabled && (
        <div className="prism-canvas">
          <Suspense fallback={null}>
            <PrismScene scroll={scroll} pointer={pointer} onReady={() => setReady(true)} frameloop={frozen ? 'demand' : running ? 'always' : 'never'} />
          </Suspense>
        </div>
      )}
    </div>
  );
}
