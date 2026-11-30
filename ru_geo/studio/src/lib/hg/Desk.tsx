// World 3 «Стол»: warm wood desk under a lamp, as a 2.5D plane in CSS perspective (cheap, consistent with the 3D desk in Doc3D).
// Children are laid ON the desk (same perspective transform: cards lie flat, shadows fall on the wood); `top` stays screen-flat.
//   <Desk tilt={38} push={[1, 1.06]}> <PersonaCard .../> </Desk>
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Vignette } from "../Backgrounds";
import { HG, clamp } from "./theme";

export const Desk: React.FC<{ children?: React.ReactNode; top?: React.ReactNode; tilt?: number; push?: [number, number]; pan?: [[number, number], [number, number]]; rotZ?: [number, number]; lamp?: [number, number]; id?: string; dim?: number }> = ({
  children, top, tilt = 36, push = [1, 1.05], pan = [[0, 0], [0, 0]], rotZ = [0, 0], lamp = [38, 30], id = "desk", dim = 0,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const s = push[0] + (push[1] - push[0]) * p;
  const px = pan[0][0] + (pan[1][0] - pan[0][0]) * p, py = pan[0][1] + (pan[1][1] - pan[0][1]) * p;
  const rz = rotZ[0] + (rotZ[1] - rotZ[0]) * p;
  return (
    <AbsoluteFill style={{ background: "#1a120b", overflow: "hidden" }}>
      <AbsoluteFill style={{ perspective: 1800, perspectiveOrigin: "50% 20%" }}>
        <div style={{ position: "absolute", left: -560, top: -420, width: 3040, height: 1920, transformOrigin: "50% 50%",
          transform: `translate(${px}px, ${py}px) scale(${s}) rotateX(${tilt}deg) rotateZ(${rz}deg)` }}>
          <Img src={staticFile("hg/tex/wood_diff.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.9) brightness(0.92) contrast(1.05)" }} />
          <div style={{ position: "absolute", left: 560, top: 420, width: 1920, height: 1080 }}>{children}</div>
        </div>
      </AbsoluteFill>
      {/* lamp pool + warm falloff */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 55% 60% at ${lamp[0]}% ${lamp[1]}%, ${HG.lamp} 0%, rgba(0,0,0,0) 60%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 90% at ${lamp[0]}% ${lamp[1] + 10}%, rgba(0,0,0,0) 35%, rgba(10,5,0,.62) 100%)` }} />
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(0,0,0,${dim})` }} />}
      <Vignette strength={0.3} />
      <Grain id={id} opacity={0.03} />
      {top}
    </AbsoluteFill>
  );
};
