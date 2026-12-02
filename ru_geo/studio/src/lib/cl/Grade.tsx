// cl grades (copy of lib/io/Grade.tsx with own looks). Wrap a whole shot; type and plates go in `top`.
//   ui: 2D world · store: checkout/shops (neutral warm fluorescent) · nordic: Sweden/Norway (cool, slightly desaturated) · dark: blackout,
//   candles, night city · india: warm dusty gold · russia: cold winter city with warm windows
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";
export { Darken } from "../nd/Grade";

export type ClLook = "ui" | "store" | "nordic" | "dark" | "india" | "russia";
const F: Record<ClLook, string> = {
  ui: "none",
  store: "contrast(1.05) saturate(1.0)",
  nordic: "contrast(1.06) saturate(0.88) brightness(0.98)",
  dark: "contrast(1.1) saturate(0.9) brightness(0.95)",
  india: "contrast(1.06) saturate(1.06)",
  russia: "contrast(1.07) saturate(0.9)",
};
const T: Record<ClLook, { hi: string; lo: string; vig: number }> = {
  ui: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0.36 },
  store: { hi: "rgba(255,230,190,0.05)", lo: "rgba(16,14,10,0.14)", vig: 0.28 },
  nordic: { hi: "rgba(170,205,255,0.08)", lo: "rgba(6,12,22,0.2)", vig: 0.32 },
  dark: { hi: "rgba(255,170,90,0.07)", lo: "rgba(4,6,20,0.32)", vig: 0.42 },
  india: { hi: "rgba(255,190,110,0.09)", lo: "rgba(26,14,4,0.18)", vig: 0.30 },
  russia: { hi: "rgba(150,180,230,0.07)", lo: "rgba(8,10,20,0.24)", vig: 0.34 },
};
export const ClGrade: React.FC<{ look: ClLook; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ look, children, top, id }) => {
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
/** UI-world background: warm graphite with a soft bloom and a faint dot grid (behind terminals, cards, banknotes, receipts). */
export const ClBg: React.FC<{ glow?: [number, number]; grid?: boolean; tint?: string }> = ({ glow = [50, 45], grid = true, tint = "#2A2F3C" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at ${glow[0]}% ${glow[1]}%, ${tint} 0%, #161A23 50%, #0A0C12 84%, #030407 100%)` }}>
    {grid && <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.6px, rgba(0,0,0,0) 1.8px)", backgroundSize: "40px 40px" }} />}
  </AbsoluteFill>
);
