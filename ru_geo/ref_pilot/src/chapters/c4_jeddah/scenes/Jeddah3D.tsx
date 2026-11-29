import { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { Stage, io, Check } from "../../../lib/c/Stage";
import { Ground, Piles } from "../../../lib/c/Underground";
import { TowerModel, GhostTower, satinMaterial } from "../../../lib/three/TowerModel";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { Cam, project } from "../../../lib/three/CameraRig";
import { ChapterCardC as ChapterCard } from "../../../lib/c/ChapterCardC";
import { Bracket3D, EdgeDash3D } from "../../../lib/Callout3D";
import { CounterPlate } from "../../../lib/CounterPlate";
import { WhiteFlash, MotionSmear } from "../../../lib/Transitions";
import { OutlineGlyphs, Pill, LimeNumber } from "../../../lib/Type";
import { C, FONT, ease } from "../../../lib/theme";

// Jeddah Tower model is 10 units (≈1000 m, "не ниже километра"); body 0.93 of it. Floors are mapped linearly on the body:
// 1 floor ≈ body / 167 (the public plans give ~167 floors); 63rd floor ≈ 0.35, 100th ≈ 0.56 of the body.
const JH = 10, JBODY = 9.3, floorY = (n: number) => (JBODY * n) / 167;

/** 4.00 chapter card «4 ДЖИДДА: КИЛОМЕТР», icon = small Jeddah Tower model. */
export const S400Card: React.FC = () => (
  <AbsoluteFill>
    <ChapterCard number="4" word="ДЖИДДА: КИЛОМЕТР" wordSize={92} icon={<group position={[0, -1.15, 0]} scale={0.23}><TowerModel variant="jeddah" /></group>} iconScale={1.35} iconY={-40} iconSpin={1.2} />
    <WhiteFlash at={-1} hold={2} decay={7} />
  </AbsoluteFill>
);

/** 4.04–4.05 «…восемьсот двадцать восемь метров, заметно выше прежнего рекордсмена из Тайбэя.» — Г4: Burj model, bracket
 * typed «828 м»; then Taipei 101 slides in lying down and swings upright beside it (ref ship-next-to-tower move);
 * the height difference is highlighted lime (no number: Taipei's height is not in the narration). */
export const S404BurjVsTaipei: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const pull = io(f, [0, D], [0, 1]);
  const cam: Cam = { pos: [-1.0, 4.4, 15.5 + pull * 3.2], target: [-1.0, 4.3, 0], fov: 36 };
  const slide = io(f, [62, 76], [0, 1], ease.out), up = io(f, [74, 98], [0, 1], ease.back);
  const tx = -11 + 7.5 * slide;
  const diff = io(f, [100, 112], [0, 1], ease.out);
  const A = project([1.6, 5.08, 0], cam), B = project([1.6, 8.28, 0], cam);
  const tp = project([-3.5, 5.6, 0], cam);
  return (
    <Stage cam={cam} seed={404} id="s404" overlay={<>
      <Bracket3D cam={cam} a={[1.6, 0, 0]} b={[1.6, 8.28, 0]} start={6} text="828 м" textStart={14} side={-1} labelAt={0.62} />
      {diff > 0 && (
        <div style={{ position: "absolute", left: A.x - 470, top: B.y, width: 440, height: A.y - B.y, background: `linear-gradient(90deg, rgba(215,224,18,0), rgba(215,224,18,${0.32 * diff}))`, borderTop: `4px dashed ${C.lime}`, borderBottom: `4px dashed ${C.lime}`, opacity: diff }} />
      )}
      {up > 0.9 && <Pill text="Тайбэй 101" x={tp.x - 140} y={tp.y - 40} start={92} size={40} />}
    </>}>
      <TowerModel position={[0, 0, 0]} rotationY={0.5 + f * 0.003} />
      <group position={[tx, 0, 0.6]} rotation={[0, 0, (1 - up) * (Math.PI / 2)]}>
        <group position={[0, 0, 0]}><TowerModel variant="taipei" rotationY={0.6} /></group>
      </group>
      <GroundShadow size={[4, 3]} opacity={0.7} />
      {slide > 0 && <GroundShadow position={[tx, 0.01, 0.6]} size={[3.5, 2.5]} opacity={0.7 * up} />}
    </Stage>
  );
};

