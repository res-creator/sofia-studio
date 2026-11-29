import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SteelRope, SteelRopeLite } from "../../../lib/three/SteelRope";
import { TowerModel, towerTiers } from "../../../lib/three/TowerModel";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { StudioEnv, GLSetup } from "../../../lib/three/env";
import { CameraRig, Cam, project } from "../../../lib/three/CameraRig";
import { TechBackground, GraphiteBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { MotionSmear } from "../../../lib/Transitions";
import { CounterPlate } from "../../../lib/CounterPlate";
import { ChapterCard } from "../../../lib/ChapterCard";
import { RopeHank } from "../../../lib/three/RopeHank";
import { OutlineGlyphs, Pill } from "../../../lib/Type";
import { Footage } from "../../../lib/Footage";
import { C, ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Lights: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <>
    <directionalLight position={[-5, 9, 6]} intensity={2.4 * k} color="#fff1dc" />
    <directionalLight position={[6, 2, -5]} intensity={1.7 * k} color="#a9cdff" />
    <ambientLight intensity={0.35} color="#7d9cc4" />
  </>
);

/**
 * 0.21 «…длине сталь рвётся под собственным весом,…»: the rope hangs from a steel clamp at the top edge; the camera
 * falls along it (motion smear), the silver counter on the right spins up kilometres and stops on «? км».
 */
export const S21RopeCounter: React.FC = () => {
  const f = useCurrentFrame();
  const fall = interpolate(f, [6, 62], [0, 1], { ...clamp, easing: ease.inOut });
  const y = 2.5 - fall * 120;
  const speed = interpolate(f, [6, 20, 48, 62], [0, 1, 1, 0], clamp);
  const cam: Cam = { pos: [2.6, y, 7.5], target: [0, y - 1.2, 0], fov: 38, roll: -0.03 };
  const stop = 64;
  const km = interpolate(f, [8, stop], [0, 37], { ...clamp, easing: ease.inOut });
  return (
    <AbsoluteFill>
      <TechBackground seed={21} drift={[0, -fall * 160]} />
      <MotionSmear amount={speed * 14} axis="y" id="s21sm">
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
          <CameraRig {...cam} />
          <GLSetup exposure={0.9} />
          <StudioEnv intensity={1} />
          <fog attach="fog" args={["#03101B", 12, 60]} />
          <Lights />
          <group position={[-0.6, 0, 0]} scale={0.32}>
            <SteelRope periods={3} lay={6} y0={-12} color="#9aa2aa" roughness={0.34} tubular={90} radial={10} />
            <SteelRopeLite periods={70} lay={6} y0={-432} color="#9ea6ae" roughness={0.32} />
          </group>
          {/* top clamp / sheave block */}
          <mesh position={[-0.6, 6.3, 0]}><boxGeometry args={[2.4, 0.5, 1.0]} /><meshStandardMaterial color="#59636e" metalness={0.85} roughness={0.35} /></mesh>
          <mesh position={[-0.6, 5.9, 0]}><cylinderGeometry args={[0.24, 0.32, 0.4, 24]} /><meshStandardMaterial color="#8a939c" metalness={0.9} roughness={0.3} /></mesh>
        </ThreeCanvas>
      </MotionSmear>
      {f < stop + 2
        ? <CounterPlate x={1450} y={520} value={km} digits={2} suffix=" км" start={4} size={130} />
        : <CounterPlate x={1450} y={520} text="? км" start={-20} size={130} />}
      <Vignette strength={0.45} />
      <Grain id="s21" />
    </AbsoluteFill>
  );
};

/** Small yellow «Тимур» cabin (Г4 marker): lime box with chamfers, glass front strip, hitch. */
export const TimurCabin: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <group scale={s}>
    <RoundedBox args={[0.6, 0.78, 0.6]} radius={0.06} smoothness={4}>
      <meshPhysicalMaterial color={C.lime} roughness={0.42} metalness={0.05} clearcoat={0.3} clearcoatRoughness={0.5} emissive={C.lime} emissiveIntensity={0.08} />
    </RoundedBox>
    <mesh position={[0, -0.02, 0.305]}><boxGeometry args={[0.28, 0.6, 0.01]} /><meshStandardMaterial color="#2b3138" roughness={0.3} metalness={0.4} /></mesh>
    <mesh position={[0, 0.43, 0]}><cylinderGeometry args={[0.05, 0.07, 0.1, 16]} /><meshStandardMaterial color="#9aa2aa" metalness={0.9} roughness={0.3} /></mesh>
  </group>
);

/** 0.23 «…будет в самом конце.»: graphite, huge outline «?»; the little «Тимур» cabin pops in front of it and rides up. */
export const S23Question: React.FC = () => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [8, 17], [0, 1], { ...clamp, easing: ease.back });
  const up = interpolate(f, [18, 66], [0, 1], { ...clamp, easing: ease.inOut });
  const push = interpolate(f, [0, 66], [1, 1.03], clamp);
  const cy = -0.9 + up * 1.6;
  const cam: Cam = { pos: [0, 0.2, 7], target: [0, 0.1, 0], fov: 30 };
  const pc = project([0, cy, 0], cam);
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <OutlineGlyphs text="?" size={760} x={960} y={520} start={0} seed="q23" strokeW={13} />
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
          <CameraRig {...cam} />
          <GLSetup exposure={1.05} />
          <StudioEnv intensity={1.2} />
          <Lights />
          <group position={[0, cy, 0]} rotation={[0.1, 0.55 + up * 0.25, 0]} scale={Math.max(0.001, pop)}>
            <TimurCabin s={0.9} />
          </group>
          {/* rope above the cabin up out of frame */}
          <mesh position={[0, cy + 0.42 + 3, 0]} scale={[1, pop, 1]}><cylinderGeometry args={[0.022, 0.022, 6, 10]} /><meshStandardMaterial color="#b9c0c8" metalness={0.9} roughness={0.3} /></mesh>
        </ThreeCanvas>
        <Pill text="Тимур" x={pc.x + 120} y={pc.y} start={14} size={44} />
      </AbsoluteFill>
      <Vignette strength={0.5} />
      <Grain id="s23" />
    </AbsoluteFill>
  );
};

