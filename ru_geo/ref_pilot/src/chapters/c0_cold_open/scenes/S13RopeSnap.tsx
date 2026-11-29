import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SteelRope } from "../../../lib/three/SteelRope";
import { SparksOverlay } from "../../../lib/SparksOverlay";
import { StudioEnv, GLSetup } from "../../../lib/three/env";
import { CameraRig } from "../../../lib/three/CameraRig";
import { TechBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// three outer wires facing the camera snap one after another (0.15 s apart), sparks, then the frame freezes.
const BREAKS = [
  { strand: 1, wire: 9, at: 0.15, t0: 5 },
  { strand: 1, wire: 10, at: -0.25, t0: 10 },
  { strand: 2, wire: 9, at: 0.45, t0: 15 },
];
const FREEZE = 22; // «кадр замирает»

export const S13RopeSnap: React.FC = () => {
  const real = useCurrentFrame();
  const f = Math.min(real, FREEZE);
  const shake = (k: number) => BREAKS.reduce((a, b) => a + Math.max(0, 1 - (f - b.t0) / 6) * (f >= b.t0 ? 1 : 0), 0) * k;
  const sx = Math.sin(f * 3.7) * shake(0.05), sy = Math.cos(f * 4.3) * shake(0.05);
  const push = interpolate(real, [0, 39], [0, 1], { ...clamp, easing: ease.out });
  const broken = BREAKS.map((b) => ({ strand: b.strand, wire: b.wire, at: b.at, open: interpolate(f, [b.t0, b.t0 + 5], [0, 1], { ...clamp, easing: ease.back }) }))
    .filter((b) => b.open > 0);
  const cam = { pos: [0.9 + sx, 0.2 + sy, 3.9 - push * 0.35] as [number, number, number], target: [0, 0.1, 0] as [number, number, number], fov: 30, roll: 0.06 };
  return (
    <AbsoluteFill>
      <TechBackground lineOpacity={0.08} seed={13} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={0.85} />
        <StudioEnv intensity={1} />
        <directionalLight position={[-5, 6, 6]} intensity={2.2} color="#fff1dc" />
        <directionalLight position={[6, 1, -5]} intensity={1.8} color="#a9cdff" />
        <ambientLight intensity={0.3} color="#7d9cc4" />
        <group rotation={[0, 0, 0.0]}>
          <SteelRope periods={2} lay={6} y0={-6} color="#9aa2aa" roughness={0.36} tubular={150} radial={12} broken={broken} />
        </group>
        {/* hot glow at the break points */}
        {BREAKS.map((b, i) => {
          const a = (b.strand / 6) * Math.PI * 2 + (b.at / 6) * Math.PI * 2;
          const k = f >= b.t0 ? Math.max(0, 1 - (f - b.t0) / 10) : 0;
          return k > 0 ? <pointLight key={i} position={[Math.cos(a) * 1.3, b.at, Math.sin(a) * 1.3]} color="#ffb060" intensity={8 * k} distance={3} /> : null;
        })}
      </ThreeCanvas>
      {BREAKS.map((b, i) => {
        const a = (b.strand / 6) * Math.PI * 2 + (b.at / 6) * Math.PI * 2;
        return <SparksOverlay key={i} origin={[Math.cos(a) * 0.95, b.at, Math.sin(a) * 0.95]} dir={[Math.cos(a), 0.15, Math.sin(a)]} t={(f - b.t0) / 30} cam={cam} seed={`s${i}`} />;
      })}
      <Vignette strength={0.5} />
      {/* freeze: slight cool desaturation as the moment hangs */}
      <AbsoluteFill style={{ background: "rgba(180,215,255,1)", mixBlendMode: "soft-light", opacity: real >= FREEZE ? 0.35 : 0 }} />
      <Grain id="s13" />
    </AbsoluteFill>
  );
};
