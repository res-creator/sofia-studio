import { useMemo } from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { Stage, io, Check } from "../../../lib/c/Stage";
import { PencilTower, BurjSpiral, DamperSection, CoffeeCup } from "../../../lib/c/Models";
import { TowerModel, GhostTower, satinMaterial } from "../../../lib/three/TowerModel";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { Cam, project } from "../../../lib/three/CameraRig";
import { ChapterCard } from "../../../lib/ChapterCard";
import { WhiteFlash, MotionSmear } from "../../../lib/Transitions";
import { OutlineGlyphs, Pill } from "../../../lib/Type";
import { C, FONT, ease } from "../../../lib/theme";
import { S01RopePullback } from "../../c0_cold_open/scenes/S01RopePullback";
import { S12Scales } from "../../c0_cold_open/scenes/S12Scales";

/** 2D whirl glyph (vortex) that flies in and "hits" a side of the tower. */
const Whirl: React.FC<{ x: number; y: number; r?: number; color: string; spin: number; opacity?: number }> = ({ x, y, r = 70, color, spin, opacity = 1 }) => (
  <svg width={r * 3} height={r * 3} style={{ position: "absolute", left: x - r * 1.5, top: y - r * 1.5, opacity, overflow: "visible" }}>
    <defs><radialGradient id={`wg${color.slice(1)}`}><stop offset="0" stopColor={color} stopOpacity="0.5" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient></defs>
    <circle cx={r * 1.5} cy={r * 1.5} r={r * 1.4} fill={`url(#wg${color.slice(1)})`} />
    <g transform={`translate(${r * 1.5} ${r * 1.5}) rotate(${spin})`} fill="none" stroke={color} strokeWidth={r * 0.09} strokeLinecap="round">
      {[0, 120, 240].map((a) => {
        const pts = Array.from({ length: 20 }, (_, i) => { const q = i / 19, an = ((a + q * 200) * Math.PI) / 180, rr = r * (0.15 + 0.85 * q); return `${(Math.cos(an) * rr).toFixed(1)},${(Math.sin(an) * rr).toFixed(1)}`; });
        return <polyline key={a} points={pts.join(" ")} />;
      })}
    </g>
  </svg>
);

/** 3.00 chapter card «3 ВЕТЕР» with a 3D vortex icon (conical helix tube, satin teal-white). Starts on the П2 flash. */
const VortexIcon: React.FC = () => {
  const geos = useMemo(() => [0, 1, 2].map((k) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) { const t = i / 160; const a = t * Math.PI * 5 + (k * Math.PI * 2) / 3; const r = 0.15 + 0.95 * t; pts.push(new THREE.Vector3(Math.cos(a) * r, -1.05 + t * 2.1, Math.sin(a) * r)); }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 320, 0.055 + k * 0.01, 12, false);
  }), []);
  const mats = useMemo(() => [satinMaterial({ color: "#f2f6f8" }), satinMaterial({ color: "#7fd9d6" }), satinMaterial({ color: "#c9d4dc" })], []);
  return <group>{geos.map((g, k) => <mesh key={k} geometry={g} material={mats[k]} />)}</group>;
};
export const S300Card: React.FC = () => (
  <AbsoluteFill>
    <ChapterCard number="3" word="ВЕТЕР" icon={<VortexIcon />} iconScale={0.6} iconY={-60} iconSpin={1.4} />
    <WhiteFlash at={-1} hold={2} decay={7} />
  </AbsoluteFill>
);

/** 3.04 «Если вихри бьют в такт качанию башни,…» — side view, pencil tower; vortices hit left/right in rhythm
 * (lime «такт» tick each hit), the sway grows with every hit. */
