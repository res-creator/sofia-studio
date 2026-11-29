import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MotionSmear } from "../../../lib/Transitions";
import { SteelRope, SteelRopeLite } from "../../../lib/three/SteelRope";
import { Shaft } from "../../../lib/three/Shaft";
import { StudioEnv, GLSetup } from "../../../lib/three/env";
import { CameraRig } from "../../../lib/three/CameraRig";
import { TechBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * 0.01 Г1 + П3: extreme macro of the twisted wires (frame-filling highlights), then a fast 1.2 s pull-back:
 * the rope turns out to hang down an endless dark shaft; then the camera slowly sinks along it.
 */
export const RopeShaftWorld: React.FC<{ frame: number }> = ({ frame }) => {
  const pull = interpolate(frame, [16, 52], [0, 1], { ...clamp, easing: ease.inOut });
  const sink = interpolate(frame, [40, 75], [0, 1], clamp);
  // macro: 0.55 units off the rope surface, looking straight at it -> high in the shaft, looking down along the rope
  const lerp = (a: number, b: number) => a + (b - a) * pull;
  const creep = interpolate(frame, [0, 16], [0, 0.35], clamp); // slow drift along the wires while in macro
  const pos: [number, number, number] = [lerp(0.2, 2.2), lerp(3 + creep, 16) - sink * 5, lerp(1.95, 3.2)];
  const target: [number, number, number] = [lerp(0, 0.2), lerp(3 + creep, -90) - sink * 5, lerp(0, 0.3)];
  return (
    <>
      <CameraRig pos={pos} target={target} fov={lerp(26, 52)} roll={lerp(0.1, -0.04)} />
      <GLSetup exposure={0.82} />
      <StudioEnv intensity={0.9} />
      <fog attach="fog" args={["#03101B", 10, 95]} />
      <directionalLight position={[-5, 9, 6]} intensity={2.2} color="#fff1dc" />
      <directionalLight position={[6, 1, -5]} intensity={1.4} color="#a9cdff" />
      <ambientLight intensity={0.55} color="#7d9cc4" />
      <hemisphereLight args={["#9fc3ff", "#0a0f18", 0.6]} />
      <SteelRope periods={6} lay={6} y0={-6} color="#9aa2aa" roughness={0.36} tubular={110} radial={12} />
      <SteelRopeLite periods={64} lay={6} y0={-390} color="#9ea6ae" roughness={0.32} />
      <Shaft half={11} top={40} bottom={-400} rib={6} lampEvery={10} lampGlow={1.4} />
    </>
  );
};

export const S01RopePullback: React.FC = () => {
  const f = useCurrentFrame();
  // camera speed -> vertical smear (cheap 2D motion blur; the move is mostly a downward tilt)
  const smear = interpolate(f, [18, 28, 40, 52], [0, 16, 9, 0], clamp);
  const world = (
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
      <RopeShaftWorld frame={f} />
    </ThreeCanvas>
  );
  return (
    <AbsoluteFill>
      <TechBackground />
      <MotionSmear amount={smear} axis="y" id="s01smear">{world}</MotionSmear>
      <Vignette strength={0.45} />
      <Grain id="s01" />
    </AbsoluteFill>
  );
};
