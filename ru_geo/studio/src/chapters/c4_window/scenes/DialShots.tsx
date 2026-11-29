import { useMemo } from "react";
import * as THREE from "three";
import { interpolate, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, MICRO, ease } from "../../../lib/theme";
import { KeyLight, Beads, TableSet } from "../../../lib/b2/Table";
import { DIAL_R, DIAL_TOP, Watch, arc, dialPoint, paintClockFace, paintCycleFace, paintEnamel } from "../../../lib/b2/Watch";
import { SceneWord } from "../../../lib/b2/hud";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type V3 = [number, number, number];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const orbit = (c: V3, r: number, yaw: number, pitch: number): V3 => {
  const y = (yaw * Math.PI) / 180, p = (pitch * Math.PI) / 180; return [c[0] + r * Math.sin(y) * Math.cos(p), c[1] + r * Math.sin(p), c[2] + r * Math.cos(y) * Math.cos(p)];
};

// Cycle model (textbook 28-day picture): ovulation = day 14; window = days 9–14 (six days); runners wait up to 5 days.
export const OVU = 14;
const TEAL = "#2fd3d6", AMBER = "#FFB547", LIME = C.lime;
const CHANCE = [0.10, 0.16, 0.14, 0.27, 0.31, 0.33]; // days −5…0 (Wilcox-type curve; on screen only «≈10 %» and «до 1/3», as narrated)
const COL_H = 3.6; // world height of chance 1.0

export type DialState = {
  morph?: number; hands?: number; s?: number; mark12?: number;
  egg?: number; runners?: number; win?: number; ovuGlow?: number; goshaDay?: number;
  cols?: number; colK?: number[]; ceiling?: number; beams?: number; bead?: number; spin?: number;
};
const Column: React.FC<{ day: number; h: number; k: number; hi?: number }> = ({ day, h, k, hi = 0 }) => {
  const p = dialPoint(day - 0.5, 0.66);
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: 0.2, roughness: 0.04, clearcoat: 1, envMapIntensity: 2.4, depthWrite: false }), []);
  const fill = useMemo(() => new THREE.MeshBasicMaterial({ color: LIME, toneMapped: false, transparent: true, opacity: 0.9 }), []);
  fill.color.set(LIME).multiplyScalar(0.72 + 0.28 * hi);
  const H = Math.max(0.001, h * k);
  const a = ((day - 0.5) / 28) * Math.PI * 2;
  return (
    <group position={[p[0], DIAL_TOP + 0.02, p[2]]} rotation={[0, -a, 0]}>
      <mesh material={glass} position={[0, (COL_H * 0.36) / 2, 0]} renderOrder={8}><boxGeometry args={[0.2, COL_H * 0.36, 0.2]} /></mesh>
      <mesh material={fill} position={[0, H / 2, 0]} castShadow><boxGeometry args={[0.15, H, 0.15]} /></mesh>
    </group>
  );
};
const Ceiling: React.FC<{ k: number }> = ({ k }) => {
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#dff6ff", transparent: true, opacity: 0.22, roughness: 0.05, clearcoat: 1, envMapIntensity: 3, depthWrite: false, side: THREE.DoubleSide }), []);
  const edge = useMemo(() => new THREE.MeshBasicMaterial({ color: LIME, toneMapped: false }), []);
  const y = DIAL_TOP + COL_H / 3 + 0.04 + (1 - k) * 2.5;
  const c = dialPoint(OVU - 3, 0.62);
  if (k <= 0) return null;
  return (
    <group position={[c[0], y, c[2]]} rotation={[0, -((OVU - 3) / 28) * Math.PI * 2, 0]}>
      <mesh material={mat} renderOrder={9}><boxGeometry args={[2.3, 0.03, 1.1]} /></mesh>
      <mesh material={edge} position={[0, 0, 0.55]}><boxGeometry args={[2.3, 0.02, 0.02]} /></mesh>
      <mesh material={edge} position={[0, 0, -0.55]}><boxGeometry args={[2.3, 0.02, 0.02]} /></mesh>
    </group>
  );
};
/** Soft beams of light standing on the six window days (the window «opens»). */
const Beams: React.FC<{ k: number }> = ({ k }) => {
  const mat = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uK: { value: 0 }, uC: { value: new THREE.Color(LIME) } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "uniform float uK; uniform vec3 uC; varying vec2 vUv; void main(){ float a = (1. - vUv.y) * (1. - vUv.y) * uK * 1.1 * (1. - pow(abs(vUv.x - .5) * 2., 2.)); gl_FragColor = vec4(uC * a, a); }" }), []);
  mat.uniforms.uK.value = k;
  if (k <= 0) return null;
  return <>{[9, 10, 11, 12, 13, 14].map((d) => { const p = dialPoint(d - 0.5, 0.66); const a = ((d - 0.5) / 28) * Math.PI * 2;
    return <mesh key={d} material={mat} position={[p[0], DIAL_TOP + 0.9, p[2]]} rotation={[0, -a + Math.PI / 2, 0]} renderOrder={7}><planeGeometry args={[0.24, 1.8]} /></mesh>; })}</>;
};

