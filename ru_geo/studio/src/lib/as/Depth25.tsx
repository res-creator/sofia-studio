// as copy of lib/fb/b/Depth25.tsx — 2.5D photo WITHOUT WebGL. lib/DepthPhoto (ThreeCanvas) renders black with the current headless Chromium here
// (also A's shots), so this splits the photo into depth layers (tools/as/layers.py → <name>_L0.jpg background with near parts
// inpainted, <name>_L1.png, <name>_L2.png nearer RGBA cut-outs) and moves them at different rates: real parallax, ~0.3 s/frame.
//   <Depth25 name="img/fb/c4_row" push={0.08} slide={40}> …overlay pinned to the BACKGROUND layer… </Depth25>
// push = extra scale of the far layer over the shot (near layers get more), slide = px the far layer drifts (near layers drift more).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "../theme";

export const Depth25: React.FC<{ name: string; layers?: number; push?: number; slide?: number; lift?: number; base?: number; gain?: number; darken?: string;
  children?: React.ReactNode; origin?: string }> = ({ name, layers = 3, push = 0.07, slide = 30, lift = 0, base = 1.08, gain = 0.9, darken, children, origin = "50% 50%" }) => {
  const f = useCurrentFrame(); const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { extrapolateRight: "clamp", easing: ease.inOut });
  const tf = (k: number) => {
    const g = 1 + gain * k;
    return `translate(${-slide * p * g}px, ${-lift * p * g}px) scale(${base * (1 + push * p * g)})`;
  };
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      {Array.from({ length: layers }, (_, k) => (
        <AbsoluteFill key={k} style={{ transform: tf(k), transformOrigin: origin }}>
          <Img src={staticFile(`${name}_L${k}.${k === 0 ? "jpg" : "png"}`)} style={{ width: 1920, height: 1080 }} />
        </AbsoluteFill>
      ))}
      {darken && <AbsoluteFill style={{ background: darken, mixBlendMode: "multiply" }} />}
      {children && <AbsoluteFill style={{ transform: tf(0), transformOrigin: origin }}>{children}</AbsoluteFill>}
    </AbsoluteFill>
  );
};