/**
 * 0.26 «…и у каждого лифтёра есть…»: section of the tower; the lime cabin climbs to the middle; a dashed line flashes
 * across at half height with the pill «половина пути»; the rope above the cabin lights up lime.
 */
export const S26Halfway: React.FC = () => {
  const f = useCurrentFrame();
  const { body } = towerTiers();
  const half = body / 2;
  const cabY = interpolate(f, [0, 30], [half - 1.0, half], { ...clamp, easing: ease.out });
  const glow = interpolate(f, [24, 36], [0, 1], { ...clamp, easing: ease.out });
  const dash = interpolate(f, [26, 36], [0, 1], { ...clamp, easing: ease.out });
  const ropeLen = body - (cabY + 0.2);
  const tilt = interpolate(f, [0, 70], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [2.6, cabY + 0.5 + tilt * 0.3, 4.6], target: [0.1, cabY + 0.35 + tilt * 0.2, -0.3], fov: 42, roll: -0.02 };
  const lime = new THREE.Color(C.lime);
  const L = project([-1.7, half, 0.2], cam), R = project([1.9, half, 0.2], cam);
  const pc = project([0.18, cabY + 0.1, 0], cam);
  return (
    <AbsoluteFill>
      <TechBackground seed={26} drift={[0, cabY * 30]} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true, localClippingEnabled: true } as any} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={1.0} clipping />
        <StudioEnv intensity={0.9} />
        <directionalLight position={[-6, 10, 8]} intensity={2.4} color="#fff4e8" />
        <directionalLight position={[7, 4, -6]} intensity={1.8} color="#9fc6ff" />
        <ambientLight intensity={0.45} color="#9db4d6" />
        <group scale={[1.7, 1, 1.7]}><TowerModel clipX={0.0} slabs rotationY={0} /></group>
        <mesh position={[0, body / 2, -0.29]}><boxGeometry args={[0.36, body, 0.02]} /><meshStandardMaterial color="#1a2633" roughness={0.8} /></mesh>
        <group position={[0, cabY, -0.02]}><TimurCabin s={0.4} /></group>
        <mesh position={[0, cabY + 0.17 + ropeLen / 2, -0.02]}>
          <cylinderGeometry args={[0.012, 0.012, ropeLen, 8]} />
          <meshStandardMaterial color={new THREE.Color("#b9c0c8").lerp(lime, glow)} emissive={lime} emissiveIntensity={1.6 * glow} />
        </mesh>
        <mesh position={[0, body + 0.05, -0.02]}><boxGeometry args={[0.3, 0.12, 0.26]} /><meshStandardMaterial color="#59636e" metalness={0.6} roughness={0.4} /></mesh>
        <GroundShadow size={[4, 3]} opacity={0.6} />
      </ThreeCanvas>
      {dash > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <line x1={L.x} y1={L.y} x2={L.x + (R.x - L.x) * dash} y2={L.y + (R.y - L.y) * dash} stroke="#fff" strokeWidth={5} strokeDasharray="18 12"
            style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,.6))" }} />
        </svg>
      )}
      <Pill text="половина пути" x={R.x + 24} y={R.y} start={30} size={42} dot="#ffffff" />
      <Pill text="Тимур" x={pc.x - 260} y={pc.y + 70} start={2} size={36} />
      <Vignette strength={0.35} />
      <Grain id="s26" />
    </AbsoluteFill>
  );
};

/** 0.30 Г7 chapter card «1 ТРОС» with a 3D hank of steel rope. */
export const S30Card: React.FC = () => <ChapterCard number="1" word="Трос" icon={<RopeHank />} iconScale={0.56} />;

// ---- real footage shots of the second half of the cold open ----
export const S20Tensile: React.FC = () => <Footage src="c20_tensile.mp4" scale={[1.04, 1.1]} credit="Видео: Cristian V., CC BY 4.0" />;
export const S22Dubai: React.FC = () => <Footage src="c22_dubai_dusk.mp4" scale={[1.08, 1.12]} pan={[[0, 20], [-30, 10]]} />;
// 0.24 substitution: no licensed «glove on wire rope» clip; strands being laid into rope (Neuthal rope works).
export const S24Ropes: React.FC = () => <Footage src="c24_ropes.mp4" scale={[1.12, 1.2]} credit="Видео: ChristophRoser, CC BY-SA 4.0" />;
// 0.25 POV in the car: floor indicator counting up (sped up ×4).
export const S25Atrium: React.FC = () => <Footage src="c25_indicator.mp4" scale={[1.1, 1.16]} pan={[[0, 10], [0, -10]]} credit="Видео: escalatorgeek881, CC BY 3.0" />;
// 0.27 substitution: no licensed machine-room clip; indicator counting floors down (×2.5) under «неприятная арифметика».
export const S27Machine: React.FC = () => <Footage src="c27_countdown.mp4" scale={[1.08, 1.14]} pan={[[20, 0], [-20, 0]]} credit="Видео: escalatorgeek881, CC BY 3.0" />;
export const S28Formula: React.FC = () => <Footage src="c28_formula.mp4" scale={[1.05, 1.16]} />;
