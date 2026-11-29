import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { TowerModel, towerTiers } from "../../../lib/three/TowerModel";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { StudioEnv, GLSetup } from "../../../lib/three/env";
import { CameraRig, Cam, project } from "../../../lib/three/CameraRig";
import { TechBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { Pill } from "../../../lib/Type";
import { C, ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * 0.11 Г4 section: the tower cut in half (front removed), floor slabs visible; the yellow cabin «Тимур» climbs
 * the core shaft; above it the rope runs to the machine room at the top and lights up in lime (its length).
 */
export const S11Cutaway: React.FC = () => {
  const f = useCurrentFrame();
  const { body } = towerTiers();
  const cabY = interpolate(f, [0, 42], [1.6, 3.4], { ...clamp, easing: ease.inOut });
  const glow = interpolate(f, [8, 20], [0, 1], { ...clamp, easing: ease.out });
  const ropeLen = body - (cabY + 0.2);
  const cam: Cam = { pos: [3.4, cabY + 1.0, 5.6], target: [0.1, cabY + 1.2, -0.3], fov: 42, roll: -0.02 };
  const pill = project([0.18, cabY + 0.1, 0], cam);
  const lime = new THREE.Color(C.lime);
  return (
    <AbsoluteFill>
      <TechBackground seed={11} drift={[0, cabY * 30]} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true, localClippingEnabled: true } as any} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={1.0} clipping />
        <StudioEnv intensity={0.9} />
        <directionalLight position={[-6, 10, 8]} intensity={2.4} color="#fff4e8" />
        <directionalLight position={[7, 4, -6]} intensity={1.8} color="#9fc6ff" />
        <ambientLight intensity={0.45} color="#9db4d6" />
        {/* plan widened ×1.7: stylised cut-away so the tower is not a sliver (brief: avoid very narrow subjects) */}
        <group scale={[1.7, 1, 1.7]}><TowerModel clipX={0.0} slabs rotationY={0} /></group>
        {/* core shaft back wall (dark) */}
        <mesh position={[0, body / 2, -0.29]}><boxGeometry args={[0.36, body, 0.02]} /><meshStandardMaterial color="#1a2633" roughness={0.8} /></mesh>
        {/* cabin */}
        <RoundedBox args={[0.24, 0.3, 0.24]} radius={0.025} smoothness={3} position={[0, cabY, -0.02]}>
          <meshStandardMaterial color={C.lime} emissive={C.lime} emissiveIntensity={0.25} roughness={0.35} metalness={0.1} />
        </RoundedBox>
        {/* rope above the cabin to the machine room, lit lime */}
        <mesh position={[0, cabY + 0.15 + ropeLen / 2, -0.02]}>
          <cylinderGeometry args={[0.012, 0.012, ropeLen, 8]} />
          <meshStandardMaterial color={new THREE.Color("#b9c0c8").lerp(lime, glow)} emissive={lime} emissiveIntensity={1.6 * glow} />
        </mesh>
        {/* machine room block at the top of the shaft */}
        <mesh position={[0, body + 0.05, -0.02]}><boxGeometry args={[0.3, 0.12, 0.26]} /><meshStandardMaterial color="#59636e" metalness={0.6} roughness={0.4} /></mesh>
        <GroundShadow size={[4, 3]} opacity={0.6} />
      </ThreeCanvas>
      <Pill text="Тимур" x={pill.x + 70} y={pill.y} start={4} size={40} />
      <Vignette strength={0.35} />
      <Grain id="s11" />
    </AbsoluteFill>
  );
};