/** 4.07 «…хотя желающие побить его есть.» — Г16 podium on graphite: Burj on the gold «1», dark silhouettes drop on 2 and 3 with «?». */
export const S407Podium: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const cam: Cam = { pos: [0, 3.6, io(f, [0, D], [15, 14.2])], target: [0, 3.0, 0], fov: 36 };
  const goldM = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#c9a443", metalness: 0.7, roughness: 0.4, clearcoat: 0.3 }), []);
  const silvM = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#aeb6be", metalness: 0.7, roughness: 0.42, clearcoat: 0.3 }), []);
  const rise = (t0: number) => io(f, [t0, t0 + 12], [-1, 0], ease.out);
  const drop = (t0: number) => io(f, [t0, t0 + 10], [6, 0], ease.back);
  const q1 = project([-3.4, 6.8, 0], cam), q2 = project([3.4, 6.2, 0], cam);
  return (
    <Stage cam={cam} bg="graphite" id="s407" overlay={<>
      {f > 22 && <OutlineGlyphs text="?" size={260} start={22} x={q1.x} y={q1.y} seed="q1" />}
      {f > 30 && <OutlineGlyphs text="?" size={240} start={30} x={q2.x} y={q2.y} seed="q2" />}
      <LimeNumber text="1" size={110} start={8} x={project([0, 0.6, 1.3], cam).x} y={project([0, 0.6, 1.3], cam).y + 50} anchor="center" color="#fff" />
    </>}>
      <mesh material={goldM} position={[0, 0.6 + rise(0), 0]}><boxGeometry args={[2.4, 1.2, 2.4]} /></mesh>
      <mesh material={silvM} position={[-3.4, 0.4 + rise(4), 0]}><boxGeometry args={[2.4, 0.8, 2.4]} /></mesh>
      <mesh material={silvM} position={[3.4, 0.3 + rise(8), 0]}><boxGeometry args={[2.4, 0.6, 2.4]} /></mesh>
      <group position={[0, 1.2 + rise(0), 0]} scale={0.62}><TowerModel rotationY={0.5 + f * 0.01} /></group>
      <group position={[-3.4, 0.8 + drop(14), 0]} scale={0.62}><TowerModel variant="jeddah" color="#1d2630" glass="#2a3540" rotationY={0.3} /></group>
      <group position={[3.4, 0.6 + drop(22), 0]} scale={0.62}><TowerModel color="#1d2630" glass="#2a3540" rotationY={1.2} height={9.0} /></group>
    </Stage>
  );
};

/** 4.09 «…не ниже километра, а точную высоту владельцы не называют.» — Jeddah model, bracket «не ниже 1 км»,
 * the top part dashed (ghost), outline «?» above it; camera tilts up. */
export const S409Jeddah1km: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const ty = io(f, [0, D], [3.2, 6.6]);
  const cam: Cam = { pos: [0.6, ty, 19], target: [0.6, ty + 0.5, 0], fov: 40 };
  const q = project([0, 12.2, 0], cam);
  return (
    <Stage cam={cam} seed={409} id="s409" overlay={<>
      <Bracket3D cam={cam} a={[2.0, 0, 0]} b={[2.0, 10, 0]} start={4} text="не ниже 1 км" textStart={12} side={-1} labelAt={0.55} size={78} />
      {f > 40 && <OutlineGlyphs text="?" size={260} start={40} x={q.x} y={q.y} seed="jq" />}
    </>}>
      <TowerModel variant="jeddah" reveal={0.86} rotationY={0.3 + f * 0.004} />
      <GhostTower variant="jeddah" reveal={io(f, [20, 44], [0.85, 1])} rotationY={0.3 + f * 0.004} />
      <GroundShadow size={[4, 3]} opacity={0.7} />
    </Stage>
  );
};

