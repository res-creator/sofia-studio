import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ScalesModel, RopeCoil, MiniCabin } from "../../../lib/three/Scales";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { StudioEnv, GLSetup } from "../../../lib/three/env";
import { CameraRig, Cam } from "../../../lib/three/CameraRig";
import { StudioBackground, Grain } from "../../../lib/Backgrounds";
import { ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// coil grows in three jerks; on the third the right pan clanks down (ease-out-elastic, 1 s)
const JUMPS = [14, 38, 62];
const elastic = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1);

/** 0.12 «…тяжелее всего остального.» — Г17 scales in the light studio: cabin with people vs a growing coil of rope. */
export const S12Scales: React.FC = () => {
  const f = useCurrentFrame();
  const turns = 1.2 + JUMPS.reduce((a, t0, i) => a + [1.6, 2.2, 3.2][i] * interpolate(f, [t0, t0 + 5], [0, 1], { ...clamp, easing: ease.back }), 0);
  // beam: starts tipped left (cabin heavier), each jump levels it a bit, the 3rd tips it right
  const t1 = interpolate(f, [JUMPS[0], JUMPS[0] + 8], [0, 1], { ...clamp, easing: ease.out });
  const t2 = interpolate(f, [JUMPS[1], JUMPS[1] + 8], [0, 1], { ...clamp, easing: ease.out });
  const t3 = elastic(interpolate(f, [JUMPS[2], JUMPS[2] + 30], [0, 1], clamp));
  const tilt = -0.2 + 0.07 * t1 + 0.08 * t2 + 0.33 * t3; // + = right pan down
  const push = interpolate(f, [0, 99], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [0, 2.9, 9.0 - push * 0.5], target: [0, 1.95, 0], fov: 34 };
  return (
    <AbsoluteFill>
      <StudioBackground />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={1.05} />
        <StudioEnv intensity={1.0} room="room" />
        <directionalLight position={[-5, 9, 6]} intensity={2.0} color="#ffffff" />
        <directionalLight position={[6, 3, -5]} intensity={1.0} color="#dfeaff" />
        <ambientLight intensity={0.5} />
        <group position={[0, -0.2, 0]}>
          <ScalesModel tilt={tilt}
            left={<MiniCabin scale={0.92} />}
            right={<group position={[0, 0, 0]}><RopeCoil turns={turns} radius={0.62} tube={0.09} /></group>} />
          <GroundShadow position={[0, 0.0, 0]} size={[3.6, 2.2]} opacity={0.35} />
          <GroundShadow position={[-2.2, 0.0, 0]} size={[3.2, 1.6]} opacity={0.18} />
          <GroundShadow position={[2.2, 0.0, 0]} size={[3.2, 1.6]} opacity={0.18} />
        </group>
      </ThreeCanvas>
      <Grain id="s12" opacity={0.025} />
    </AbsoluteFill>
  );
};
