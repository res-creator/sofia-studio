import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { TechBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { MotionSmear } from "../../../lib/Transitions";
import { OutlineGlyphs } from "../../../lib/Type";
import { C, ease } from "../../../lib/theme";
import { Cam } from "../../../lib/three/CameraRig";
import { SpaceWorld, SpaceState, tetherPoint, proj } from "../../../lib/d/SpaceWorld";
import { GEO, Earth, Tether, Satellite, Cabin, SpaceLights, useTexturesReady } from "../../../lib/d/space";
import { DimLine, TagPill, TypedWord, Mark } from "../../../lib/d/overlays";
import { ChapterCard } from "../../../lib/ChapterCard";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)] as [number, number, number];
const ei = (f: number, a: number, b: number, e = ease.inOut) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: e });

/** Shared frame for the space shots: deep tech-blue (blueprint lines almost off), 3D world, 2D overlays, smear, vignette, grain. */
export const SpaceFrame: React.FC<{ state: SpaceState; smear?: number; smearAxis?: "x" | "y"; id: string; children?: React.ReactNode; lines?: number }> = ({ state, smear = 0, smearAxis = "y", id, children, lines = 0.025 }) => {
  const ready = useTexturesReady();
  return (
  <AbsoluteFill>
    <TechBackground lineOpacity={lines} seed={6} />
    <MotionSmear amount={smear} axis={smearAxis} id={`sm-${id}`}>
      {ready && <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <SpaceWorld {...state} />
      </ThreeCanvas>}
    </MotionSmear>
    {children}
    <Vignette strength={0.4} />
    <Grain id={id} opacity={0.03} />
  </AbsoluteFill>
  );
};

// Wide view: Earth lower-left, tether climbing up-right to the GEO ring.
const WIDE: Cam = { pos: [2.6, 1.5, 12.6], target: [2.6, 1.45, 0], fov: 36 };

/** 6.00 Г7 chapter card «6 предел»: icon = small Earth with a lime thread rising from the equator to a satellite. */
const CardIcon: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <group rotation={[0, 0, 0.5]} position={[-0.12, -0.08, 0]} scale={0.36}>
      <SpaceLights k={1.1} />
      <group rotation={[0.15, -0.6 + f * 0.012, 0]}>
        <Earth atmo={1.2} />
        <Tether from={[1, 0, 0]} to={[2.55, 0, 0]} color={C.lime} r={0.025} glow={1} />
        <Satellite position={[2.6, 0, 0]} scale={1.3} rotation={[0, 0, Math.PI / 2]} />
      </group>
    </group>
  );
};
// Shared card layout (same flash/timing as every chapter). The icon brings its own space lights and waits for the Earth textures.
export const S600Card: React.FC = () => {
  const ready = useTexturesReady();
  return <ChapterCard number="6" word="Предел" icon={ready ? <CardIcon /> : undefined} iconLights={false} exposure={1.0}
    iconScale={1.75} iconSpinFrom={0} iconSpin={0} iconTilt={0} />;
};

/**
 * 6.02–6.04 one continuous 3D scene (8.9 s, an event every ~1–1.5 s):
 * equator lights up lime → the tether grows from the equator while the camera pulls back → dimension line «35,5 тыс. км» →
 * GEO ring + satellite pops at the top, Earth and satellite turn together over a pulsing point, pill «висит над одной точкой» →
 * camera closes in on the tether as the lime cabin crawls up it.
 */
