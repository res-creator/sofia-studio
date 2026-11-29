import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TechBackground, GraphiteBackground, Grain, Vignette } from "../Backgrounds";
import { StudioEnv, GLSetup } from "../three/env";
import { CameraRig, Cam } from "../three/CameraRig";
import { ease } from "../theme";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export type V3 = [number, number, number];

/** interpolate with clamp + easing (default inOut) — the one-liner every scene uses. */
export const io = (f: number, a: number[], b: number[], e: (t: number) => number = ease.inOut) =>
  interpolate(f, a, b, { ...clamp, easing: e });

/** Lerp between two vectors. */
export const lv = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/**
 * Agent-C 3D stage: СИН (or ГРАФ) background, one ThreeCanvas with the channel's light rig (key top-left warm,
 * cold rim back-right, weak ambient; §5), soft-box reflections, then 2D overlays, vignette and grain.
 * `shake` adds a small camera-independent jitter of the whole frame (for "качался слишком сильно").
 */
export const Stage: React.FC<{
  cam: Cam; children?: React.ReactNode; overlay?: React.ReactNode; bg?: "tech" | "graphite" | "none"; seed?: number;
  exposure?: number; env?: number; key?: number; rim?: number; clipping?: boolean; vignette?: number; drift?: [number, number]; shake?: number; id?: string;
}> = ({ cam, children, overlay, bg = "tech", seed = 3, exposure = 0.95, env = 0.8, key = 3.0, rim = 2.4, clipping = false, vignette = 0.35, drift, shake = 0, id = "c" }) => {
  const f = useCurrentFrame();
  const sx = shake ? Math.sin(f * 1.9) * shake + Math.sin(f * 4.3) * shake * 0.4 : 0;
  const sy = shake ? Math.cos(f * 2.6) * shake * 0.6 : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {bg === "tech" && <TechBackground seed={seed} drift={drift} />}
      {bg === "graphite" && <GraphiteBackground />}
      <AbsoluteFill style={{ transform: shake ? `translate(${sx}px, ${sy}px)` : undefined }}>
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
          <CameraRig {...cam} />
          <GLSetup exposure={exposure} clipping={clipping} />
          <StudioEnv intensity={env} />
          <directionalLight position={[-6, 10, 8]} intensity={key} color="#fff4e8" />
          <directionalLight position={[7, 4, -6]} intensity={rim} color="#9fc6ff" />
          <ambientLight intensity={0.25} color="#9db4d6" />
          {children}
        </ThreeCanvas>
        {overlay}
      </AbsoluteFill>
      <Vignette strength={vignette} />
      <Grain id={id} />
    </AbsoluteFill>
  );
};

/** White pill label used by agent C (dark text) — re-export of lib Pill with crimson/teal dots is in Type.tsx. */
export const Check: React.FC<{ x: number; y: number; start: number; size?: number; color?: string }> = ({ x, y, start, size = 120, color = "#0CB5B4" }) => {
  const f = useCurrentFrame();
  const k = io(f, [start, start + 8], [0, 1], ease.back);
  const d = io(f, [start + 2, start + 12], [0, 1], ease.out);
  if (k <= 0) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, transform: `scale(${k})`, overflow: "visible" }}>
      <circle cx="50" cy="50" r="46" fill={color} stroke="#fff" strokeWidth="5" style={{ filter: "drop-shadow(0 6px 14px rgba(0,0,0,.55))" }} />
      <path d="M28 52 L44 67 L73 35" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="70" strokeDashoffset={70 * (1 - d)} />
    </svg>
  );
};
