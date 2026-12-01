// nh grades (copy of the idea of lib/as/Grade.tsx with own looks). Wrap a whole shot; neutral overlays (type, plates) go in `top`.
//   dusk: blue-hour Japan, warm window lights · home: warm interior lamp · paper: warm desk/documents · tree: neutral (2D world) · temple: muted green-grey
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";

export type NhLook = "dusk" | "home" | "paper" | "tree" | "temple";
const F: Record<NhLook, string> = {
  dusk: "contrast(1.06) saturate(0.98) brightness(0.98)",
  home: "contrast(1.05) saturate(1.02)",
  paper: "contrast(1.04) saturate(0.98)",
  tree: "none",
  temple: "contrast(1.04) saturate(0.85) brightness(0.98)",
};
const T: Record<NhLook, { hi: string; lo: string; vig: number }> = {
  dusk: { hi: "rgba(255,180,110,0.07)", lo: "rgba(5,15,35,0.22)", vig: 0.36 },
  home: { hi: "rgba(255,190,120,0.10)", lo: "rgba(25,12,5,0.18)", vig: 0.34 },
  paper: { hi: "rgba(255,215,160,0.08)", lo: "rgba(40,22,8,0.14)", vig: 0.28 },
  tree: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0.42 },
  temple: { hi: "rgba(200,230,200,0.06)", lo: "rgba(8,18,14,0.2)", vig: 0.34 },
};
export const NhGrade: React.FC<{ look: NhLook; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ look, children, top, id }) => {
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
/** Tree-world background: warm graphite (VISUAL_STANDARD «графит») with a soft amber bloom and a barely visible paper fibre grid. */
export const NhBg: React.FC<{ glow?: [number, number]; grid?: boolean }> = ({ glow = [50, 45], grid = true }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at ${glow[0]}% ${glow[1]}%, #3A332B 0%, #1F1B16 48%, #0E0C0A 82%, #040302 100%)` }}>
    {grid && <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(242,182,90,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(242,182,90,.035) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />}
  </AbsoluteFill>
);
/** Multiply layer to darken footage under graphics (NOT a CSS filter on <Footage>: that would also hit graphics inside it). */
export const Darken: React.FC<{ a?: number; side?: "left" | "right" | "bottom" | "all" }> = ({ a = 0.6, side = "all" }) => (
  <AbsoluteFill style={{ background: side === "all" ? `rgba(6,6,8,${a})` : side === "bottom" ? `linear-gradient(0deg, rgba(6,6,8,${a}) 0%, rgba(6,6,8,${a * 0.5}) 35%, rgba(0,0,0,0) 65%)`
    : `linear-gradient(${side === "right" ? 270 : 90}deg, rgba(6,6,8,${a}) 0%, rgba(6,6,8,${a * 0.6}) 40%, rgba(0,0,0,0) 70%)` }} />
);
