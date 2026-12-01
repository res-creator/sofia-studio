// as grades (copy of the idea of lib/fb/Grade.tsx with own looks). Wrap a whole shot; neutral overlays (type, plates) go in `top`.
//   campus: cool modern daylight · night: warm lamp in a dark room · screen: neutral (2D token world) · city: dusk teal/orange · paper: warm desk
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";

export type AsLook = "campus" | "night" | "screen" | "city" | "paper";
const F: Record<AsLook, string> = {
  campus: "contrast(1.05) saturate(1.0) brightness(1.02)",
  night: "contrast(1.08) saturate(0.95) brightness(0.96)",
  screen: "none",
  city: "contrast(1.07) saturate(1.08)",
  paper: "contrast(1.05) saturate(1.04)",
};
const T: Record<AsLook, { hi: string; lo: string; vig: number }> = {
  campus: { hi: "rgba(200,235,255,0.08)", lo: "rgba(5,20,30,0.14)", vig: 0.25 },
  night: { hi: "rgba(255,190,120,0.10)", lo: "rgba(5,10,25,0.24)", vig: 0.4 },
  screen: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0.42 },
  city: { hi: "rgba(255,170,100,0.08)", lo: "rgba(0,25,40,0.22)", vig: 0.32 },
  paper: { hi: "rgba(255,205,150,0.10)", lo: "rgba(40,20,5,0.16)", vig: 0.3 },
};
export const AsGrade: React.FC<{ look: AsLook; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ look, children, top, id }) => {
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
/** Screen-world background: deep graphite-teal with a faint teal bloom and a barely visible grid (VISUAL_STANDARD «синяя тех-подложка» feel). */
export const ScreenBg: React.FC<{ glow?: [number, number]; grid?: boolean }> = ({ glow = [50, 45], grid = true }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at ${glow[0]}% ${glow[1]}%, #16303A 0%, #0B141B 48%, #05090D 82%, #020406 100%)` }}>
    {grid && <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(63,224,208,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(63,224,208,.045) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />}
  </AbsoluteFill>
);