export const S304SwayBeat: React.FC = () => {
  const f = useCurrentFrame();
  const P = 14; const hits = [6, 20, 34, 48, 62, 76];
  const amp = 0.006 + hits.reduce((a, t0) => a + 0.007 * io(f, [t0, t0 + 6], [0, 1], ease.out), 0);
  const sway = amp * Math.sin(((f - 6) / P) * Math.PI);
  const cam: Cam = { pos: [0, 3.6, 10.5], target: [0, 3.3, 0], fov: 34 };
  const top = project([0, 5.0, 0], cam);
  return (
    <Stage cam={cam} seed={34} id="s304" overlay={<>
      {hits.map((t0, k) => {
        const side = k % 2 ? 1 : -1; const p = io(f, [t0 - 10, t0], [0, 1], ease.in); const fade = io(f, [t0, t0 + 10], [1, 0]);
        if (p <= 0 || fade <= 0) return null;
        const x = top.x + side * (520 - 400 * p);
        return <Whirl key={k} x={x} y={top.y + 60} color={side < 0 ? C.crimson : C.teal} spin={f * 14 * -side} opacity={fade} />;
      })}
      {hits.map((t0, k) => {
        const o = io(f, [t0, t0 + 4], [0, 1], ease.back) * io(f, [t0 + 10, t0 + 14], [1, 0]);
        return o > 0 ? <div key={`t${k}`} style={{ position: "absolute", left: top.x + (k % 2 ? 150 : -310), top: top.y - 120, transform: `scale(${o})`, fontFamily: FONT.head, fontWeight: 800, fontSize: 54, color: C.lime, WebkitTextStroke: `3px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: C.textShadow }}>такт</div> : null;
      })}
    </>}>
      <PencilTower h={6} w={1.25} sway={sway} />
      <GroundShadow size={[3.5, 2.5]} opacity={0.7} />
    </Stage>
  );
};

/** 3.13 «…и не может собрать вихри в один ритм.» — Г20 split: left a plain tower rocking in step with regular vortices,
 * right the Y tower standing still while small vortices arrive out of step. */
export const S313Split: React.FC = () => {
  const f = useCurrentFrame();
  const swayL = 0.03 * Math.sin((f / 12) * Math.PI) * io(f, [0, 20], [0.4, 1]);
  const cam: Cam = { pos: [0, 4.0, 19], target: [0, 4.0, 0], fov: 34 };
  const lt = project([-4.2, 5.4, 0], cam), rt = project([4.2, 5.4, 0], cam);
  const irr = [3, 11, 16, 27, 31, 40, 47, 55];
  return (
    <Stage cam={cam} seed={313} id="s313" overlay={<>
      <div style={{ position: "absolute", left: 958, top: 90, width: 4, height: 900, background: "rgba(255,255,255,.45)" }} />
      {[0, 1, 2, 3, 4].map((k) => { const t0 = k * 12; const side = k % 2 ? 1 : -1; const p = io(f, [t0, t0 + 12], [0, 1]); return p > 0 && p < 1 ? <Whirl key={k} x={lt.x + side * (330 - 260 * p)} y={lt.y + 80} color={side < 0 ? C.crimson : C.teal} spin={f * 12} opacity={1 - Math.abs(p - 0.6)} /> : null; })}
      {irr.map((t0, k) => { const p = io(f, [t0, t0 + 14], [0, 1]); const side = [1, -1, -1, 1, -1, 1, 1, -1][k]; const hy = [40, -160, 220, -60, 120, -240, 0, 180][k]; return p > 0 && p < 1 ? <Whirl key={`r${k}`} x={rt.x + side * (300 - 200 * p)} y={rt.y + hy + 120} r={34} color={[C.crimson, C.teal, C.lime, "#C23CC8"][k % 4]} spin={f * 18} opacity={0.9 * (1 - p)} /> : null; })}
      <Pill text="в такт" x={480} y={960} start={6} size={42} anchor="center" dot={C.crimson} />
      <Pill text="вразнобой" x={1440} y={960} start={14} size={42} anchor="center" dot={C.teal} />
    </>}>
      <PencilTower h={6.4} w={0.8} sway={swayL} position={[-4.2, 0, 0]} />
      <TowerModel position={[4.2, 0, 0]} rotationY={0.5 + f * 0.004} scale={0.95} />
      <GroundShadow position={[-4.2, 0.01, 0]} size={[3.5, 2.5]} opacity={0.7} />
      <GroundShadow position={[4.2, 0.01, 0]} size={[3.5, 2.5]} opacity={0.7} />
    </Stage>
  );
};

/** 3.09 «…сделали похожей на букву игрек…» — Burj from straight above; a glowing outline «Y» lands exactly on the three wings. */
export const S309YPlan: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const cam: Cam = { pos: [0, io(f, [0, D], [17, 15.8]), 0.25], target: [0, 0, 0], fov: 13 };
  const rot = Math.PI + io(f, [0, D], [-0.35, 0], ease.out);
  // wing tips at the base (shape angles 90/210/330 deg -> world after rotateX(-90) and rotationY)
  const c = project([0, 0.5, 0], cam);
  const tips = [90, 210, 330].map((deg) => {
    const a = (deg * Math.PI) / 180, x = Math.cos(a) * 1.05, z = -Math.sin(a) * 1.05;
    return project([x * Math.cos(rot) + z * Math.sin(rot), 0.5, -x * Math.sin(rot) + z * Math.cos(rot)], cam);
  });
  const k = io(f, [12, 22], [0, 1], ease.out);
  const d = tips.map((t) => `M${c.x} ${c.y}L${c.x + (t.x - c.x) * 1.18 * k} ${c.y + (t.y - c.y) * 1.18 * k}`).join("");
  return (
    <Stage cam={cam} seed={309} id="s309" overlay={k > 0 ? (
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <mask id="ym" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
            <rect width="1920" height="1080" fill="#000" />
            <path d={d} fill="none" stroke="#fff" strokeWidth={150} strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} fill="none" stroke="#000" strokeWidth={134} strokeLinecap="round" strokeLinejoin="round" />
          </mask>
        </defs>
        <rect width="1920" height="1080" fill="#fff" mask="url(#ym)" style={{ filter: "drop-shadow(0 0 12px rgba(255,255,255,.8)) drop-shadow(0 0 30px rgba(255,255,255,.35))" }} />
      </svg>
    ) : null}>
      <TowerModel rotationY={rot} />
    </Stage>
  );
};

/** 3.10 «…и ступенчатой, с уступами по спирали.» — model turns 60°, setbacks light up lime from bottom to top. */
export const S310Setbacks: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const a = io(f, [0, D], [-0.5, 0.55]);
  const cam: Cam = { pos: [Math.sin(a) * 8.5, 1.6, Math.cos(a) * 8.5], target: [0, 3.9, 0], fov: 50 };
  return (
    <Stage cam={cam} seed={310} id="s310">
      <BurjSpiral lit={io(f, [2, D - 4], [0, 33], ease.inOut)} trail={4} rotationY={0.3} />
      <GroundShadow size={[4, 3]} opacity={0.7} />
    </Stage>
  );
};

/** Smoke streamlines (2D) for the tunnel model, bending round the tower silhouette at screen x. */
const Smoke: React.FC<{ cx: number; top: number; bottom: number; f: number; wild?: number }> = ({ cx, top, bottom, f, wild = 0 }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <defs><filter id="smk"><feGaussianBlur stdDeviation="2.2" /></filter></defs>
    <g filter="url(#smk)" fill="none" strokeLinecap="round">
      {Array.from({ length: 13 }, (_, i) => {
        const y = top + ((bottom - top) * (i + 0.5)) / 13;
        const pts: string[] = [];
        for (let x = 0; x <= 1920; x += 24) {
          const d = (x - cx) / 120; const bump = Math.exp(-d * d) * 70 * (i % 2 ? 1 : -1);
          const wake = x > cx ? Math.sin((x - cx) / 60 - f * 0.5 + i) * Math.min(1, (x - cx) / 300) * (22 + wild * 50) : 0;
          pts.push(`${x},${(y + bump * (1 - Math.abs(i - 6) / 7) + wake).toFixed(1)}`);
        }
        const dash = 1920 * 1.2; const k = Math.min(1, f / 18);
        return <polyline key={i} points={pts.join(" ")} stroke="rgba(235,245,255,.75)" strokeWidth={3.2} strokeDasharray={dash} strokeDashoffset={dash * (1 - k)} />;
      })}
    </g>
  </svg>
);

/** Tunnel interior: dark floor + walls with light strips, turntable. */
const Tunnel: React.FC<{ turn: number }> = ({ turn }) => {
  const wall = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1a2a38", roughness: 0.8, metalness: 0.1, side: THREE.BackSide }), []);
  const strip = useMemo(() => new THREE.MeshBasicMaterial({ color: "#bfe3ff" }), []);
  const disc = useMemo(() => satinMaterial({ color: "#8e9aa6" }), []);
  return (
    <group>
      <mesh material={wall} position={[0, 3, 0]}><boxGeometry args={[30, 7, 9]} /></mesh>
      {[-3.2, 3.2].map((z) => <mesh key={z} material={strip} position={[0, 6.3, z]}><boxGeometry args={[30, 0.05, 0.12]} /></mesh>)}
      <mesh material={disc} position={[0, 0.04, 0]} rotation={[0, turn, 0]}><cylinderGeometry args={[1.6, 1.6, 0.08, 64]} /></mesh>
    </group>
  );
};

/** 3.14–3.15 «Форму проверяли в аэродинамической трубе,…» — our model on a turntable in the tunnel, smoke lines. */
export const S315Tunnel: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const a = io(f, [0, D], [0.35, -0.15]);
  const cam: Cam = { pos: [Math.sin(a) * 9.5, 2.6, Math.cos(a) * 9.5], target: [0, 2.3, 0], fov: 38 };
  const c = project([0, 2.2, 0], cam);
  return (
    <Stage cam={cam} bg="none" id="s315" exposure={1.0} overlay={<><Smoke cx={c.x} top={160} bottom={900} f={f} /><Pill text="модель в трубе" x={120} y={130} start={10} size={40} /></>}>
      <Tunnel turn={f * 0.01} />
      <TowerModel scale={0.55} rotationY={0.4 + f * 0.01} />
    </Stage>
  );
};

/** 3.16 «…и первый вариант качался слишком сильно.» — same model sways hard, camera shakes, crimson pill. */
export const S316TunnelShake: React.FC = () => {
  const f = useCurrentFrame();
  const sway = 0.09 * Math.sin(f / 4.5) * io(f, [0, 10], [0.3, 1]);
  const cam: Cam = { pos: [2.2, 2.6, 8.8], target: [0, 2.4, 0], fov: 38 };
  const c = project([0, 2.2, 0], cam);
  return (
    <Stage cam={cam} bg="none" id="s316" shake={7} exposure={1.0} overlay={<><Smoke cx={c.x} top={160} bottom={900} f={f + 20} wild={1} /><Pill text="первый вариант" x={120} y={130} start={4} size={44} dot={C.crimson} /></>}>
      <Tunnel turn={0.2} />
      <group position={[0, 0, 0]} rotation={[0, 0, sway]}><TowerModel scale={0.55} rotationY={0.6} /></group>
    </Stage>
  );
};

const dampCam = (f: number, D: number): Cam => ({ pos: [io(f, [0, D], [1.4, 0.6]), 3.4, 12.5], target: [0.2, 2.7, 0], fov: 38 });

/** Arrow overlay (2D) at a projected point, pointing left (-1) or right (+1). */
const Arrow: React.FC<{ x: number; y: number; dir: 1 | -1; color: string; o: number; len?: number }> = ({ x, y, dir, color, o, len = 220 }) => o > 0 ? (
  <svg width={len + 40} height={110} style={{ position: "absolute", left: dir > 0 ? x : x - len - 40, top: y - 55, opacity: Math.min(1, o), overflow: "visible" }}>
    <g transform={dir > 0 ? "" : `translate(${len + 40} 0) scale(-1 1)`}>
      <path d={`M0 40H${len - 50}V12L${len + 20} 55L${len - 50} 98V70H0Z`} fill={color} stroke="#fff" strokeWidth={5} strokeLinejoin="round" transform={`scale(${o} 1)`} style={{ filter: "drop-shadow(0 6px 12px rgba(0,0,0,.5))" }} />
    </g>
  </svg>
) : null;

/** 3.21 «Когда ветер качает башню, шар идёт навстречу и гасит,…» — cut-away top: tower leans right (crimson arrow),
 * the ball swings left (teal arrow), back and forth. */
export const S321DamperCut: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const ph = Math.sin(((f - 6) / 30) * Math.PI) * io(f, [0, 8], [0, 1]);
  const cam = dampCam(f, D);
  const top = project([2.4, 5.0, 0], cam), ball = project([-1.4, 2.3, 0], cam);
  const oR = io(f, [6, 14], [0, 1], ease.back), oL = io(f, [22, 30], [0, 1], ease.back);
  return (
    <Stage cam={cam} seed={321} id="s321" clipping overlay={<>
      <Arrow x={top.x + 40} y={top.y} dir={1} color={C.crimson} o={oR * (0.6 + 0.4 * Math.max(0, ph))} />
      <Arrow x={ball.x - 40} y={ball.y} dir={-1} color={C.teal} o={oL * (0.6 + 0.4 * Math.max(0, ph))} />
      <Pill text="ветер" x={top.x + 60} y={top.y - 110} start={8} size={40} dot={C.crimson} />
      <Pill text="шар 660 т" x={ball.x - 420} y={ball.y + 110} start={24} size={40} dot={C.teal} />
    </>}>
      <DamperSection tilt={0.035 * ph} ball={-0.22 * ph} />
    </Stage>
  );
};

/** 3.29 «…и вот от неё шар и спасает.» — ball swings, the tower stands still, a cup on the floor keeps its coffee level; teal check. */
export const S329DamperCalm: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const a = io(f, [0, D], [-0.25, 0.25]);
  const cam: Cam = { pos: [Math.sin(a) * 12.5, 3.6, Math.cos(a) * 12.5], target: [0, 2.6, 0], fov: 38 };
  const cup = project([1.7, 0.6, -0.4], cam);
  return (
    <Stage cam={cam} seed={329} id="s329" clipping overlay={<Check x={cup.x + 150} y={cup.y - 130} start={26} size={130} />}>
      <DamperSection tilt={0} ball={0.2 * Math.sin(f / 13)} ballGlow={0.3} />
      <CoffeeCup position={[1.7, 0.09, -0.4]} scale={0.7} />
    </Stage>
  );
};

/** 3.32 «Деталь конструкции, которая обычно спрятана за стеной,…» — a blank wall slides away, the ball is behind it. */
export const S332Wall: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const open = io(f, [16, 46], [0, 1.05], ease.inOut);
  const cam: Cam = { pos: [0.8, 3.4, io(f, [0, D], [14.5, 12.0])], target: [0, 2.8, 0], fov: 38 };
  return (
    <Stage cam={cam} seed={332} id="s332" clipping>
      <DamperSection ball={0.12 * Math.sin(f / 13)} wall={open} ballGlow={io(f, [30, 50], [0, 0.4])} />
    </Stage>
  );
};

/** 3.36 «Есть.» — the rope macro from the cold open, hard stop (freeze + jolt + smear). */
export const S336RopeStop: React.FC = () => {
  const f = useCurrentFrame();
  const jolt = f >= 9 ? Math.max(0, 1 - (f - 9) / 6) : 0;
  return (
    <AbsoluteFill style={{ transform: `scale(${1 + 0.04 * jolt}) translateY(${jolt * 18}px)` }}>
      <MotionSmear amount={jolt * 14} id="sm336">
        {f < 9 ? <Sequence from={-4}><S01RopePullback /></Sequence> : <Freeze frame={13}><S01RopePullback /></Freeze>}
      </MotionSmear>
    </AbsoluteFill>
  );
};

/** 3.37 «Но мы упёрлись в него раньше, чем думали.» — the scales from 0.12: the rope coil outweighs the cabin. */
export const S337Scales: React.FC = () => <S12Scales />;

/** 3.39 «…посмотрим, как высоко люди уже забрались и куда целятся дальше.» — Г4 ruler: dark silhouettes by height
 * pop up one by one, camera tilts up to dashed ghosts above them. */
export const S339Ruler: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const ty = io(f, [0, D], [4.2, 8.6]);
  const cam: Cam = { pos: [2.0, 3.0 + (ty - 4.2) * 0.5, 23], target: [2.0, ty, 0], fov: 42 };
  const pop = (t0: number) => io(f, [t0, t0 + 10], [0, 1], ease.back);
  const g1 = io(f, [52, 80], [0, 1]), g2 = io(f, [70, 100], [0, 1]);
  const lab = (p: [number, number, number]) => project(p, cam);
  const tp = lab([-4.6, 5.6, 0]), bk = lab([-1.2, 8.8, 0]), jd = lab([2.2, 10.6, 0]);
  const dark = "#2c3946";
  return (
    <Stage cam={cam} seed={339} id="s339" overlay={<>
      {f > 12 && <Pill text="Тайбэй 101" x={tp.x - 130} y={tp.y} start={12} size={36} />}
      {f > 24 && <Pill text="Бурдж-Халифа" x={bk.x - 160} y={bk.y} start={24} size={36} />}
      {f > 38 && <Pill text="Джидда" x={jd.x - 80} y={jd.y} start={38} size={36} />}
    </>}>
      <group scale={[1, pop(4), 1]} position={[-4.6, 0, 0]}><TowerModel variant="taipei" color={dark} glass="#3a4b5c" rotationY={0.6} /></group>
      <group scale={[1, pop(16), 1]} position={[-1.2, 0, 0]}><TowerModel color={dark} glass="#3a4b5c" rotationY={0.5} /></group>
      <group scale={[1, pop(30), 1]} position={[2.2, 0, 0]}><TowerModel variant="jeddah" color={dark} glass="#3a4b5c" rotationY={0.3} /></group>
      <GhostTower variant="jeddah" position={[5.6, 0, 0]} reveal={g1} height={16.1} rotationY={0.3} />
      <GhostTower position={[9.0, 0, 0]} reveal={g2} height={20} rotationY={0.5} opacity={0.7} />
      {[-4.6, -1.2, 2.2].map((x) => <GroundShadow key={x} position={[x, 0.01, 0]} size={[3.5, 2.5]} opacity={0.7} />)}
    </Stage>
  );
};
