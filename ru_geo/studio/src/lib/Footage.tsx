import { AbsoluteFill, Easing, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Vignette } from "./Backgrounds";
import { SourceCredit } from "./Type";

/**
 * Р3 real footage plate. Files are pre-graded by tools/prep_footage.sh. Camera moves are applied here:
 * push-in (scale from→to), pan (px), tilt. `children` render inside the same transform, so overlays
 * placed "in the scene" (Word3D, pins) move with the plate.
 */
export const Footage: React.FC<{
  src: string; scale?: [number, number]; pan?: [[number, number], [number, number]]; rate?: number; startFrom?: number;
  credit?: string; vignette?: number; children?: React.ReactNode; overlay?: React.ReactNode; easing?: (t: number) => number; filter?: string;
  shake?: number;
}> = ({ src, scale = [1, 1.05], pan = [[0, 0], [0, 0]], rate = 1, startFrom = 0, credit, vignette = 0.15, children, overlay,
  easing = Easing.bezier(0.45, 0, 0.55, 1), filter, shake = 0 }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
  const s = scale[0] + (scale[1] - scale[0]) * p;
  const px = pan[0][0] + (pan[1][0] - pan[0][0]) * p + (shake ? Math.sin(f * 2.3) * shake : 0);
  const py = pan[0][1] + (pan[1][1] - pan[0][1]) * p + (shake ? Math.cos(f * 3.1) * shake : 0);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `translate(${px}px, ${py}px) scale(${s})`, transformOrigin: "50% 50%", filter }}>
        <OffthreadVideo src={staticFile(`footage/${src}`)} playbackRate={rate} startFrom={startFrom} muted style={{ width: 1920, height: 1080 }} />
        {children}
      </AbsoluteFill>
      {overlay}
      {vignette > 0 && <Vignette strength={vignette} />}
      {credit && <SourceCredit text={credit} />}
    </AbsoluteFill>
  );
};

/** Still photo plate with the same camera controls (used only where no footage exists). */
export const Plate: React.FC<{ src: string; scale?: [number, number]; pan?: [[number, number], [number, number]]; children?: React.ReactNode; credit?: string; filter?: string }> = ({
  src, scale = [1.02, 1.08], pan = [[0, 0], [0, 0]], children, credit, filter,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.55, 1) });
  const s = scale[0] + (scale[1] - scale[0]) * p;
  const px = pan[0][0] + (pan[1][0] - pan[0][0]) * p, py = pan[0][1] + (pan[1][1] - pan[0][1]) * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `translate(${px}px, ${py}px) scale(${s})`, filter }}>
        <img src={staticFile(src)} style={{ width: 1920, height: 1080, objectFit: "cover" }} />
        {children}
      </AbsoluteFill>
      <Vignette strength={0.15} />
      {credit && <SourceCredit text={credit} />}
    </AbsoluteFill>
  );
};
