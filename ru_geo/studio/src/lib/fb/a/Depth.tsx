// Builder A 2.5D: a real photo split into depth bands (monocular depth via tools/depth.py → <name>_L1.png / _L2.png = nearer bands,
// RGBA, feathered) and moved as 2D layers: far plate slow, near bands faster (push + slide) = parallax without WebGL (deterministic,
// never a black first frame, ~0.5 s/frame). `children` ride with the middle band so nodes pinned on people stay on them.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "../theme";

export const Depth: React.FC<{ src: string; depth?: string; amount?: number; push?: number; slide?: number; fov?: number; children?: React.ReactNode }> = ({
  src, amount = 0.3, push = 0.22, slide = 0.06, children,
}) => {
  const f = useCurrentFrame(); const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { extrapolateRight: "clamp", easing: ease.inOut });
  const base = src.replace(/\.jpg$/, "");
  const k = amount / 0.3;
  // per band: [scale gain, x shift px]
  const band = (i: number) => {
    const g = [0.35, 0.75, 1.15][i];
    const s = 1.04 + push * 0.32 * g * p * k;
    const x = -slide * 900 * g * p * k;
    return { transform: `translate(${x}px, 0px) scale(${s})`, transformOrigin: "50% 55%" } as React.CSSProperties;
  };
  const img: React.CSSProperties = { position: "absolute", inset: 0, width: 1920, height: 1080, objectFit: "cover" };
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={band(0)}><Img src={staticFile(src)} style={img} /></AbsoluteFill>
      <AbsoluteFill style={band(1)}><Img src={staticFile(`${base}_L1.png`)} style={img} /></AbsoluteFill>
      <AbsoluteFill style={band(2)}><Img src={staticFile(`${base}_L2.png`)} style={img} /></AbsoluteFill>
      <AbsoluteFill style={band(1)}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
