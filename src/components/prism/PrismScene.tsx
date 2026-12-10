/**
 * The Visibility Prism: WebGL hero scene (React Three Fiber).
 *
 * One beam of white light (the client's website) enters a refractive glass prism
 * and leaves as four beams: Design · SEO · AEO · GEO. Pulses of light travel along
 * each beam toward its destination (a browser, a search bar, an answer card, an AI
 * chat bubble). The prism drifts, tilts toward the cursor and turns as you scroll.
 *
 * Loaded lazily by PrismHero after first paint, only on capable devices. Nothing in
 * here fetches from the network (no HDR presets, no remote fonts), so it works under
 * the site's strict CSP. Decorative: the wrapper is aria-hidden and the same
 * information is in the hero copy and the Services section.
 */
import { useMemo, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Line, Grid, Sparkles, MeshTransmissionMaterial } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { SERVICES } from '../../data/services';

/* ── Geometry of the light path (prism space) ─────────────────────────────── */

const R = 1.35; // circumradius of the prism's triangular face
const APEX = new THREE.Vector2(0, R);
const BL = new THREE.Vector2(-R * Math.sin(Math.PI / 3), -R / 2);
const BR = new THREE.Vector2(R * Math.sin(Math.PI / 3), -R / 2);
const lerp2 = (a: THREE.Vector2, b: THREE.Vector2, t: number) => a.clone().lerp(b, t);

const ENTRY = lerp2(BL, APEX, 0.45);
const SOURCE = new THREE.Vector3(-9, -0.75, 0);
const EXITS = [0.34, 0.45, 0.56, 0.67].map((t) => lerp2(APEX, BR, t));
const ENDS = [
  new THREE.Vector3(2.2, 1.8, -0.35),
  new THREE.Vector3(2.5, 0.66, 0.1),
  new THREE.Vector3(2.5, -0.5, 0.1),
  new THREE.Vector3(2.2, -1.62, -0.35),
];
// Cool spectrum inside the accent family: ice → signal cyan → sky → indigo.
const BEAM_COLORS = ['#CFFAFE', '#6EE7F9', '#38BDF8', '#8B9CFF'];
const LABELS = ['Design', 'SEO', 'AEO', 'GEO'];

/* ── The glass prism ──────────────────────────────────────────────────────── */

function usePrismGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    const pts = [APEX, BR, BL];
    const r = 0.12; // corner rounding
    pts.forEach((p, i) => {
      const prev = pts[(i + 2) % 3];
      const next = pts[(i + 1) % 3];
      const a = p.clone().add(prev.clone().sub(p).normalize().multiplyScalar(r));
      const b = p.clone().add(next.clone().sub(p).normalize().multiplyScalar(r));
      if (i === 0) shape.moveTo(a.x, a.y);
      else shape.lineTo(a.x, a.y);
      shape.quadraticCurveTo(p.x, p.y, b.x, b.y);
    });
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.5,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 8,
      curveSegments: 24,
    });
    geo.translate(0, 0, -0.75);
    geo.computeVertexNormals();
    return geo;
  }, []);
}

function Prism() {
  const geo = usePrismGeometry();
  return (
    <mesh geometry={geo} castShadow={false}>
      <MeshTransmissionMaterial
        backside
        backsideThickness={0.6}
        samples={10}
        resolution={1024}
        transmission={1}
        thickness={1.25}
        roughness={0.04}
        ior={1.55}
        chromaticAberration={0.32}
        anisotropicBlur={0.06}
        distortion={0.04}
        distortionScale={0.4}
        temporalDistortion={0.02}
        clearcoat={1}
        clearcoatRoughness={0.05}
        attenuationDistance={1.35}
        attenuationColor="#7d8e95"
        color="#dfe6e8"
        envMapIntensity={0.95}
      />
    </mesh>
  );
}

/* ── Backlight: a soft radial glow behind the prism (generated, no network) ── */

