import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { SteelRope } from "../lib/three/SteelRope";
import { StudioEnv, GLSetup } from "../lib/three/env";
import { CameraRig } from "../lib/three/CameraRig";

export const TestRope: React.FC = () => {
  const f = useCurrentFrame();
  const d = interpolate(f, [0, 30], [2.2, 14], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#03101B" }}>
      <ThreeCanvas width={1920} height={1080} camera={{ fov: 35, position: [0, 5, d], near: 0.05, far: 500 }} gl={{ antialias: true }}>
        <GLSetup />
        <CameraRig pos={[0, 6, d]} target={[0, 6, 0]} />
        <StudioEnv intensity={1} />
        <directionalLight position={[-5, 8, 6]} intensity={2.5} />
        <directionalLight position={[6, 2, -6]} intensity={1.5} color="#9cc4ff" />
        <SteelRope periods={3} lay={6} y0={0} color="#a9b0b8" roughness={0.3} tubular={160} radial={14} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