export const S602SpaceElevator: React.FC = () => {
  const f = useCurrentFrame();
  const grow = ei(f, 18, 78, ease.inOut);
  const pull = ei(f, 6, 92, ease.inOut);
  const closeIn = ei(f, 196, 250, ease.inOut);
  const top = lerp(1, GEO, grow);
  const spin = interpolate(f, [120, 200], [0, 0.42], { ...clamp, easing: ease.inOut }) + interpolate(f, [200, 268], [0, 0.06], clamp);
  const cabinR = interpolate(f, [206, 268], [1.02, 2.7], { ...clamp, easing: Easing2 });
  // camera: close on the equator → wide → follows the cabin
  const close: Cam = { pos: [1.35, 0.55, 3.6], target: [0.9, 0.42, 0], fov: 34 };
  let cam: Cam = { pos: lerp3(close.pos, WIDE.pos, pull), target: lerp3(close.target, WIDE.target, pull), fov: 35 };
  if (f > 196) {
    const cp = tetherPoint(cabinR, spin);
    const fol: Cam = { pos: [cp[0] - 0.6, cp[1] + 0.05, cp[2] + 3.2], target: [cp[0] + 0.1, cp[1] + 0.25, cp[2]], fov: 34 };
    cam = { pos: lerp3(WIDE.pos, fol.pos, closeIn), target: lerp3(WIDE.target, fol.target, closeIn), fov: 35 - closeIn };
  }
  const state: SpaceState = {
    cam, spin,
    equator: interpolate(f, [2, 10, 150, 175], [0, 1, 1, 0.35], clamp),
    tethers: [{ r0: 1.0, r1: top, color: "#eef2f6", glow: 0.8, rad: 0.014 }],
    ring: interpolate(f, [110, 128], [0, 1], clamp),
    sat: f >= 112 ? { r: GEO + 0.06, scale: 2.6 * interpolate(f, [112, 120], [0, 1], { ...clamp, easing: ease.back }) } : null,
    pulse: f >= 130 ? ((f - 130) / 28) % 1 : 0,
    cabin: f >= 200 ? cabinR : null, cabinScale: interpolate(f, [200, 207], [0, 1.1], { ...clamp, easing: ease.back }),
  };
  const smear = interpolate(f, [20, 45, 80, 92], [0, 7, 4, 0], clamp) + interpolate(f, [198, 215, 240, 250], [0, 5, 3, 0], clamp);
  const a = proj(tetherPoint(1.0, spin), cam), b = proj(tetherPoint(GEO, spin), cam);
  return (
    <SpaceFrame state={state} smear={smear} id="s602">
      {f >= 66 && f < 196 && <DimLine a={a} b={b} start={66} text="35,5 тыс. км" shift={-60} off={-70} size={74} anchor="right" />}
      {f >= 140 && f < 196 && <TagPill text="висит над одной точкой" x={proj(tetherPoint(GEO, spin), cam).x - 40} y={proj(tetherPoint(GEO, spin), cam).y - 120} start={142} size={40} anchor="center" />}
    </SpaceFrame>
  );
};
const Easing2 = (t: number) => t * t * (3 - 2 * t);

/** 6.06 «…представил башню до неба» — a lattice tower shoots up from the equator into space, camera tilts up with it. */
export const S606TowerToSky: React.FC = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [0, 34], [0.05, GEO - 1], { ...clamp, easing: ease.inOut });
  const tp = tetherPoint(1 + h, 0);
  const cam: Cam = { pos: [lerp(1.2, 2.4, ei(f, 0, 38)), lerp(0.7, 1.4, ei(f, 0, 38)), lerp(3.4, 11.5, ei(f, 0, 38))], target: [lerp(0.95, 2.4, ei(f, 0, 38)), lerp(0.55, 1.35, ei(f, 0, 38)), 0], fov: 36 };
  const smear = interpolate(f, [4, 14, 28, 38], [0, 9, 5, 0], clamp);
  void tp;
  return <SpaceFrame state={{ cam, spin: -0.1, tower: { h, base: 0.1 }, ring: 0.5 }} smear={smear} id="s606" />;
};

/** 6.08 «…предложил подвесить трос сверху» — satellite on GEO lowers a cable to Earth (and a balancing cable outwards). */
export const S608TetherDown: React.FC = () => {
  const f = useCurrentFrame();
  const d = ei(f, 6, 62, ease.inOut);
  const st: SpaceState = {
    cam: { pos: lerp3([5.6, 3.6, 5.2], [2.9, 1.7, 12.4], ei(f, 0, 70)), target: lerp3([5.6, 3.05, 0], [2.7, 1.45, 0], ei(f, 0, 70)), fov: 36 },
    ring: 1, sat: { r: GEO + 0.1, scale: 2.6 },
    tethers: [{ r0: lerp(GEO, 1.0, d), r1: GEO, color: C.lime, glow: 1, rad: 0.014 }, { r0: GEO + 0.1, r1: lerp(GEO + 0.1, 8.4, d), color: C.lime, glow: 1, rad: 0.014 }],
  };
  return <SpaceFrame state={st} smear={interpolate(f, [8, 25, 50, 66], [0, 5, 4, 0], clamp)} id="s608" />;
};