function Backlight() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(210,228,235,0.16)');
    grad.addColorStop(0.35, 'rgba(110,231,249,0.05)');
    grad.addColorStop(0.7, 'rgba(139,156,255,0.015)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh position={[0.15, 0.1, -2.2]}>
      <planeGeometry args={[7.5, 7.5]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

/* ── Beams ────────────────────────────────────────────────────────────────── */

/** A beam is a soft wide halo, a bright core, and dashes of light that travel. */
function Beam({ from, to, color, width = 1, active = true, speed = 0.9, delay = 0 }: {
  from: THREE.Vector3; to: THREE.Vector3; color: string; width?: number; active?: boolean; speed?: number; delay?: number;
}) {
  const dash = useRef<any>(null);
  const points = useMemo(() => [from, to], [from, to]);
  const len = from.distanceTo(to);
  useFrame((_, dt) => {
    if (dash.current) dash.current.material.dashOffset -= dt * speed;
  });
  const k = active ? 1 : 0.28;
  return (
    <group>
      <Line points={points} color={color} lineWidth={9 * width} transparent opacity={0.07 * k} toneMapped={false} />
      <Line points={points} color={color} lineWidth={2.4 * width} transparent opacity={0.85 * k} toneMapped={false} />
      <Line
        ref={dash}
        points={points}
        color="#ffffff"
        lineWidth={2.2 * width}
        dashed
        dashSize={0.18}
        gapSize={len / 2.2}
        dashOffset={-delay}
        transparent
        opacity={0.95 * k}
        toneMapped={false}
      />
    </group>
  );
}

/* ── Destination chips (DOM, crisp at any resolution) ─────────────────────── */

const GLYPHS: Record<string, string> = {
  // browser window
  Design: 'M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5zM3 8.5h18M6.5 5.75h.01M9 5.75h.01',
  // search bar
  SEO: 'M7 4h10a7 7 0 0 1 0 14H7A7 7 0 0 1 7 4zM8.5 11a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M13 12.8l1.7 1.7',
  // answer card
  AEO: 'M4 4h16v16H4zM7.5 9h9M7.5 12.5h7M7.5 16h4.5',
  // chat bubble
  GEO: 'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17h0A2.5 2.5 0 0 1 4 14.5zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01',
};

function Chip({ i, active, setActive, chipRef }: {
  i: number; active: number | null; setActive: (v: number | null) => void; chipRef: (el: HTMLDivElement | null) => void;
}) {
  const label = LABELS[i];
  const on = active === i;
  const dim = active !== null && !on;
  return (
    <div ref={chipRef} className="prism-chip-anchor">
      <div
        onMouseEnter={() => setActive(i)}
        onMouseLeave={() => setActive(null)}
        className="prism-chip"
        data-on={on || undefined}
        data-dim={dim || undefined}
        style={{ ['--chip' as string]: BEAM_COLORS[i] }}
      >
        <span className="prism-chip-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={GLYPHS[label]} />
          </svg>
        </span>
        <span className="prism-chip-label">{label}</span>
        <span className="prism-chip-desc">{SERVICES[i].outcome}</span>
      </div>
    </div>
  );
}

/* ── Scene ────────────────────────────────────────────────────────────────── */

function Rig({ scroll, pointer, active, chips }: {
  scroll: MutableRefObject<number>; pointer: MutableRefObject<[number, number]>; active: number | null;
  chips: MutableRefObject<(HTMLDivElement | null)[]>;
}) {
  const group = useRef<THREE.Group>(null);
  const prism = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  // Frame so the prism sits at ~58% of the hero width whatever the aspect ratio.
  const base = 11.5;
  const halfH = Math.tan(THREE.MathUtils.degToRad(32 / 2)) * base;
  const visW = halfH * 2 * (size.width / Math.max(size.height, 1));
  // Wide (desktop): prism at ~66% of the hero width, right of the copy.
  // Square-ish (mobile poster): centre on the whole light path.
  const aspect = size.width / Math.max(size.height, 1);
  const lookX = aspect < 1.2 ? 0.75 : -0.16 * visW;
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const s = scroll.current;
    const [px, py] = pointer.current;
    if (prism.current) {
      // idle drift + cursor tilt + scroll turn, all damped
      const ry = Math.sin(t * 0.35) * 0.22 + px * 0.28 + s * 0.9;
      const rx = Math.cos(t * 0.27) * 0.06 - py * 0.16;
      prism.current.rotation.y = THREE.MathUtils.damp(prism.current.rotation.y, ry, 3, dt);
      prism.current.rotation.x = THREE.MathUtils.damp(prism.current.rotation.x, rx, 3, dt);
      prism.current.position.y = Math.sin(t * 0.6) * 0.05;
    }
    if (group.current) {
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, s * 1.1, 4, dt);
    }
    // camera pushes in slightly as you scroll toward Services
    camera.position.z = THREE.MathUtils.damp(camera.position.z, base - s * 1.4, 3, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, lookX - 0.9 + px * 0.35, 2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.45 + py * 0.2, 2, dt);
    camera.lookAt(lookX, 0, 0);

    // Pin each DOM chip to its beam's end point.
    if (group.current) {
      group.current.updateMatrixWorld();
      ENDS.forEach((end, i) => {
        const el = chips.current[i];
        if (!el) return;
        tmp.copy(end).applyMatrix4(group.current!.matrixWorld).project(camera);
        const x = (tmp.x * 0.5 + 0.5) * size.width;
        const y = (-tmp.y * 0.5 + 0.5) * size.height;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
    }
  });

  const entry3 = useMemo(() => new THREE.Vector3(ENTRY.x, ENTRY.y, 0), []);
  const exits3 = useMemo(() => EXITS.map((e) => new THREE.Vector3(e.x, e.y, 0)), []);

  return (
    <group ref={group}>
      {/* incoming white light: the client's website */}
      <Beam from={SOURCE} to={entry3} color="#ffffff" width={1.25} speed={1.4} />
      {/* dispersion inside the glass */}
      {exits3.map((e, i) => (
        <Line key={`in-${i}`} points={[entry3, e]} color={BEAM_COLORS[i]} lineWidth={1.6} transparent opacity={active === null || active === i ? 0.75 : 0.2} toneMapped={false} />
      ))}
      {/* four outgoing beams */}
      {exits3.map((e, i) => (
        <Beam key={`out-${i}`} from={e} to={ENDS[i]} color={BEAM_COLORS[i]} active={active === null || active === i} delay={i * 0.6} speed={0.8 + i * 0.08} />
      ))}

      <Backlight />
      <group ref={prism}>
        <Prism />
      </group>

      {/* glow where the light enters and leaves the glass */}
      <mesh position={[ENTRY.x, ENTRY.y, 0]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>

      <Sparkles count={120} scale={[16, 7, 6]} size={1.4} speed={0.25} opacity={0.32} color="#bff5ff" noise={0.6} />
    </group>
  );
}

function Lights() {
  return (
    <Environment resolution={256} frames={1}>
      {/* Studio lightformers instead of an HDR download: crisp highlights on the glass */}
      <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[-4, 2.5, 3]} scale={[4, 1.2, 1]} />
      <Lightformer form="rect" intensity={0.9} color="#e8eef0" position={[4, 1.5, 2]} scale={[2.5, 4, 1]} />
      <Lightformer form="ring" intensity={0.7} color="#6EE7F9" position={[0, -3, -4]} scale={3} />
      <Lightformer form="rect" intensity={0.4} color="#8B9CFF" position={[2, -2, -3]} scale={[5, 1, 1]} />
      <Lightformer form="rect" intensity={0.35} color="#ffffff" position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
    </Environment>
  );
}

export default function PrismScene({
  scroll,
  pointer,
  onReady,
  frameloop = 'always',
}: {
  scroll: MutableRefObject<number>;
  pointer: MutableRefObject<[number, number]>;
  onReady?: () => void;
  frameloop?: 'always' | 'never' | 'demand';
}) {
  const [active, setActive] = useState<number | null>(null);
  const chips = useRef<(HTMLDivElement | null)[]>([]);
  return (
    <>
    <Canvas
      frameloop={frameloop}
      dpr={[1, 1.75]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }}
      camera={{ position: [-2.6, 0.45, 11.5], fov: 32, near: 0.1, far: 60 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.9;
        gl.setClearColor(0x000000, 0);
        // Report ready after the first frames have actually rendered (shaders compiled).
        requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
      }}
    >
      <fog attach="fog" args={['#0A0A0B', 9, 22]} />
      <Lights />
      <Rig scroll={scroll} pointer={pointer} active={active} chips={chips} />
      <Grid
        position={[0, -2.35, 0]}
        args={[40, 40]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor="#1d2a30"
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor="#2a6a78"
        fadeDistance={18}
        fadeStrength={2.2}
        infiniteGrid
      />
      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur luminanceThreshold={0.78} luminanceSmoothing={0.2} intensity={0.55} radius={0.6} />
        <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.0006, 0.0004)} radialModulation={false} modulationOffset={0} />
        <Vignette eskil={false} offset={0.25} darkness={0.7} />
      </EffectComposer>
    </Canvas>
    <div className="prism-chips">
      {LABELS.map((_, i) => (
        <Chip key={LABELS[i]} i={i} active={active} setActive={setActive} chipRef={(el) => { chips.current[i] = el; }} />
      ))}
    </div>
    </>
  );
}
