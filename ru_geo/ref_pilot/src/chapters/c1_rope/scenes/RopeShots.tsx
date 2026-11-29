import { interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { useMemo } from "react";
import { SteelRope, SteelRopeLite, RopeEndCaps } from "../../../lib/three/SteelRope";
import { Cam, project } from "../../../lib/three/CameraRig";
import { Callout3D } from "../../../lib/Callout3D";
import { OutlineGlyphs, Pill, LimeNumber } from "../../../lib/Type";
import { SparksOverlay } from "../../../lib/SparksOverlay";
import { useStrandTexture } from "../../../lib/three/RopeHank";
import { C, ease } from "../../../lib/theme";
import { Stage, clamp, lerp, ramp } from "./common";

type V3 = [number, number, number];

/** 1.01 «Возьмём стальной канат.»: a cut length of 6×19 rope turns from 3/4 to end-on, the cut face shows strands and wires. */
export const R01Turn: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 46);
  const orbit = lerp(-0.3, 0.22, ramp(f, 0, 48, (x) => x));
  const cam: Cam = { pos: [Math.sin(orbit) * 15, 0.6, Math.cos(orbit) * 15], target: [0, 0, 0], fov: 32 };
  return (
    <Stage cam={cam} id="r01" seed={101} exposure={0.9}>
      <group rotation={[lerp(0.35, 1.25, t), lerp(-0.7, -0.15, t), lerp(1.05, 0.2, t)]} scale={0.85} position={[0, lerp(0, -0.6, t), 0]}>
        <SteelRope periods={2} lay={6} y0={-6} color="#9aa2aa" roughness={0.34} tubular={90} radial={10} />
        <RopeEndCaps y={6} lay={6} />
        <RopeEndCaps y={-6} lay={6} flip />
      </group>
    </Stage>
  );
};

/** 1.03 «…один-два гигапаскаля.»: the cut face end-on; a huge outline «1–2 ГПа» pops behind it (glyphs in random order). */
export const R03Gpa: React.FC = () => {
  const f = useCurrentFrame();
  const push = ramp(f, 0, 43, (x) => x);
  const cam: Cam = { pos: [0.6, 0.4, 12.5 - push * 0.6], target: [0, 0, 0], fov: 32 };
  return (
    <Stage cam={cam} id="r03" seed={103} exposure={0.9}
      underlay={<OutlineGlyphs text="1–2 ГПа" size={300} x={1230} y={470} start={2} step={2.4} seed="gpa" />}>
      <group rotation={[1.25, -0.15, 0.2 + push * 0.08]} scale={0.6} position={[-3.0, -0.9, 0]}>
        <SteelRope periods={2} lay={6} y0={-6} color="#9aa2aa" roughness={0.34} tubular={90} radial={10} />
        <RopeEndCaps y={6} lay={6} />
      </group>
    </Stage>
  );
};

/** 1.04 «Гигапаскаль это когда квадратный миллиметр…»: a tiny teal square rod slides out of one wire; the camera flies in; callout «1 мм²». */
export const R04Mm2: React.FC = () => {
  const f = useCurrentFrame();
  const out = ramp(f, 4, 16, ease.out);
  const fly = ramp(f, 16, 36, ease.inOut);
  // rope rotated so its +Y axis points at the camera (towards +Z)
  const tip: V3 = [0.42, 0.25, 6.0 + out * 1.2];
  const cam: Cam = { pos: [lerp(0.6, tip[0] + 0.55, fly), lerp(0.4, tip[1] + 0.25, fly), lerp(12, tip[2] + 2.0, fly)], target: [lerp(0, tip[0], fly), lerp(0, tip[1], fly), lerp(0, tip[2] - 0.4, fly)], fov: 32 };
  const smear = interpolate(f, [16, 24, 30, 36], [0, 10, 6, 0], clamp);
  return (
    <Stage cam={cam} id="r04" seed={104} exposure={0.9} smear={smear} smearAxis="x"
      overlay={f > 36 ? <Callout3D cam={cam} at={[tip[0] + 0.06, tip[1] + 0.06, tip[2]]} text="1 мм²" color={C.tealBright} start={38} rise={110} shelf={330} size={96} /> : null}>
      <group rotation={[Math.PI / 2, 0, 0]}>
        <SteelRope periods={1} lay={6} y0={0} color="#9aa2aa" roughness={0.34} tubular={90} radial={10} />
        <RopeEndCaps y={6} lay={6} />
      </group>
      <mesh position={[tip[0], tip[1], 6.0 + out * 0.6]}>
        <boxGeometry args={[0.12, 0.12, Math.max(0.01, out * 1.2)]} />
        <meshStandardMaterial color={C.teal} emissive={C.tealBright} emissiveIntensity={1.1} roughness={0.3} metalness={0.2} />
      </mesh>
    </Stage>
  );
};