/** 6.14 «…для космического лифта не годятся» — a grey steel tether tears near the top: the upper piece flies off, the rest falls back. */
export const S614TetherSnap: React.FC = () => {
  const f = useCurrentFrame();
  const brk = 18, at = 4.6;
  const t = Math.max(0, f - brk);
  const fall = t > 0 ? Math.min(at - 1.02, 0.0016 * t * t + 0.02 * t) : 0;
  const fly = t * 0.03 + 0.0008 * t * t;
  const vib = t > 0 ? { amp: 0.06 * Math.exp(-t / 18), phase: t * 0.9, k: 3.2 } : undefined;
  const st: SpaceState = {
    cam: { pos: [2.6, 1.5, lerp(12.6, 11.6, f / 73)], target: [2.6, 1.45, 0], fov: 36 }, ring: 0.8,
    sat: { r: GEO + 0.1 + fly * 0.5, scale: 2.6 },
    tethers: t > 0 ? [
      { r0: 1.0, r1: at - fall, color: "#b9c1ca", glow: 0.2, rad: 0.016, vib, bend: Math.min(1, t / 30) * 0.6 },
      { r0: at + 0.05 + fly, r1: GEO + fly * 0.5, color: "#b9c1ca", glow: 0.2, rad: 0.016 },
    ] : [{ r0: 1.0, r1: GEO, color: "#b9c1ca", glow: 0.2, rad: 0.016 }],
  };
  const bp = proj(tetherPoint(at, 0), st.cam);
  const flash = interpolate(f, [brk, brk + 2, brk + 10], [0, 1, 0], clamp);
  return (
    <SpaceFrame state={st} id="s614">
      <div style={{ position: "absolute", left: bp.x - 160, top: bp.y - 160, width: 320, height: 320, borderRadius: "50%", opacity: flash,
        background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,210,150,.7) 18%, rgba(224,32,79,.25) 45%, rgba(0,0,0,0) 70%)" }} />
      {f >= brk + 8 && <Mark kind="cross" x={bp.x + 150} y={bp.y - 40} size={110} start={brk + 8} />}
      {f >= brk + 12 && <TagPill text="сталь" x={bp.x + 230} y={bp.y - 40} start={brk + 12} size={44} />}
    </SpaceFrame>
  );
};

/** 6.24 «Трос надо натянуть противовесом далеко за орбитой» — camera pulls back, the tether runs past the GEO ring to a counterweight; tension arrows. */
export const S624Counterweight: React.FC = () => {
  const f = useCurrentFrame();
  const pull = ei(f, 0, 60);
  const ext = ei(f, 12, 52);
  const R = lerp(GEO + 0.1, 10.2, ext);
  const cam: Cam = { pos: lerp3(WIDE.pos, [4.3, 2.4, 19.5], pull), target: lerp3(WIDE.target, [4.2, 2.35, 0], pull), fov: 36 };
  const st: SpaceState = {
    cam, ring: 1, sat: { r: GEO + 0.1, scale: 2.6 },
    tethers: [{ r0: 1, r1: R, color: "#eef2f6", glow: 0.7, rad: 0.018 }],
    cw: f > 14 ? { r: R + 0.15, scale: 1.4 * interpolate(f, [14, 22], [0.3, 1], { ...clamp, easing: ease.back }) } : null,
  };
  const p1 = proj(tetherPoint(R + 0.6, 0), cam), p0 = proj(tetherPoint(R - 1.6, 0), cam);
  const q1 = proj(tetherPoint(1.25, 0), cam), q0 = proj(tetherPoint(2.6, 0), cam);
  const ar = interpolate(f, [58, 70], [0, 1], { ...clamp, easing: ease.out });
  const Arrow = ({ a, b }: { a: { x: number; y: number }; b: { x: number; y: number } }) => {
    const e = { x: a.x + (b.x - a.x) * ar, y: a.y + (b.y - a.y) * ar };
    const ang = Math.atan2(b.y - a.y, b.x - a.x), s = 26;
    return (
      <g>
        <path d={`M${a.x} ${a.y}L${e.x} ${e.y}`} stroke={C.lime} strokeWidth={8} strokeLinecap="round" />
        {ar > 0.6 && <path d={`M${e.x} ${e.y}L${e.x - s * Math.cos(ang - 0.5)} ${e.y - s * Math.sin(ang - 0.5)}M${e.x} ${e.y}L${e.x - s * Math.cos(ang + 0.5)} ${e.y - s * Math.sin(ang + 0.5)}`} stroke={C.lime} strokeWidth={8} strokeLinecap="round" />}
      </g>
    );
  };
  const o = 46; // offset arrows beside the tether
  const shift = (p: { x: number; y: number }) => ({ x: p.x - o * Math.sin(0.5), y: p.y - o * Math.cos(0.5) });
  return (
    <SpaceFrame state={st} smear={interpolate(f, [0, 20, 50, 62], [0, 3, 2, 0], clamp)} smearAxis="x" id="s624">
      {f >= 58 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 3px 6px rgba(0,0,0,.6))" }}>
          <Arrow a={shift(p0)} b={shift(p1)} />
          <Arrow a={shift(q0)} b={shift(q1)} />
        </svg>
      )}
      {f >= 30 && <TagPill text="противовес" x={proj(tetherPoint(R + 0.2, 0), cam).x - 90} y={proj(tetherPoint(R + 0.2, 0), cam).y + 90} start={30} size={40} />}
    </SpaceFrame>
  );
};

