import { interpolate, random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { TowerModel, towerTiers } from "../../../lib/three/TowerModel";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { Cam, project } from "../../../lib/three/CameraRig";
import { Bracket3D, Callout3D } from "../../../lib/Callout3D";
import { LimeNumber, OutlineGlyphs, Pill } from "../../../lib/Type";
import { TimurCabin } from "../../c0_cold_open/scenes/S20S30";
import { C, ease } from "../../../lib/theme";
import { Stage, clamp, lerp, ramp } from "./common";

const { body } = towerTiers();

/** Section of the Burj model (front half removed) with floor slabs and the dark core wall. */
// Section shots widen the plan ×1.7 (stylised cut-away, like a technical illustration) so the tower is not a sliver.
const Section: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <group rotation={[0, rot, 0]} scale={[1.7, 1, 1.7]}>
    <TowerModel clipX={0.0} slabs />
    <mesh position={[0, body / 2, -0.17]}><boxGeometry args={[0.36, body, 0.02]} /><meshStandardMaterial color="#1a2633" roughness={0.8} /></mesh>
    <GroundShadow size={[4, 3]} opacity={0.6} />
  </group>
);

const Rope: React.FC<{ y0: number; y1: number; color?: string; emissive?: string; glow?: number; r?: number; x?: number }> = ({ y0, y1, color = "#c3c9d0", emissive, glow = 0, r = 0.016, x = 0 }) => {
  const L = Math.max(0.001, y1 - y0);
  return (
    <mesh position={[x, y0 + L / 2, -0.02]}>
      <cylinderGeometry args={[r, r, L, 10]} />
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} emissive={emissive ?? "#000000"} emissiveIntensity={glow} />
    </mesh>
  );
};

/** Crimson limit plane across the section (the «красная черта»). */
const RedLine: React.FC<{ y: number; k: number; label?: boolean }> = ({ y, k }) => (
  <mesh position={[0.2, y, 0.05]} scale={[Math.max(0.001, k), 1, 1]}>
    <boxGeometry args={[3.6, 0.05, 0.02]} />
    <meshBasicMaterial color={C.crimsonBright} toneMapped={false} />
  </mesh>
);

/**
 * 1.30 «…практической границей для одного стального троса производители называют около пятисот метров.»:
 * section; a single rope rises from the ground and stops hard at the red line (shake); pill «предел одного троса»;
 * bracket from the ground «≈500 м».
 */
export const T30Limit: React.FC = () => {
  const f = useCurrentFrame();
  const up = ramp(f, 4, 44, ease.in);
  const tip = lerp(0.2, 5, up);
  const hit = f >= 44 ? Math.max(0, 1 - (f - 44) / 9) : 0;
  const cy = lerp(1.6, 4.4, ramp(f, 0, 60, ease.inOut));
  const cam: Cam = { pos: [3.4 + Math.sin(f * 3.3) * 0.04 * hit, cy + 0.4, 9.2 + Math.cos(f * 2.9) * 0.04 * hit], target: [0.3, cy, -0.2], fov: 40 };
  const red = ramp(f, 44, 52, ease.out);
  const pill = project([1.95, 5, 0], cam);
  return (
    <Stage cam={cam} id="t30" seed={130} drift={[0, cy * 40]} clipping
      overlay={
        <>
          <Pill text="предел одного троса" x={pill.x + 20} y={pill.y} start={80} size={40} dot={C.crimson} />
          <Bracket3D cam={cam} a={[-2.0, 0, 0.2]} b={[-2.0, 5, 0.2]} start={112} text="≈500 м" side={1} size={88} />
        </>
      }>
      <Section />
      <Rope y0={0.05} y1={tip} glow={0.5 * up} emissive={C.lime} color="#d9dfa0" />
      <mesh position={[0, tip, -0.02]}><sphereGeometry args={[0.035, 12, 8]} /><meshBasicMaterial color={C.lime} toneMapped={false} /></mesh>
      <RedLine y={5} k={red} />
    </Stage>
  );
};

