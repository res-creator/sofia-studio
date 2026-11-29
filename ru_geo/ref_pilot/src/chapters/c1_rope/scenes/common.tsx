import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate } from "remotion";
import { StudioEnv, GLSetup } from "../../../lib/three/env";
import { CameraRig, Cam } from "../../../lib/three/CameraRig";
import { TechBackground, GraphiteBackground, StudioBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { MotionSmear } from "../../../lib/Transitions";
import { ease } from "../../../lib/theme";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** eased 0..1 between frames a and b */
export const ramp = (f: number, a: number, b: number, e: (t: number) => number = ease.inOut) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: e });

/** Key/rim/ambient rig of the channel (§5): soft key top-left warm, cool rim back-right. */
export const Lights: React.FC<{ k?: number; studio?: boolean }> = ({ k = 1, studio = false }) => (
  <>
    <directionalLight position={[-5, 9, 6]} intensity={(studio ? 2.0 : 2.4) * k} color={studio ? "#ffffff" : "#fff1dc"} />
    <directionalLight position={[6, 2, -5]} intensity={(studio ? 1.0 : 1.7) * k} color={studio ? "#dfeaff" : "#a9cdff"} />
    <ambientLight intensity={studio ? 0.5 : 0.35} color={studio ? "#ffffff" : "#7d9cc4"} />
  </>
);

/**
 * One 3D shot on a background: bg (tech | graphite | studio) + canvas with camera/env/lights + 2D overlay.
 * `smear` = vertical/horizontal motion blur amount (px) for fast camera moves.
 */
export const Stage: React.FC<{
  cam: Cam; bg?: "tech" | "graphite" | "studio" | "none"; children: React.ReactNode; overlay?: React.ReactNode; underlay?: React.ReactNode; seed?: number; drift?: [number, number];
  exposure?: number; env?: number; room?: "softbox" | "room"; smear?: number; smearAxis?: "x" | "y"; id: string; vignette?: number; clipping?: boolean; fog?: [string, number, number];
  lights?: boolean; studioLights?: boolean;
}> = ({ cam, bg = "tech", children, overlay, underlay, seed = 1, drift = [0, 0], exposure = 0.95, env = 1, room = "softbox", smear = 0, smearAxis = "y", id, vignette, clipping = false, fog, lights = true, studioLights = false }) => {
  const canvas = (
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true, localClippingEnabled: clipping } as any} style={{ position: "absolute", inset: 0 }}>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} clipping={clipping} />
      <StudioEnv intensity={env} room={room} />
      {fog && <fog attach="fog" args={fog} />}
      {lights && <Lights studio={studioLights || bg === "studio"} />}
      {children}
    </ThreeCanvas>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {bg === "tech" && <TechBackground seed={seed} drift={drift} />}
      {bg === "graphite" && <GraphiteBackground />}
      {bg === "studio" && <StudioBackground />}
      {underlay}
      {smear > 0.4 ? <MotionSmear amount={smear} axis={smearAxis} id={`${id}sm`}>{canvas}</MotionSmear> : canvas}
      {overlay}
      <Vignette strength={vignette ?? (bg === "studio" ? 0.12 : bg === "graphite" ? 0.45 : 0.4)} />
      <Grain id={id} opacity={bg === "studio" ? 0.022 : 0.035} />
    </AbsoluteFill>
  );
};