/**
 * 6.26–6.27 «…пролетая, может его задеть. Но по сравнению с главным это детали:» — a debris chunk streaks in and clips the
 * tether (spark, the line shivers); then counterweight and debris shrink away and the camera pushes in on the single thread.
 */
export const S626DebrisHit: React.FC = () => {
  const f = useCurrentFrame();
  const hit = 22;
  const hr = 3.2;
  const t = f - hit;
  // debris path (local, pre-spin coords): comes from +z/-y, passes the tether at r=hr
  const dpos: [number, number, number] = t < 0 ? [hr + 0.02 * t, -0.08 * t, 0.22 * t] : [hr + 0.05 * t, 0.06 * t, -0.08 * t];
  const shrink = ei(f, 50, 90);
  const cam: Cam = {
    pos: lerp3([hr * 0.88 - 1.0, hr * 0.48 + 0.0, 4.2], [hr * 0.88 - 0.4, hr * 0.48 + 0.1, 2.6], ei(f, 50, 128)),
    target: lerp3([hr * 0.88 - 0.1, hr * 0.48 + 0.05, 0], [hr * 0.88, hr * 0.48 + 0.05, 0], ei(f, 50, 128)), fov: 36,
  };
  const shake = t > 0 && t < 12 ? Math.sin(t * 3) * 10 * Math.exp(-t / 5) : 0;
  const glow = ei(f, 70, 110);
  const st: SpaceState = {
    cam, ring: 0.6 * (1 - shrink),
    tethers: [{ r0: 1, r1: 10, color: glow > 0 ? `rgb(${Math.round(lerp(236, 215, glow))},${Math.round(lerp(241, 224, glow))},${Math.round(lerp(246, 18, glow))})` : "#ecf1f6", glow: 0.7 + glow, rad: 0.012,
      vib: t > 0 ? { amp: 0.05 * Math.exp(-t / 14), phase: t * 1.1, k: 2.6 } : undefined }],
    debris: shrink < 1 ? [
      { p: dpos, seed: 3, scale: 0.06 * (1 - shrink), rot: f * 0.12 },
      { p: [hr + 1.1, 0.5, -0.6], seed: 5, scale: 0.035 * (1 - shrink), rot: f * 0.05 },
      { p: [hr - 0.7, -0.35, 0.5], seed: 8, scale: 0.03 * (1 - shrink), rot: f * 0.07 },
    ] : [],
    cw: shrink < 1 ? { r: 10.15, scale: 1.4 * (1 - shrink) } : null,
  };
  const hp = proj(tetherPoint(hr, 0), cam);
  const flash = interpolate(f, [hit, hit + 2, hit + 9], [0, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ transform: `translate(${shake}px, ${shake * 0.6}px)` }}>
      <SpaceFrame state={st} id="s626" smear={t > -6 && t < 2 ? 3 : 0} smearAxis="x">
        <div style={{ position: "absolute", left: hp.x - 130, top: hp.y - 130, width: 260, height: 260, borderRadius: "50%", opacity: flash,
          background: "radial-gradient(circle, #fff 0%, rgba(255,214,140,.8) 20%, rgba(255,140,60,.25) 45%, rgba(0,0,0,0) 70%)" }} />
        {f >= 6 && f < 56 && <TagPill text="космический мусор" x={proj(tetherPoint(hr + 0.5, 0), cam).x + 40} y={proj(tetherPoint(hr + 0.5, 0), cam).y + 120} start={6} size={38} />}
      </SpaceFrame>
    </AbsoluteFill>
  );
};