/** 1.31 «Дальше лифты ставят этажами:…»: above the red line a second shaft lights up; crimson band «пересадочный холл». */
export const T31SkyLobby: React.FC = () => {
  const f = useCurrentFrame();
  const pull = ramp(f, 0, 66, ease.inOut);
  const cam: Cam = { pos: [3.6, 4.6, 9.6 + pull * 1.4], target: [0.3, 4.4, -0.2], fov: 40 };
  const up2 = ramp(f, 10, 34, ease.out);
  const band = ramp(f, 4, 14, ease.out);
  const pill = project([1.5, 5.1, 0], cam);
  return (
    <Stage cam={cam} id="t31" seed={131} clipping
      overlay={<Pill text="пересадочный холл" x={pill.x + 20} y={pill.y} start={14} size={40} dot={C.crimson} />}>
      <Section />
      <Rope y0={0.05} y1={5} glow={0.5} emissive={C.lime} color="#d9dfa0" x={-0.06} />
      <Rope y0={5.2} y1={lerp(5.2, body - 0.1, up2)} glow={0.6} emissive={C.lime} color="#d9dfa0" x={0.06} />
      <mesh position={[0.1, 5.1, 0.02]} scale={[Math.max(0.001, band), 1, 1]}>
        <boxGeometry args={[2.4, 0.22, 0.9]} />
        <meshStandardMaterial color={C.crimson} transparent opacity={0.75} emissive={C.crimson} emissiveIntensity={0.4} />
      </mesh>
    </Stage>
  );
};

/** 1.37 «…и поездку до километра без пересадки.»: one black carbon rope runs from the ground past the top; bracket «до 1 км». */
export const T37Carbon: React.FC = () => {
  const f = useCurrentFrame();
  const up = ramp(f, 2, 48, ease.inOut);
  const cam: Cam = { pos: [3.8, lerp(3, 5.4, up), 13.2], target: [0.6, lerp(2.6, 5.2, up), -0.2], fov: 40 };
  return (
    <Stage cam={cam} id="t37" seed={137} clipping
      overlay={<Bracket3D cam={cam} a={[2.2, 0, 0]} b={[2.2, 10, 0]} start={46} text="до 1 км" size={88} labelAt={0.7} />}>
      <Section />
      <Rope y0={0.05} y1={lerp(0.1, 10, up)} color="#2b2f35" r={0.045} />
      <mesh position={[0, 10.05, -0.02]} visible={up > 0.98}><boxGeometry args={[0.3, 0.1, 0.26]} /><meshStandardMaterial color="#59636e" metalness={0.6} roughness={0.4} /></mesh>
    </Stage>
  );
};

/** 1.54 «…больше полукилометра пустоты.»: Тимур's cabin high in the section; a crimson bracket drops to the ground; camera falls along it. */
export const T54Void: React.FC = () => {
  const f = useCurrentFrame();
  const fall = ramp(f, 8, 44, ease.inOut);
  const cy = lerp(5.6, 2.2, fall);
  const cam: Cam = { pos: [3.2, cy + 0.3, 8.8 + fall * 2], target: [0.2, cy, -0.2], fov: 40 };
  return (
    <Stage cam={cam} id="t54" seed={154} clipping smear={interpolate(f, [8, 22, 36, 44], [0, 10, 8, 0], clamp)}
      overlay={<Bracket3D cam={cam} a={[2.1, 0, 0.2]} b={[2.1, 5.6, 0.2]} start={2} text="больше 500 м" color={C.crimsonBright} side={-1} size={80} labelAt={lerp(0.85, 0.45, fall)} />}>
      <Section />
      <group position={[0, 5.6, -0.02]}><TimurCabin s={0.38} /></group>
      <Rope y0={5.8} y1={body} />
    </Stage>
  );
};

/** 1.49 «…пятьдесят семь лифтов,…»: x-ray tower; 57 lime shafts light up inside in 1.5 s; «57 лифтов». */
export const T49Xray: React.FC = () => {
  const f = useCurrentFrame();
  const rot = lerp(0.2, 0.55, ramp(f, 0, 54, (x) => x));
  const cam: Cam = { pos: [0, 4.2, 11.5], target: [0.6, 3.9, 0], fov: 38 };
  const shafts = Array.from({ length: 57 }, (_, i) => {
    const a = random(`sa${i}`) * Math.PI * 2, rr = Math.sqrt(random(`sr${i}`)) * 0.42;
    const y0 = random(`sy${i}`) < 0.5 ? 0.1 : 0.4 + random(`sy0${i}`) * 3.2;
    const h = 1.2 + random(`sh${i}`) * 3.4;
    return { x: Math.cos(a) * rr, z: Math.sin(a) * rr, y0, y1: Math.min(body - 0.2, y0 + h), t0: 4 + (i / 57) * 40 };
  });
  return (
    <Stage cam={cam} id="t49" seed={149}
      overlay={<LimeNumber text="57 лифтов" size={110} start={10} x={1180} y={560} />}>
      <group rotation={[0, rot, 0]} position={[-1.2, 0, 0]}>
        <TowerModel opacity={0.28} />
        {shafts.map((s, i) => f >= s.t0 ? (
          <mesh key={i} position={[s.x, (s.y0 + s.y1) / 2, s.z]}>
            <cylinderGeometry args={[0.012, 0.012, s.y1 - s.y0, 6]} />
            <meshBasicMaterial color={C.lime} toneMapped={false} transparent opacity={interpolate(f, [s.t0, s.t0 + 3], [0.2, 1], clamp)} />
          </mesh>
        ) : null)}
      </group>
      <GroundShadow position={[-1.2, 0, 0]} size={[4, 3]} opacity={0.6} />
    </Stage>
  );
};