export const DialScene: React.FC<{ cam: Cam; st: DialState; f: number; children?: React.ReactNode }> = ({ cam, st, f, children }) => {
  const m = st.morph ?? 0;
  const key = [m, st.egg, st.runners, st.win, st.ovuGlow, st.mark12].map((v) => Math.round((v ?? 0) * 40)).join("_");
  const arcs = (g: CanvasRenderingContext2D, S: number, a: number) => {
    const r = st.runners ?? 0, e = st.egg ?? 0, w = st.win ?? 0;
    if (w > 0) arc(g, S, 8, 8 + 6 * Math.min(1, w), 0.27, 0.395, LIME, 0.75 * a);
    if (r > 0) arc(g, S, 13 - 5 * r, 13, 0.30, 0.36, TEAL, a);
    if (e > 0) arc(g, S, 13, 13 + e, 0.30, 0.375, AMBER, a);
    if ((st.ovuGlow ?? 0) > 0) arc(g, S, 13, 14, 0.405, 0.47, AMBER, (st.ovuGlow ?? 0) * a);
  };
  const paint = useMemo(() => (g: CanvasRenderingContext2D, S: number) => {
    paintEnamel(g, S);
    arcs(g, S, 1);
    if (m < 1) paintClockFace(g, S, 1 - m);
    if (m > 0) paintCycleFace(g, S, m);
    if ((st.mark12 ?? 0) > 0) { g.fillStyle = LIME; g.globalAlpha = st.mark12!; g.beginPath(); g.arc(S / 2, S * 0.08, S * 0.022, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
  }, [key]);
  const glow = useMemo(() => (g: CanvasRenderingContext2D, S: number) => {
    arcs(g, S, 0.5);
    if ((st.mark12 ?? 0) > 0) { g.fillStyle = LIME; g.globalAlpha = st.mark12!; g.beginPath(); g.arc(S / 2, S * 0.08, S * 0.022, 0, Math.PI * 2); g.fill(); }
  }, [key]);
  const hands = st.hands ?? 1;
  const beadP = dialPoint(OVU - 0.5, 0.66, 0.15 + 0.3 * (st.bead ?? 0));
  const beadPts = useMemo(() => new Float32Array([0, 0, 0, 1]), []);
  return (
    <TableSet cam={cam} hdri="studio_small_09_1k.hdr" hdriIntensity={1.25} hdriRot={2.2 + f * 0.002} exposure={1.0}>
      <KeyLight pos={[-3, 7, 2]} intensity={2.0} size={4} />
      <group position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <Watch paint={paint} glow={glow} paintKey={key} hands={{ h: 305, m: 60, s: st.s ?? 0 }} handsOpacity={hands} glowGain={0.9} />
      </group>
      {(st.cols ?? 0) > 0 && CHANCE.map((c, i) => <Column key={i} day={9 + i} h={c * COL_H} k={Math.min(1, Math.max(0, (st.cols! * 1.5 - i * 0.1)))} hi={st.colK?.[i] ?? 0} />)}
      <Ceiling k={st.ceiling ?? 0} />
      <Beams k={st.beams ?? 0} />
      {(st.bead ?? 0) > 0 && <group position={beadP} scale={Math.min(1, st.bead! * 3)}><Beads pts={beadPts} r={0.13} emissive={0.9} /></group>}
      {children}
    </TableSet>
  );
};

const P = (cam: Cam, p: V3) => project(p, cam);

// 4.02 «а тот, кто пришёл вовремя.» — the stopwatch again: the second hand decelerates and lands EXACTLY on a lime 12.
export const OnTime: React.FC = () => {
  const f = useCurrentFrame();
  const land = interpolate(f, [0, 32], [0, 1], { ...clamp, easing: ease.out });
  const s = -250 + 250 * land + (f > 32 ? 1.5 * Math.sin((f - 32) * 0.9) * Math.exp(-(f - 32) / 5) : 0);
  const mark = interpolate(f, [30, 38], [0, 1], clamp);
  const cam: Cam = { pos: lerp3([0.35, 2.0, 1.05], [0.25, 1.75, 0.85], f / 56), target: [0, DIAL_TOP, -0.45], fov: 34, roll: 0 };
  return (
    <WorldGrade world="warm" id="c4b" top={<SceneWord text={<span style={{ color: C.lime }}>ВОВРЕМЯ</span>} x={110} y={860} size={150} start={30} />}>
      <DialScene cam={cam} f={f} st={{ s, mark12: mark }} />
    </WorldGrade>
  );
};

// 4.03 «Яйцеклетка способна к оплодотворению от 12 до 24 часов,» — the face turns into a 28-day cycle dial; a thin amber
// sliver on day 14 = how long the egg can wait.
export const DialEgg: React.FC = () => {
  const f = useCurrentFrame();
  const morph = interpolate(f, [4, 34], [0, 1], { ...clamp, easing: ease.inOut });
  const egg = interpolate(f, [70, 96], [0, 1], { ...clamp, easing: ease.inOut });
  const k = interpolate(f, [0, 147], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([0.3, 1.9, 0.9], [1.25, 2.6, 1.5], k), target: lerp3([0, DIAL_TOP, -0.4], [0.15, DIAL_TOP, 0.05], k), fov: 34 };
  const ep = P(cam, dialPoint(13.5, 0.34));
  return (
    <WorldGrade world="warm" id="c4c" top={<>
      <SceneWord text="ЦИКЛ" x={110} y={170} size={90} start={20} out={66} sub="один оборот — один месяц" />
      {egg > 0.05 && <TrackedLabel at={{ x: ep.x, y: ep.y, s: 1 }} box={[60, 60]} name="12–24 ч" sub="яйцеклетка ждёт" side="left" lead={[160, -160]} start={84} size={84} color={AMBER} />}
    </>}>
      <DialScene cam={cam} f={f} st={{ morph, hands: 1 - morph, s: 0, egg }} />
    </WorldGrade>
  );
};

// 4.05 «Отсюда окно фертильности: около шести дней, и последний из них день овуляции, то есть выхода яйцеклетки.»
export const WindowShot: React.FC = () => {
  const f = useCurrentFrame();
  const win = interpolate(f, [16, 46], [0, 1], { ...clamp, easing: ease.inOut });
  const beams = interpolate(f, [30, 60], [0, 1], { ...clamp, easing: ease.out }) * interpolate(f, [150, 190], [1, 0.45], clamp);
  const ovu = interpolate(f, [110, 124], [0, 1], clamp);
  const bead = interpolate(f, [150, 200], [0, 1], { ...clamp, easing: ease.inOut });
  const yaw = interpolate(f, [0, 239], [58, 18], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: orbit([0.2, DIAL_TOP, 0.1], 3.3, yaw, 42), target: [0.25, DIAL_TOP + 0.35, 0.15], fov: 34 };
  const wp = P(cam, dialPoint(10.5, 0.66, 1.75));
  const bp = P(cam, dialPoint(OVU - 0.5, 0.66, 0.15 + 0.3 * bead));
  return (
    <WorldGrade world="warm" id="c4e" top={<>
      <SceneWord text={<>ОКНО</>} x={110} y={200} size={150} start={18} sub="около 6 дней" />
      {f > 112 && <TrackedLabel at={{ x: bp.x, y: bp.y, s: 1 }} box={[60, 60]} name="ОВУЛЯЦИЯ" sub="выход яйцеклетки" side="right" lead={[120, -110]} start={116} size={70} color={AMBER} />}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0 }}><circle cx={wp.x} cy={wp.y} r={4} /></svg>
    </>}>
      <DialScene cam={cam} f={f} st={{ morph: 1, hands: 0, egg: 1, runners: 1, win, beams, ovuGlow: ovu, bead }} />
    </WorldGrade>
  );
};

