// Editor pass (Nov 30 2026): hides a real brand mark in stock footage (watch dial, tractor badge) with a soft-edged blur that
// follows keyframes. keys = [frame, cx, cy, w, h, rotDeg][] in shot-local frames / 1920×1080 px; linear between keys, hidden outside.
// Put it INSIDE the shot's BtGrade children, right after <Footage>, so the grade lies on top and the patch reads as lens softness.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type BlurKey = [number, number, number, number, number, number];
export const BrandBlur: React.FC<{ keys: BlurKey[]; blur?: number; tint?: string }> = ({ keys, blur = 16, tint = "rgba(0,0,0,0)" }) => {
  const f = useCurrentFrame();
  if (f < keys[0][0] || f > keys[keys.length - 1][0]) return null;
  const fr = keys.map((k) => k[0]);
  const v = (i: number) => (keys.length === 1 ? keys[0][i] : interpolate(f, fr, keys.map((k) => k[i])));
  const cx = v(1), cy = v(2), w = v(3), h = v(4), r = v(5);
  const mask = "radial-gradient(ellipse at center, #000 55%, transparent 100%)";
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, transform: `rotate(${r}deg)`, borderRadius: "50%",
      backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`, background: tint, maskImage: mask, WebkitMaskImage: mask, pointerEvents: "none" }} />
  );
};