/** Cast-iron kettlebell (weight with handle), ~1 unit tall, hook point at the top (y = 1.05). */
export const Kettlebell: React.FC = () => {
  const iron = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#2e3237", roughness: 0.62, metalness: 0.55, clearcoat: 0.15, clearcoatRoughness: 0.7 }), []);
  return (
    <group>
      <mesh material={iron} position={[0, 0.38, 0]} castShadow><sphereGeometry args={[0.42, 48, 32]} /></mesh>
      <mesh material={iron} position={[0, 0.02, 0]}><cylinderGeometry args={[0.26, 0.3, 0.08, 32]} /></mesh>
      <mesh material={iron} position={[0, 0.82, 0]}><torusGeometry args={[0.24, 0.06, 16, 40, Math.PI]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} material={iron} position={[s * 0.24, 0.72, 0]}><cylinderGeometry args={[0.06, 0.07, 0.2, 16]} /></mesh>)}
    </group>
  );
};

/** 1.05 «…держит около ста килограммов.»: under the thin square rod a cast-iron weight drops, bounces, the rod holds. Callout «≈100 кг». */
export const R05Weight: React.FC = () => {
  const f = useCurrentFrame();
  const drop = 10, land = 18;
  const t = Math.max(0, f - drop) / (land - drop);
  // free fall then a damped bounce on the rod
  const y = f < land ? 1.6 * (1 - Math.min(1, t * t)) : -0.12 * Math.exp(-(f - land) / 5) * Math.cos((f - land) * 0.9);
  const sh = f >= land ? Math.max(0, 1 - (f - land) / 8) : 0;
  const cam: Cam = { pos: [0.4 + Math.sin(f * 3.1) * 0.05 * sh, 0.6 + Math.cos(f * 3.7) * 0.05 * sh, 7.5], target: [0, 0.4, 0], fov: 34 };
  const hook = -0.1 + y;
  const rodTop = 4.2, rodLen = rodTop - (hook + 1.05);
  return (
    <Stage cam={cam} id="r05" seed={105} exposure={0.95}
      overlay={<Callout3D cam={cam} at={[0.42, hook + 0.4, 0]} text="≈100 кг" start={land + 4} rise={90} shelf={300} size={96} />}>
      <mesh position={[0, rodTop + 0.2, 0]}><boxGeometry args={[1.6, 0.35, 0.7]} /><meshStandardMaterial color="#59636e" metalness={0.8} roughness={0.35} /></mesh>
      <mesh position={[0, hook + 1.05 + rodLen / 2, 0]}>
        <boxGeometry args={[0.07, rodLen, 0.07]} />
        <meshStandardMaterial color={C.teal} emissive={C.tealBright} emissiveIntensity={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, hook + 1.0, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.1, 0.025, 10, 24]} /><meshStandardMaterial color="#b9c0c8" metalness={0.9} roughness={0.3} /></mesh>
      <group position={[0, hook - 0.02, 0]} rotation={[0, 0.5, 0]}><Kettlebell /></group>
      <mesh position={[0, -1.15, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.9 * (1 - y * 0.2), 32]} /><meshBasicMaterial color="#000" transparent opacity={0.35} /></mesh>
    </Stage>
  );
};

/** Vertical rope helper (light LOD) from y0 to y1, radius r. */
const VRope: React.FC<{ y0: number; y1: number; r?: number; color?: string }> = ({ y0, y1, r = 0.3, color = "#9ea6ae" }) => {
  const lay = 6 * r; const periods = Math.ceil((y1 - y0) / lay);
  return <group scale={r} position={[0, y0, 0]}><SteelRopeLite periods={periods} lay={6} y0={0} color={color} roughness={0.32} /></group>;
};