// 4.06 «Допустим, Гоша добрался за день до овуляции.» — the name plate lands on day 13 of the dial.
export const GoshaDay: React.FC = () => {
  const f = useCurrentFrame();
  const cam: Cam = { pos: orbit([0.35, DIAL_TOP, 0.2], 2.2 - f * 0.002, interpolate(f, [0, 104], [16, 4], clamp), 50), target: [0.45, DIAL_TOP + 0.2, 0.25], fov: 34 };
  const gp = P(cam, dialPoint(12.5, 0.66, 0.05));
  const drop = interpolate(f, [26, 38], [0, 1], { ...clamp, easing: ease.back });
  return (
    <WorldGrade world="warm" id="c4f" top={<>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - drop) * -260}px)`, opacity: Math.min(1, drop * 3) }}>
        <TrackedLabel at={{ x: gp.x, y: gp.y, s: 1 }} box={[70, 70]} name="ГОША" chip="№ 1" sub="за день до овуляции" side="left" lead={[150, -150]} start={26} size={80} />
      </div>
    </>}>
      <DialScene cam={cam} f={f} st={{ morph: 1, hands: 0, egg: 1, runners: 1, win: 1, beams: 0.45, ovuGlow: 1, bead: 1 }} />
    </WorldGrade>
  );
};

// 4.10–4.12 chances as glass columns on the six window days; a glass ceiling at one third.
const chanceCam = (f: number, a: V3, b: V3, n: number, ta: V3, tb: V3): Cam => {
  const k = interpolate(f, [0, n], [0, 1], { ...clamp, easing: ease.inOut }); return { pos: lerp3(a, b, k), target: lerp3(ta, tb, k), fov: 34 };
};
export const ChanceRise: React.FC = () => {
  const f = useCurrentFrame();
  const cols = interpolate(f, [6, 60], [0, 1], { ...clamp, easing: ease.out });
  const c = dialPoint(11.5, 0.66);
  const cam = chanceCam(f, orbit(c, 4.4, 70, 22), orbit(c, 4.0, 52, 18), 87, [c[0], DIAL_TOP + 0.6, c[2]], [c[0], DIAL_TOP + 0.65, c[2]]);
  return (
    <WorldGrade world="warm" id="c4j" top={<SceneWord text="ШАНС" x={110} y={200} size={150} start={8} sub="в каждый день — разный" />}>
      <DialScene cam={cam} f={f} st={{ morph: 1, hands: 0, egg: 1, runners: 0, win: 1, ovuGlow: 1, cols }} />
    </WorldGrade>
  );
};
export const ChanceLabels: React.FC = () => {
  const f = useCurrentFrame();
  const a = dialPoint(8.5, 0.66), b = dialPoint(13.5, 0.66);
  const cam = chanceCam(f, orbit(a, 3.0, 95, 16), orbit(b, 3.2, 40, 20), 188, [a[0], DIAL_TOP + 0.4, a[2]], [b[0], DIAL_TOP + 0.9, b[2]]);
  const p9 = P(cam, dialPoint(8.5, 0.66, CHANCE[0] * COL_H + 0.05));
  const p13 = P(cam, dialPoint(12.5, 0.66, CHANCE[4] * COL_H + 0.05));
  const hi9 = interpolate(f, [60, 70], [0, 1], clamp), hi13 = interpolate(f, [150, 160], [0, 1], clamp);
  return (
    <WorldGrade world="warm" id="c4k" top={<>
      <TrackedLabel at={{ x: p9.x, y: p9.y, s: 1 }} box={[50, 50]} name="≈10%" sub="за 5 дней до овуляции" side="right" lead={[120, -120]} start={62} size={90} />
      {f > 150 && <TrackedLabel at={{ x: p13.x, y: p13.y, s: 1 }} box={[50, 50]} name="до 1/3" sub="в последние дни" side="left" lead={[120, -120]} start={154} size={90} />}
    </>}>
      <DialScene cam={cam} f={f} st={{ morph: 1, hands: 0, egg: 1, win: 1, ovuGlow: 1, cols: 1, colK: [hi9, 0, 0, hi13 * 0.6, hi13, hi13] }} />
    </WorldGrade>
  );
};
export const CeilingShot: React.FC = () => {
  const f = useCurrentFrame();
  const ceil = interpolate(f, [2, 18], [0, 1], { ...clamp, easing: ease.back });
  const c = dialPoint(11.5, 0.66);
  const cam = chanceCam(f, orbit(c, 3.6, 30, 8), orbit(c, 3.3, 24, 6), 69, [c[0], DIAL_TOP + 1.0, c[2]], [c[0], DIAL_TOP + 1.05, c[2]]);
  const cp = P(cam, [c[0] - 1.0, DIAL_TOP + COL_H / 3 + 0.05, c[2]]);
  return (
    <WorldGrade world="warm" id="c4l" top={<>
      <SceneWord text={<>ПОТОЛОК: <span style={{ color: C.lime }}>1/3</span></>} x={110} y={180} size={120} start={14} sub="выше трети шанс не поднимался" />
    </>}>
      <DialScene cam={cam} f={f} st={{ morph: 1, hands: 0, egg: 1, win: 1, ovuGlow: 1, cols: 1, colK: [0, 0, 0, 0.6, 1, 1], ceiling: ceil }} />
    </WorldGrade>
  );
};