/** Construction state of Jeddah: model up to `top` (units), grey tower cranes on the top. */
const Build: React.FC<{ top: number; rot?: number; jerk?: number }> = ({ top, rot = 0.3, jerk = 0 }) => {
  const craneM = useMemo(() => satinMaterial({ color: "#8d969f" }), []);
  return (
    <group rotation={[0, rot, 0]}>
      <TowerModel variant="jeddah" reveal={top / JH} />
      {[[-0.25, 0.1], [0.3, -0.2]].map(([x, z], i) => (
        <group key={i} position={[x, top, z]} rotation={[0, i * 1.7 + jerk, 0]}>
          <mesh material={craneM} position={[0, 0.35, 0]}><boxGeometry args={[0.05, 0.7, 0.05]} /></mesh>
          <mesh material={craneM} position={[0.3, 0.7, 0]}><boxGeometry args={[0.9, 0.04, 0.04]} /></mesh>
        </group>
      ))}
    </group>
  );
};

/** 4.12 «…встали на шестьдесят третьем этаже,…» — growth stops with a jerk at the 63rd floor; lime line + pill. */
export const S412Stop63: React.FC = () => {
  const f = useCurrentFrame();
  const g = io(f, [0, 18], [floorY(40), floorY(63)], ease.out);
  const stop = f > 18 ? Math.exp(-(f - 18) / 4) * Math.sin((f - 18) * 1.6) * 0.15 : 0;
  const cam: Cam = { pos: [0, 3.6, 11 + stop], target: [0, 3.3, 0], fov: 38 };
  const L = project([-1.6, floorY(63), 0], cam), R = project([1.6, floorY(63), 0], cam);
  const o = io(f, [18, 26], [0, 1], ease.out);
  return (
    <Stage cam={cam} seed={412} id="s412" overlay={<>
      {o > 0 && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><line x1={L.x - 200} y1={L.y} x2={L.x + (R.x - L.x + 400) * o - 200} y2={R.y} stroke={C.lime} strokeWidth={5} strokeDasharray="20 12" /></svg>}
      <Pill text="63-й этаж" x={R.x + 230} y={R.y} start={22} size={46} />
    </>}>
      <Build top={g} />
      <GroundShadow size={[4, 3]} opacity={0.7} />
    </Stage>
  );
};

/** 4.16 «…и по последним сообщениям башня уже выше сотого этажа.» — growth resumes, floor counter rolls past 100,
 * the lime «100-й этаж» line is crossed; pill «по последним сообщениям». Camera rises with the top. */
