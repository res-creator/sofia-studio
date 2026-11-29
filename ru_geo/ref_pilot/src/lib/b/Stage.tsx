import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill } from "remotion";
import { CameraRig, Cam } from "../three/CameraRig";
import { GLSetup, StudioEnv } from "../three/env";
import { TechBackground, GraphiteBackground, StudioBackground, Grain, Vignette } from "../Backgrounds";
import { MotionSmear } from "../Transitions";

/**
 * Agent B (chapters 2, 5): one wrapper for every 3D graphic shot — background (СИН / ГРАФ / СВЕТ), r3f canvas with the
 * frame-driven camera, the channel light rig (warm key top-left 45°, cool rim back-right, weak fill), optional motion smear
 * for fast camera moves, 2D overlay layer (callouts, brackets, numbers), vignette + grain.
 */
export const Stage3D: React.FC<{
  id: string; cam: Cam; bg?: "tech" | "graphite" | "studio" | "none"; children: React.ReactNode; overlay?: React.ReactNode; under?: React.ReactNode;
  smear?: number; smearAxis?: "x" | "y"; exposure?: number; env?: number; drift?: [number, number]; seed?: number; clipping?: boolean;
  vignette?: number; keyI?: number; rim?: number; fog?: [string, number, number]; near?: number; far?: number; lineOpacity?: number;
}> = ({ id, cam, bg = "tech", children, overlay, under, smear = 0, smearAxis = "y", exposure = 0.95, env = 0.8, drift, seed = 2, clipping = false,
  vignette, keyI = 3.0, rim = 2.4, fog, near = 0.05, far = 4000, lineOpacity }) => {
  const canvas = (
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
      <CameraRig {...cam} near={near} far={far} />
      <GLSetup exposure={exposure} clipping={clipping} />
      <StudioEnv intensity={env} />
      {fog && <fog attach="fog" args={fog} />}
      <directionalLight position={[-6, 10, 8]} intensity={keyI} color="#fff3e4" />
      <directionalLight position={[7, 4, -6]} intensity={rim} color="#9fc6ff" />
      <directionalLight position={[4, 2, 9]} intensity={0.55} color="#d6e4ff" />
      <ambientLight intensity={0.22} color="#9db4d6" />
      {children}
    </ThreeCanvas>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {bg === "tech" && <TechBackground drift={drift} seed={seed} lineOpacity={lineOpacity} />}
      {bg === "graphite" && <GraphiteBackground />}
      {bg === "studio" && <StudioBackground />}
      {under}
      {smear > 0.4 ? <MotionSmear amount={smear} axis={smearAxis} id={`sm-${id}`}>{canvas}</MotionSmear> : canvas}
      {overlay}
      <Vignette strength={vignette ?? (bg === "studio" ? 0.18 : 0.38)} />
      <Grain id={id} />
    </AbsoluteFill>
  );
};