/** 1.07 «…и нижние метры потянут верхние.»: rope split into 8 marked lengths; from the bottom up lime arrows (pointing down) light up, each longer. */
export const R07Segments: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = ramp(f, 0, 79, ease.inOut);
  const cy = lerp(2.4, 6.6, tilt);
  const cam: Cam = { pos: [2.2, cy, 8.0], target: [0.4, cy, 0], fov: 38 };
  const seg = 1.15, n = 8;
  return (
    <Stage cam={cam} id="r07" seed={107} drift={[0, -tilt * 80]}
      overlay={
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: n + 1 }, (_, i) => { const a = project([-0.45, i * seg, 0], cam), b = project([0.45, i * seg, 0], cam); return <line key={i} x1={a.x - 14} y1={a.y} x2={b.x + 14} y2={b.y} stroke="#fff" strokeWidth={4} opacity={0.9} />; })}
          {Array.from({ length: n }, (_, i) => {
            const t0 = 6 + i * 9; const k = interpolate(f, [t0, t0 + 6], [0, 1], { ...clamp, easing: ease.out });
            if (k <= 0) return null;
            const p = project([0.75, (i + 0.85) * seg, 0], cam);
            const L = (40 + i * 22) * k;
            return (
              <g key={i} style={{ filter: "drop-shadow(0 0 6px rgba(215,224,18,.6))" }}>
                <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + L} stroke={C.lime} strokeWidth={13} strokeLinecap="round" />
                <path d={`M${p.x - 22} ${p.y + L - 10}L${p.x} ${p.y + L + 20}L${p.x + 22} ${p.y + L - 10}`} fill={C.lime} stroke={C.lime} strokeWidth={4} strokeLinejoin="round" />
              </g>
            );
          })}
        </svg>
      }>
      <VRope y0={-2} y1={14} r={0.3} />
    </Stage>
  );
};

/** 1.09 «…собственным весом?»: the rope, a huge outline «?» behind it, slow push. */
export const R09Question: React.FC = () => {
  const f = useCurrentFrame();
  const push = ramp(f, 0, 42, (x) => x);
  const cam: Cam = { pos: [1.4, 2, 9 - push * 0.4], target: [0, 2, 0], fov: 36 };
  return (
    <Stage cam={cam} id="r09" seed={109} underlay={<OutlineGlyphs text="?" size={720} x={1010} y={520} start={1} seed="q109" strokeW={13} />}>
      <group position={[-1.3, 0, 0]}><VRope y0={-12} y1={18} r={0.38} /></group>
    </Stage>
  );
};

/**
 * 1.10–1.11 «Нижняя его часть держит только то, что ниже, а верхняя несёт ещё и всю остальную длину.» One plan:
 * the camera starts at the free bottom end (teal), a white «нагрузка» bar; then rises along the rope, new bars every
 * ~0.6 s grow longer and redder, the rope fills with a teal → crimson gradient; stop at the clamp with the longest bar.
 */
