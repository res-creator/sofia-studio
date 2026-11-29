import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { TowerModel, towerTiers } from "../../../lib/three/TowerModel";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { StudioEnv, GLSetup } from "../../../lib/three/env";
import { CameraRig, Cam } from "../../../lib/three/CameraRig";
import { TechBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { C, ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// jerky growth: a new block of floors every ~6 frames, each jump with an ease-out-back overshoot
const STEPS = [0.42, 0.53, 0.64, 0.75, 0.87, 1.0];
const growth = (f: number) => {
  let v = 0.32;
  STEPS.forEach((s, i) => {
    const t0 = 3 + i * 5.5;
    const prev = i === 0 ? 0.32 : STEPS[i - 1];
    v += (s - prev) * interpolate(f, [t0, t0 + 4], [0, 1], { ...clamp, easing: ease.back });
  });
  return v;
};

/** 0.07 «…тем она тяжелее.»: translucent white tower grows in jerks; the rope in its core gets thicker and redder (teal → crimson). */
export const S07TowerGrows: React.FC = () => {
  const f = useCurrentFrame();
  const g = growth(f);
  const H = 8.28;
  const top = g * H * 0.78; // body top at this growth (rope hangs from the top machine room)
  const k = interpolate(g, [0.32, 1], [0, 1], clamp);
  const ropeColor = new THREE.Color(C.teal).lerp(new THREE.Color(C.crimson), k);
  const r = 0.035 + k * 0.075;
  const cam: Cam = { pos: [0.4, 2.2 + g * 1.9, 5.2 + g * 4.4], target: [0, 1.6 + g * 2.6, 0], fov: 38 };
  return (
    <AbsoluteFill>
      <TechBackground seed={7} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={1.0} />
        <StudioEnv intensity={0.9} />
        <directionalLight position={[-6, 10, 8]} intensity={2.6} color="#fff4e8" />
        <directionalLight position={[7, 4, -6]} intensity={2.0} color="#9fc6ff" />
        <ambientLight intensity={0.35} color="#9db4d6" />
        <TowerModel opacity={0.45} rotationY={0.5} reveal={g} />
        {/* the rope in the core, from the machine room at the top down to the base */}
        <mesh position={[0, top / 2, 0]}>
          <cylinderGeometry args={[r, r, top, 16]} />
          <meshStandardMaterial color={ropeColor} emissive={ropeColor} emissiveIntensity={0.9} roughness={0.35} metalness={0.2} />
        </mesh>
        <GroundShadow size={[4, 3]} opacity={0.6} />
      </ThreeCanvas>
      <Vignette strength={0.35} />
      <Grain id="s07" />
    </AbsoluteFill>
  );
};