/** 6.29 «…которая выдержит саму себя.» — the single thread glows lime and holds; camera rises along it from Earth to the orbit. */
export const S629ThreadHolds: React.FC = () => {
  const f = useCurrentFrame();
  const g = ei(f, 4, 30);
  const p = ei(f, 0, 63);
  const r = lerp(1.6, 5.0, p);
  const tp = tetherPoint(r, 0);
  const cam: Cam = { pos: [tp[0] - 1.7, tp[1] - 0.2, 5.0], target: [tp[0] + 0.2, tp[1] + 0.3, 0], fov: 36 };
  const col = `rgb(${Math.round(lerp(236, 215, g))},${Math.round(lerp(241, 224, g))},${Math.round(lerp(246, 18, g))})`;
  return <SpaceFrame state={{ cam, ring: 0.7, sat: { r: GEO + 0.1, scale: 2.6 }, tethers: [{ r0: 1, r1: GEO, color: col, glow: 0.6 + 1.6 * g, rad: 0.016 }] }} id="s629" />;
};

/** 6.52 «…а лифт в космос дело материала.» — Earth with the glowing thread to orbit, cabin crawling, camera pulls back; pill. */
export const S652SpaceFinal: React.FC = () => {
  const f = useCurrentFrame();
  const p = ei(f, 0, 83);
  const cam: Cam = { pos: lerp3([1.9, 1.15, 6.2], WIDE.pos, p), target: lerp3([1.8, 1.0, 0], WIDE.target, p), fov: 36 };
  const st: SpaceState = {
    cam, ring: 1, spin: -0.15 + p * 0.1, sat: { r: GEO + 0.1, scale: 2.6 },
    tethers: [{ r0: 1, r1: GEO, color: C.lime, glow: 1.6, rad: 0.016 }],
    cabin: lerp(1.6, 3.4, p), cabinScale: 1.6,
  };
  return (
    <SpaceFrame state={st} id="s652">
      <TagPill text="дело материала" x={1240} y={860} start={26} size={46} />
    </SpaceFrame>
  );
};

/**
 * 6.09–6.11 «Помните расчёт для стали: от 13 до 26 км? Здесь трос длиннее больше чем в тысячу раз.»
 * A: callback look (desaturated → colour): a small white tower model at the bottom, a steel rope hanging straight up beside it;
 *    camera pulls out until the rope's 26 km shows; brackets «13 км» and «26 км» light up lime.
 * B: huge pull-back (smear): the whole 26 km column shrinks into a dot on Earth's equator; the tether runs on to the orbit;
 *    outline «больше ×1000».
 */
