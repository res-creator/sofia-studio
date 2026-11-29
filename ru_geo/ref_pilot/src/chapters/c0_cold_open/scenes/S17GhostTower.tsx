import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TowerModel, GhostTower } from "../../../lib/three/TowerModel";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { StudioEnv, GLSetup } from "../../../lib/three/env";
import { CameraRig, Cam, project } from "../../../lib/three/CameraRig";
import { TechBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { Bracket, LimeNumber, OutlineGlyphs } from "../../../lib/Type";
import { ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * 0.17 + 0.18 (one continuous Г4 plan): white Burj model; a dashed "ghost" tower rises next to it, taller;
 * bracket on the right, «1 км» typed in lime. At 0.18 («…и дальше.») the bracket stretches higher, «1 км» slides
 * down, an outline «?» pops above, camera tilts up fast (0.5 s).
 */
export const S17GhostTower: React.FC = () => {
  const f = useCurrentFrame();
  const B = 42; // start of 0.18 «…и дальше.» inside this plan (film 30.4 s)
  const rise = interpolate(f, [0, 20], [0, 1], { ...clamp, easing: ease.inOut });
  const tilt = interpolate(f, [B, B + 15], [0, 1], { ...clamp, easing: ease.inOut });
  const pull = interpolate(f, [0, 75], [0, 1], clamp);
  const cam: Cam = { pos: [0.3, 4.4 + tilt * 2.2, 18.6 + pull * 1.2], target: [0.3, 5.0 + tilt * 2.6, 0], fov: 34 };
  const ghostH = 10.0; // 1 km at 828 m ↔ 8.28 units
  const bx = 2.75;
  const yTopWorld = interpolate(tilt, [0, 1], [ghostH, 11.6]);
  const pb = project([bx, 0, 0], cam), pt = project([bx, yTopWorld, 0], cam);
  const labelY = interpolate(tilt, [0, 1], [(pb.y + project([bx, ghostH, 0], cam).y) / 2, project([bx, 3.2, 0], cam).y]);
  const q = project([bx - 0.2, 12.35, 0], cam);
  return (
    <AbsoluteFill>
      <TechBackground drift={[0, tilt * 60]} seed={17} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={0.95} />
        <StudioEnv intensity={0.8} />
        <directionalLight position={[-6, 10, 8]} intensity={3.2} color="#fff4e8" />
        <directionalLight position={[7, 4, -6]} intensity={2.6} color="#9fc6ff" />
        <directionalLight position={[4, 2, 9]} intensity={0.6} color="#cfe0ff" />
        <ambientLight intensity={0.2} color="#9db4d6" />
        <TowerModel position={[-1.4, 0, 0]} rotationY={0.5 + pull * 0.12} />
        <GroundShadow position={[-1.4, 0.01, 0]} size={[4.5, 3]} opacity={0.75} />
        <GhostTower position={[1.2, 0, 0]} rotationY={0.5 + pull * 0.12} height={ghostH} reveal={rise} opacity={Math.min(1, rise * 3)} />
      </ThreeCanvas>
      {f >= 8 && <Bracket x={pt.x + 0} yTop={pt.y} yBottom={pb.y} start={8} tick={30} />}
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${pb.x + 26}px, ${labelY + 40}px)` }}>
        <LimeNumber text="1 км" size={92} start={18} />
      </div>
      {f >= B + 6 && <OutlineGlyphs text="?" size={300} x={q.x} y={q.y} start={B + 6} seed="q" />}
      <Vignette strength={0.35} />
      <Grain id="s17" />
    </AbsoluteFill>
  );
};
