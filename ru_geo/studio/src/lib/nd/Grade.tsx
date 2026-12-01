// nd grades (copy of lib/nh/Grade.tsx with own looks). Wrap a whole shot; neutral overlays (type, plates) go in `top`.
//   night: laptop at night, cool blue + warm screen · office: cool neutral offices/crowds · work: warm workshop/warehouse · paper: desk/documents · ad: neutral (2D world)
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";

export type NdLook = "night" | "office" | "work" | "paper" | "ad";
const F: Record<NdLook, string> = {
  night: "contrast(1.06) saturate(0.95) brightness(0.96)",
  office: "contrast(1.05) saturate(0.92)",
  work: "contrast(1.06) saturate(1.02)",
  paper: "contrast(1.04) saturate(0.96)",
  ad: "none",
};
const T: Record<NdLook, { hi: string; lo: string; vig: number }> = {
  night: { hi: "rgba(120,170,255,0.06)", lo: "rgba(4,10,25,0.24)", vig: 0.38 },
  office: { hi: "rgba(190,215,240,0.06)", lo: "rgba(8,14,22,0.16)", vig: 0.30 },
  work: { hi: "rgba(255,190,120,0.08)", lo: "rgba(25,14,6,0.18)", vig: 0.32 },
  paper: { hi: "rgba(255,230,190,0.06)", lo: "rgba(30,22,12,0.12)", vig: 0.26 },
  ad: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0.40 },
};
export const NdGrade: React.FC<{ look: NdLook; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ look, children, top, id }) => {
  const t = T[look];
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ filter: F[look] }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: t.hi, mixBlendMode: "soft-light", pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${t.lo}, rgba(0,0,0,0) 50%, ${t.lo})`, mixBlendMode: "multiply", pointerEvents: "none" }} />
      <Vignette strength={t.vig} />
      <Grain id={id} opacity={0.03} />
      {top}
    </AbsoluteFill>
  );
};
/** AD-world background: cool slate (VISUAL_STANDARD «графит», cooler) with a soft bloom and a barely visible grid. */
export const NdBg: React.FC<{ glow?: [number, number]; grid?: boolean }> = ({ glow = [50, 45], grid = true }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at ${glow[0]}% ${glow[1]}%, #2E3743 0%, #19202A 48%, #0B0F14 82%, #030507 100%)` }}>
    {grid && <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(150,190,240,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(150,190,240,.035) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />}
  </AbsoluteFill>
);
/** Multiply layer to darken footage under graphics (NOT a CSS filter on <Footage>: that would also hit graphics inside it). */
export const Darken: React.FC<{ a?: number; side?: "left" | "right" | "bottom" | "all" }> = ({ a = 0.6, side = "all" }) => (
  <AbsoluteFill style={{ background: side === "all" ? `rgba(6,6,8,${a})` : side === "bottom" ? `linear-gradient(0deg, rgba(6,6,8,${a}) 0%, rgba(6,6,8,${a * 0.5}) 35%, rgba(0,0,0,0) 65%)`
    : `linear-gradient(${side === "right" ? 270 : 90}deg, rgba(6,6,8,${a}) 0%, rgba(6,6,8,${a * 0.6}) 40%, rgba(0,0,0,0) 70%)` }} />
);