export const S609SteelVsOrbit: React.FC = () => {
  const f = useCurrentFrame();
  // A: 2D-scaled "ruler" (the rope's height range [0..30 km] mapped to the screen by a zoom factor)
  const zoom = interpolate(f, [8, 64], [0, 1], { ...clamp, easing: ease.inOut }); // 0: 2 km visible, 1: 30 km visible
  const kmPx = 1 / lerp(1 / 380, 1 / 30, zoom); // px per km
  const baseY = 930, x0 = 780;
  const yAt = (km: number) => baseY - km * kmPx;
  const desat = interpolate(f, [0, 40, 60], [1, 1, 0], clamp);
  const toB = ei(f, 152, 200, ease.in);
  const bIn = ei(f, 168, 214, ease.out);
  const towerH = 0.828 * kmPx;
  const st: SpaceState = {
    cam: { pos: lerp3([1.2, 0.62, 2.2], WIDE.pos, bIn), target: lerp3([1.0, 0.55, 0], WIDE.target, bIn), fov: 36 },
    ring: bIn, sat: { r: GEO + 0.1, scale: 2.6 }, tethers: [{ r0: 1, r1: GEO, color: "#eef2f6", glow: 0.7, rad: 0.014 }],
    extra: <mesh position={[1.03, 0, 0]}><sphereGeometry args={[0.03, 16, 12]} /><meshBasicMaterial color={C.lime} /></mesh>,
  };
  const smear = interpolate(f, [150, 170, 195, 214], [0, 14, 9, 0], clamp);
  return (
    <AbsoluteFill>
      {f >= 160 && <AbsoluteFill style={{ opacity: interpolate(f, [160, 176], [0, 1], clamp) }}><SpaceFrame state={st} smear={smear} id="s609b" /></AbsoluteFill>}
      {f < 190 && (
        <AbsoluteFill style={{ opacity: 1 - ei(f, 168, 190), transform: `scale(${lerp(1, 0.04, toB)})`, transformOrigin: `${x0}px ${baseY}px`,
          filter: `${desat > 0.01 ? `saturate(${1 - 0.85 * desat}) sepia(${0.2 * desat})` : ""} ${toB > 0.05 ? `blur(${toB * 6}px)` : ""}` }}>
          <TechBackground lineOpacity={0.07} seed={9} />
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
            <defs>
              <linearGradient id="rope609" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f2f5f8" /><stop offset="1" stopColor="#aab4be" /></linearGradient>
              <linearGradient id="tw609" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9aa6b2" /><stop offset="0.45" stopColor="#f4f7fa" /><stop offset="1" stopColor="#7d8894" /></linearGradient>
            </defs>
            {/* ground */}
            <path d={`M0 ${baseY}H1920`} stroke="#6FA8D6" strokeOpacity={0.35} strokeWidth={2} />
            <ellipse cx={x0 - 120} cy={baseY + 4} rx={160} ry={10} fill="rgba(0,0,0,.45)" />
            {/* tower silhouette with floor lines, scaled to 828 m */}
            <g transform={`translate(${x0 - 120}, ${baseY})`}>
              <path d={`M-40 0L-34 ${-towerH * 0.3}L-26 ${-towerH * 0.55}L-16 ${-towerH * 0.75}L-6 ${-towerH * 0.88}L-1.5 ${-towerH}L1.5 ${-towerH}L6 ${-towerH * 0.88}L16 ${-towerH * 0.75}L26 ${-towerH * 0.55}L34 ${-towerH * 0.3}L40 0Z`}
                fill="url(#tw609)" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={1.5} transform={`scale(${Math.max(0.06, Math.min(1, towerH / 330))}, 1)`} />
            </g>
            {/* steel rope from the ground straight up */}
            <rect x={x0 - 5} y={Math.max(-20, yAt(30))} width={10} height={baseY - Math.max(-20, yAt(30))} fill="url(#rope609)" style={{ filter: "drop-shadow(0 0 6px rgba(200,230,255,.5))" }} />
            {[13, 26].map((km, i) => {
              const lit = interpolate(f, [[78, 106][i], [78, 106][i] + 8], [0, 1], clamp);
              return lit > 0 ? <rect key={km} x={x0 - 6} y={yAt(km)} width={12} height={baseY - yAt(km)} fill={C.lime} opacity={0.25 + 0.25 * lit} /> : null;
            })}
          </svg>
          {f >= 78 && <DimLine a={{ x: x0 + 70, y: baseY }} b={{ x: x0 + 70, y: yAt(13) }} start={78} text="13 км" off={-30} size={78} />}
          {f >= 106 && <DimLine a={{ x: x0 + 300, y: baseY }} b={{ x: x0 + 300, y: yAt(26) }} start={106} text="26 км" off={-30} size={78} />}
        </AbsoluteFill>
      )}
      {f >= 206 && <OutlineGlyphs text="×1000" size={250} x={1180} y={600} start={210} seed="x1000" />}
      {f >= 206 && <TypedWord text="больше" x={1180} y={420} size={74} start={206} />}
    </AbsoluteFill>
  );
};

void THREE;
void Cabin;