export const S416Grow100: React.FC = () => {
  const f = useCurrentFrame();
  const fl = io(f, [6, 74], [63, 104], ease.inOut);
  const top = floorY(fl);
  const cam: Cam = { pos: [0, top - 0.4, 11.5], target: [0, top - 0.6, 0], fov: 38 };
  const L = project([-1.6, floorY(100), 0], cam), R = project([1.6, floorY(100), 0], cam);
  return (
    <Stage cam={cam} seed={416} id="s416" overlay={<>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><line x1={L.x - 260} y1={L.y} x2={R.x + 260} y2={R.y} stroke={C.lime} strokeWidth={5} strokeDasharray="20 12" opacity={fl > 99.5 ? 1 : 0.6} /></svg>
      <div style={{ position: "absolute", left: R.x + 280, top: R.y - 26, fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: C.lime, WebkitTextStroke: `3px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: C.textShadow }}>100-й этаж</div>
      <CounterPlate x={330} y={300} value={fl} digits={3} suffix=" эт." start={0} size={96} />
      <Pill text="по последним сообщениям" x={960} y={980} start={10} size={40} anchor="center" dot={C.crimson} />
    </>}>
      <Build top={top} jerk={f * 0.03} />
    </Stage>
  );
};

/** Jeddah in section with the observation-deck lift. Deck at ~640 m (the narration: «шестьсот с лишним метров»). */
const DECK = 6.4;
const LiftSection: React.FC<{ cab: number; trail: number; rot?: number }> = ({ cab, trail, rot = 0.3 }) => {
  const cabM = useMemo(() => { const m = satinMaterial({ color: "#f0e04a" }); m.emissive = new THREE.Color(C.lime); m.emissiveIntensity = 0.5; return m; }, []);
  const trailM = useMemo(() => new THREE.MeshBasicMaterial({ color: C.lime, transparent: true, opacity: 0.45, depthWrite: false }), []);
  const shaftM = useMemo(() => new THREE.MeshBasicMaterial({ color: "#9cc8ff", transparent: true, opacity: 0.12, depthWrite: false }), []);
  const deckM = useMemo(() => new THREE.MeshBasicMaterial({ color: C.teal, transparent: true, opacity: 0.6 }), []);
  return (
    <group>
      <group rotation={[0, rot, 0]}><TowerModel variant="jeddah" opacity={0.28} /></group>
      <mesh material={shaftM} position={[0, DECK / 2, 0]}><boxGeometry args={[0.16, DECK, 0.16]} /></mesh>
      <mesh material={deckM} position={[0, DECK, 0]}><cylinderGeometry args={[0.55, 0.55, 0.03, 40]} /></mesh>
      {trail > 0.01 && <mesh material={trailM} position={[0, cab - trail / 2, 0]}><boxGeometry args={[0.1, trail, 0.1]} /></mesh>}
      <mesh material={cabM} position={[0, cab + 0.07, 0]}><boxGeometry args={[0.16, 0.16, 0.16]} /></mesh>
    </group>
  );
};

/** 4.21 «…рассчитаны на скорость до десяти метров в секунду.» — the yellow cab shoots up to the deck with a streak;
 * contour «10 м/с». Camera follows it (motion smear while fast). */
export const S421Cab10: React.FC = () => {
  const f = useCurrentFrame();
  const p = io(f, [6, 56], [0, 1], ease.inOut);
  const cab = 0.1 + (DECK - 0.1) * p;
  const v = Math.abs(io(f + 1, [6, 56], [0, 1], ease.inOut) - p) * 60;
  const cam: Cam = { pos: [1.2, cab * 0.85 + 0.9, 7.5], target: [0, cab * 0.85 + 0.8, 0], fov: 40 };
  return (
    <MotionSmear amount={Math.min(6, v * 3)} id="sm421">
      <Stage cam={cam} seed={421} id="s421" overlay={f > 30 ? <OutlineGlyphs text="10 м/с" size={230} start={26} step={1.8} x={1300} y={470} seed="v10" /> : null}>
        <LiftSection cab={cab} trail={Math.min(cab - 0.1, 1.6 * Math.min(1, v * 3))} />
      </Stage>
    </MotionSmear>
  );
};

/** 4.22 «Путь в шестьсот с лишним метров…» — pull back, bracket from the ground to the deck «600+ м». */
export const S422Path600: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const z = io(f, [0, D], [9, 15]);
  const cam: Cam = { pos: [1.0, 4.0, z], target: [0.4, 3.6, 0], fov: 40 };
  return (
    <Stage cam={cam} seed={422} id="s422" overlay={<Bracket3D cam={cam} a={[1.4, 0, 0]} b={[1.4, DECK, 0]} start={4} text="600+ м" textStart={12} side={-1} />}>
      <LiftSection cab={DECK} trail={0} />
      <GroundShadow size={[4, 3]} opacity={0.6} />
    </Stage>
  );
};

/** Underground scene shared by 4.28 / 4.30 / 4.31. */
const JED_PILE = (i: number) => (i === 6 ? 1.1 : 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7)));
const BURJ_PILE = () => 0.43;

/** 4.28 «…самые длинные примерно сто десять метров.» — camera sinks below ground: Jeddah's piles grow down,
 * plate «≈270 свай», the longest gets «≈110 м» (lime); beside it the pale Burj pile «≈43 м» (teal). */
export const S428Piles: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const sink = io(f, [0, 40], [0, 1]);
  const cam: Cam = { pos: [0.5, 1.4 - sink * 1.6, 4.6], target: [0.3, 0.6 - sink * 1.2, 0], fov: 40 };
  const rev = io(f, [6, 40], [0, 1], ease.out);
  return (
    <Stage cam={cam} seed={428} id="s428" overlay={<>
      <Bracket3D cam={cam} a={[0.0, -1.18, 0.05]} b={[0.0, -0.08, 0.05]} start={44} text="≈110 м" textStart={50} side={1} size={70} />
      <Bracket3D cam={cam} a={[1.75, -0.51, 0.05]} b={[1.75, -0.08, 0.05]} start={60} text="≈43 м" textStart={66} side={-1} color={C.tealBright} size={60} />
      <CounterPlate x={1500} y={170} text="≈270 свай" start={10} size={70} />
    </>}>
      <Ground w={6} depth={1.6} d={3} />
      <group position={[0, 0, 0]}><TowerModel variant="jeddah" scale={0.12} /></group>
      <Piles n={13} radius={0.9} lengths={JED_PILE} reveal={rev} pileR={0.035} />
      <Piles n={1} radius={0} lengths={BURJ_PILE} reveal={io(f, [56, 70], [0, 1])} ghost position={[1.6, 0, 0]} pileR={0.035} />
    </Stage>
  );
};

/** 4.30 «…это правило пока никто не отменил.» — Burj and Jeddah side by side, their piles below like reflections. */
export const S430TwoTowers: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const z = io(f, [0, D], [16, 20]);
  const cam: Cam = { pos: [0, 1.4, z * 0.55], target: [0, 1.1, 0], fov: 40 };
  const rev = io(f, [4, 30], [0, 1], ease.out);
  const X = 2.6; // piles drawn ×2.5 deeper than the towers' scale (caption on screen)
  return (
    <Stage cam={cam} seed={430} id="s430" overlay={<Pill text="сваи ×2,5" x={1560} y={960} start={20} size={34} dot={C.teal} />}>
      <Ground w={16} depth={1.4} d={4} />
      <group position={[-2.5, 0, -1]}><TowerModel rotationY={0.5} scale={0.55} /></group>
      <group position={[2.5, 0, -1]}><TowerModel variant="jeddah" rotationY={0.3} scale={0.55} /></group>
      <Piles n={9} radius={0.8} lengths={() => 0.43 * 0.55 * X} reveal={rev} position={[-2.5, 0, 0]} pileR={0.04} />
      <Piles n={9} radius={0.8} lengths={(i) => (i === 4 ? 1.1 : 0.8) * 0.55 * X} reveal={rev} position={[2.5, 0, 0]} pileR={0.04} flash={io(f, [30, 40], [0, 0.6])} />
    </Stage>
  );
};

/** 4.31 «Только корни глубже, а трос длиннее,…» — Jeddah section: piles flash teal (check), then the rope in the core
 * lights crimson from the bottom to the top (camera tilts up from the piles). */
export const S431Section: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const ty = io(f, [0, D], [-0.6, 5.2]);
  const cam: Cam = { pos: [0.4, ty, 9.5], target: [0, ty + 0.3, 0], fov: 42 };
  const rope = io(f, [26, 70], [0, 1], ease.inOut);
  const ropeM = useMemo(() => new THREE.MeshStandardMaterial({ color: C.crimson, emissive: new THREE.Color(C.crimson), emissiveIntensity: 1.1, roughness: 0.4 }), []);
  const pc = project([0, -0.8, 0], cam);
  return (
    <Stage cam={cam} seed={431} id="s431" overlay={<Check x={pc.x + 360} y={pc.y} start={10} size={110} />}>
      <Ground w={6} depth={1.6} d={3} opacity={0.9} />
      <group rotation={[0, 0.3, 0]}><TowerModel variant="jeddah" opacity={0.3} /></group>
      <Piles n={13} radius={0.9} lengths={JED_PILE} flash={io(f, [4, 12], [0, 1]) * io(f, [40, 60], [1, 0.4])} pileR={0.035} />
      {rope > 0 && <mesh material={ropeM} position={[0, (DECK * rope) / 2, 0]}><cylinderGeometry args={[0.055, 0.055, DECK * rope, 12]} /></mesh>}
    </Stage>
  );
};