export const R10LoadBars: React.FC = () => {
  const f = useCurrentFrame();
  const top = 30, n = 6;
  const rise = ramp(f, 56, 176, ease.inOut);
  const cy = lerp(1.6, top - 2.2, rise);
  const cam: Cam = { pos: [3.0, cy + 0.3, 11.5], target: [0.9, cy, 0], fov: 38 };
  const fill = Math.max(0.06, lerp(0.06, 1, ramp(f, 40, 186, ease.inOut)));
  const grad = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 4; c.height = 256; const g = c.getContext("2d")!;
    const gr = g.createLinearGradient(0, 256, 0, 0); gr.addColorStop(0, C.teal); gr.addColorStop(0.5, "#8a6a6e"); gr.addColorStop(1, C.crimsonBright);
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  const glowH = top * fill;
  const bars = Array.from({ length: n }, (_, i) => {
    const h = 0.6 + (i / (n - 1)) * (top - 1.6);
    // appear when the rising camera has the bar just above frame centre
    let t0 = 8;
    if (i > 0) { t0 = 56; while (t0 < 200 && lerp(1.6, top - 2.2, ramp(t0, 56, 176, ease.inOut)) < h - 1.2) t0++; }
    return { h, t0, w: 0.14 + 0.86 * (h / top) };
  });
  return (
    <Stage cam={cam} id="r10" seed={110} drift={[0, -rise * 160]} smear={interpolate(f, [56, 90, 150, 176], [0, 5, 5, 0], clamp)}
      overlay={
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <defs>
            {bars.map((b, i) => {
              const col = "#" + new THREE.Color("#ffffff").lerp(new THREE.Color(C.crimsonBright), b.h / top).getHexString();
              return <linearGradient key={i} id={`lb${i}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={col} /><stop offset="0.75" stopColor={col} /><stop offset="1" stopColor={col} stopOpacity={0} /></linearGradient>;
            })}
            <filter id="lbsh" x="-10%" y="-50%" width="120%" height="200%"><feDropShadow dx="0" dy="8" stdDeviation="10" floodOpacity="0.45" /></filter>
          </defs>
          {bars.map((b, i) => {
            const k = interpolate(f, [b.t0, b.t0 + 12], [0, 1], { ...clamp, easing: ease.out });
            if (k <= 0) return null;
            const p = project([0.55, b.h, 0], cam);
            if (p.y < -80 || p.y > 1160) return null;
            const w = Math.max(i === 0 ? 300 : 60, 820 * b.w) * k;
            return (
              <g key={i} style={{ filter: "drop-shadow(0 8px 12px rgba(0,0,0,.45))" }}>
                <rect x={p.x + 30} y={p.y - 26} width={w} height={52} rx={3} fill={`url(#lb${i})`} />
                {i === 0 && <text x={p.x + 58} y={p.y + 12} fontFamily="Montserrat" fontWeight={800} fontSize={34} fill="#16181b" opacity={k}>нагрузка</text>}
              </g>
            );
          })}
        </svg>
      }>
      <VRope y0={0} y1={top} r={0.3} />
      <group scale={0.3}><RopeEndCaps y={0} lay={6} flip /></group>
      {/* colour fill: translucent gradient sleeve rising from the bottom */}
      <mesh position={[0, glowH / 2, 0]}>
        <cylinderGeometry args={[0.34, 0.34, glowH, 24, 1, true]} />
        <meshBasicMaterial map={grad} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, top + 0.5, 0]}><boxGeometry args={[2.4, 1.0, 1.2]} /><meshStandardMaterial color="#59636e" metalness={0.8} roughness={0.35} /></mesh>
    </Stage>
  );
};

/** Top clamp block for the break shots. */
const Clamp: React.FC = () => (
  <group>
    <mesh position={[0, 2.6, 0]}><boxGeometry args={[4.2, 1.4, 2.4]} /><meshStandardMaterial color="#4f5862" metalness={0.85} roughness={0.38} /></mesh>
    <mesh position={[0, 1.75, 0]}><cylinderGeometry args={[1.3, 1.6, 0.5, 40]} /><meshStandardMaterial color="#7e8790" metalness={0.9} roughness={0.3} /></mesh>
    {[-1.6, 1.6].map((x) => <mesh key={x} position={[x, 2.6, 1.22]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.18, 0.18, 0.12, 6]} /><meshStandardMaterial color="#aab2ba" metalness={0.9} roughness={0.3} /></mesh>)}
  </group>
);

const SNAPS = [{ strand: 1, wire: 9, at: 0.2, t0: 6 }, { strand: 1, wire: 10, at: -0.1, t0: 13 }, { strand: 2, wire: 8, at: 0.45, t0: 20 }, { strand: 0, wire: 11, at: 0.1, t0: 27 }, { strand: 2, wire: 12, at: -0.3, t0: 33 }];

