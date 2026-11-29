import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill } from "remotion";
import { CameraRig, type Cam } from "../three/CameraRig";
import { GLSetup } from "../three/env";
import { MicroBackdrop } from "./MicroScene";

/**
 * Two-layer micro-world stage = cheap, convincing depth of field under software WebGL:
 *   back  canvas: fluid backdrop + far objects, CSS-blurred (`backBlur` px) → out-of-focus background
 *   front canvas: transparent, in-focus objects + bokeh floaters (which defocus themselves by distance)
 * Both layers share one camera `cam`. `overlay` = 2D HUD/labels drawn on top (use project() with the same cam).
 * `smear` (px) adds directional motion blur to both layers for fast camera moves.
 */
export const MicroStage: React.FC<{
  cam: Cam; t: number; back?: React.ReactNode; front?: React.ReactNode; overlay?: React.ReactNode; backBlur?: number; caustic?: number; warm?: number;
  palette?: { deep?: string; fluid?: string; haze?: string }; shift?: [number, number]; smear?: { amount: number; angle: number }; exposure?: number;
}> = ({ cam, t, back, front, overlay, backBlur = 5, caustic = 1, warm = 1, palette = {}, shift, smear, exposure = 1 }) => {
  const sm = smear && smear.amount > 0.5 ? smear : null;
  const smearStyle = sm ? { filter: `url(#microsmear)` } : {};
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      {sm && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id="microsmear" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation={`${sm.amount * Math.abs(Math.cos(sm.angle))} ${sm.amount * Math.abs(Math.sin(sm.angle))}`} />
          </filter>
        </svg>
      )}
      <AbsoluteFill style={{ filter: backBlur > 0.3 ? `blur(${backBlur}px)` : undefined, transform: "scale(1.02)", ...smearStyle }}>
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: false }}>
          <CameraRig {...cam} near={0.05} far={400} />
          <GLSetup exposure={exposure} />
          <MicroBackdrop t={t} caustic={caustic} warm={warm} shift={shift ?? [cam.pos[0] * 0.02, cam.pos[1] * 0.02]} {...palette} />
          {back}
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill style={smearStyle}>
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
          <CameraRig {...cam} near={0.05} far={400} />
          <GLSetup exposure={exposure} />
          {front}
        </ThreeCanvas>
      </AbsoluteFill>
      {overlay}
    </AbsoluteFill>
  );
};