/** Double-deck lift car: two stacked brushed-steel cabins with glass fronts and a shared frame. */
const DoubleDeck: React.FC = () => {
  const steel = { color: "#b8bec5", metalness: 0.85, roughness: 0.32 };
  return (
    <group>
      {[0, 1.18].map((y) => (
        <group key={y} position={[0, y, 0]}>
          <RoundedBox args={[1.0, 1.08, 0.9]} radius={0.04} smoothness={3}><meshStandardMaterial {...steel} /></RoundedBox>
          <mesh position={[0, 0, 0.452]}><boxGeometry args={[0.78, 0.88, 0.01]} /><meshPhysicalMaterial color="#9fc6e6" roughness={0.08} metalness={0.1} transparent opacity={0.55} /></mesh>
          <mesh position={[0, -0.02, 0.46]}><boxGeometry args={[0.012, 0.86, 0.012]} /><meshStandardMaterial color="#2a3036" /></mesh>
          <mesh position={[0, 0.3, 0.44]}><boxGeometry args={[0.7, 0.05, 0.02]} /><meshBasicMaterial color="#fff6dc" toneMapped={false} /></mesh>
        </group>
      ))}
      {[-0.56, 0.56].map((x) => <mesh key={x} position={[x, 0.6, 0]}><boxGeometry args={[0.07, 2.5, 0.12]} /><meshStandardMaterial color="#59636e" metalness={0.8} roughness={0.35} /></mesh>)}
      <mesh position={[0, 1.83, 0]}><boxGeometry args={[1.2, 0.08, 0.2]} /><meshStandardMaterial color="#59636e" metalness={0.8} roughness={0.35} /></mesh>
      {[-0.2, 0, 0.2].map((x) => <mesh key={x} position={[x, 4, 0]}><cylinderGeometry args={[0.018, 0.018, 4.2, 8]} /><meshStandardMaterial color="#c3c9d0" metalness={0.9} roughness={0.3} /></mesh>)}
    </group>
  );
};

/**
 * 1.50–1.51 «…двухэтажные кабины идут со скоростью до десяти метров в секунду.»: the double-deck car turns (callout
 * «двухэтажная»), then shoots upward with speed streaks; outline «10 м/с».
 */
export const T50DoubleDeck: React.FC = () => {
  const f = useCurrentFrame();
  const go = 56;
  const t = Math.max(0, f - go) / 30;
  const y = 0.5 * 9 * t * t * 1.2;
  const spin = lerp(-0.6, 0.35, ramp(f, 0, go, ease.inOut));
  const cam: Cam = { pos: [0.6, 1.3 + Math.min(y, 6) * 0.35, 6.4], target: [0, 1.0 + Math.min(y, 6) * 0.45, 0], fov: 36 };
  const streak = interpolate(f, [go, go + 10], [0, 1], clamp);
  return (
    <Stage cam={cam} id="t50" seed={150} smear={Math.min(18, t * 26)} drift={[0, y * 40]}
      overlay={
        <>
          {f < go + 8 && <Callout3D cam={cam} at={[0.5, 1.3, 0.3]} text="двухэтажная" start={8} rise={80} shelf={460} size={72} />}
          {streak > 0 && (
            <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: streak * 0.8 }}>
              {Array.from({ length: 22 }, (_, i) => {
                const x = 200 + random(`lx${i}`) * 1520, len = 120 + random(`ll${i}`) * 300; const y0 = ((random(`ly${i}`) * 1400 + (f - go) * 90) % 1400) - 200;
                return <line key={i} x1={x} y1={y0} x2={x} y2={y0 + len} stroke="#cfe6ff" strokeWidth={2 + random(`lw${i}`) * 3} opacity={0.5} />;
              })}
            </svg>
          )}
          {f >= go + 12 && <OutlineGlyphs text="10 м/с" size={300} x={960} y={560} start={go + 14} seed="ms" />}
        </>
      }>
      <group position={[0, y, 0]} rotation={[0, spin, 0]}><DoubleDeck /></group>
      {/* guide rails */}
      {[-0.75, 0.75].map((x) => <mesh key={x} position={[x, 5, -0.3]}><boxGeometry args={[0.06, 30, 0.1]} /><meshStandardMaterial color="#3d4651" metalness={0.8} roughness={0.4} /></mesh>)}
    </Stage>
  );
};