/** 1.13 «…там, где висит больше всего.»: macro at the top clamp: wires snap one after another, sparks, red glow, shake. */
export const R13TopSnap: React.FC = () => {
  const f = useCurrentFrame();
  const shake = SNAPS.reduce((a, b) => a + (f >= b.t0 ? Math.max(0, 1 - (f - b.t0) / 6) : 0), 0);
  const heat = ramp(f, 4, 50, (x) => x);
  const cam: Cam = { pos: [1.4 + Math.sin(f * 3.7) * 0.05 * shake, 0.3 + Math.cos(f * 4.1) * 0.05 * shake, 5.2], target: [0, 0.4, 0], fov: 34, roll: 0.05 };
  const broken = SNAPS.filter((b) => f >= b.t0).map((b) => ({ strand: b.strand, wire: b.wire, at: b.at, open: interpolate(f, [b.t0, b.t0 + 5], [0, 1], { ...clamp, easing: ease.back }) }));
  return (
    <Stage cam={cam} id="r13" seed={113} exposure={0.85}
      overlay={<>{SNAPS.map((b, i) => { const a = (b.strand / 6) * Math.PI * 2 + (b.at / 6) * Math.PI * 2; return <SparksOverlay key={i} origin={[Math.cos(a) * 0.95, b.at, Math.sin(a) * 0.95]} dir={[Math.cos(a), 0.2, Math.sin(a)]} t={(f - b.t0) / 30} cam={cam} seed={`t${i}`} />; })}</>}>
      <SteelRope periods={2} lay={6} y0={-10.5} color="#9aa2aa" roughness={0.36} tubular={120} radial={10} broken={broken} emissive="#ff3020" emissiveIntensity={0.1 * heat} />
      <Clamp />
      <pointLight position={[1.2, 0.8, 1.4]} color="#ff4a30" intensity={6 * heat} distance={5} />
    </Stage>
  );
};

/** 1.14 «…всего.»: the rope tears off the clamp and falls away into the dark (camera still); П1 out. */
export const R14Fall: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.max(0, f - 6) / 30;
  const dy = -0.5 * 12 * t * t;
  const cam: Cam = { pos: [1.4, 0.3, 5.2], target: [0, 0.2, 0], fov: 34, roll: 0.05 };
  const v = 12 * t;
  return (
    <Stage cam={cam} id="r14" seed={114} exposure={0.85} smear={Math.min(24, v * 0.9)}>
      <group position={[0, dy, 0]}>
        <SteelRope periods={2} lay={6} y0={-10.5} color="#9aa2aa" roughness={0.36} tubular={120} radial={10}
          broken={SNAPS.map((b) => ({ strand: b.strand, wire: b.wire, at: b.at, open: 1 }))} emissive="#ff3020" emissiveIntensity={0.25 * Math.max(0, 1 - t * 2)} />
        <SteelRopeLite periods={8} lay={6} y0={-58.5} color="#9ea6ae" roughness={0.32} />
      </group>
      <Clamp />
    </Stage>
  );
};

/** 1.40 «Пока это обещание, а не проверенный факт.»: two ropes side by side: steel solid «проверено», carbon ghost «обещание». */
export const R40TwoRopes: React.FC = () => {
  const f = useCurrentFrame();
  const orbit = lerp(-0.13, 0.13, ramp(f, 0, 99, (x) => x));
  const cam: Cam = { pos: [Math.sin(orbit) * 10, 1.0, Math.cos(orbit) * 10], target: [0, 1.0, 0], fov: 34 };
  const tex = useStrandTexture("#3a3f46", "#8a929b", 30);
  const whip = interpolate(f, [91, 99], [0, 1], clamp);
  const pL = project([-1.6, 2.6, 0], cam), pR = project([1.6, 2.6, 0], cam);
  const eL = project([1.6 - 0.55, -4, 0], cam), eR = project([1.6 + 0.55, -4, 0], cam), eL2 = project([1.6 - 0.55, 8, 0], cam), eR2 = project([1.6 + 0.55, 8, 0], cam);
  return (
    <Stage cam={cam} id="r40" seed={140} smear={whip * 40} smearAxis="x"
      overlay={
        <>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: ramp(f, 4, 14) }}>
            {[[eL, eL2], [eR, eR2]].map(([a, b], i) => <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fff" strokeWidth={3} strokeDasharray="14 10" opacity={0.85} />)}
          </svg>
          <Pill text="проверено" x={pL.x - 300} y={pL.y} start={8} size={42} dot={C.teal} />
          <Pill text="обещание" x={pR.x + 90} y={pR.y} start={22} size={42} dot={C.crimson} />
        </>
      }>
      <group position={[-1.6, 0, 0]}><VRope y0={-6} y1={12} r={0.5} /></group>
      <mesh position={[1.6, 3, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 20, 32, 1, true]} />
        <meshStandardMaterial map={tex} transparent opacity={0.62} roughness={0.4} metalness={0.3} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </Stage>
  );
};
