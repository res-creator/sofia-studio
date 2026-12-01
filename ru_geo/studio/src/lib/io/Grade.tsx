// io grades (copy of lib/pn/Grade.tsx with own looks). Wrap a whole shot; type and plates go in `top`.
//   ui: 2D world (none) · night: sleeping city / night data centres · day: streets, shops, airports · server: racks, cables, cold cyan ·
//   evening: radio, lamps, candles, amber · island: ocean / Tonga, teal
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";
export { Darken } from "../nd/Grade";

export type IoLook = "ui" | "night" | "day" | "server" | "evening" | "island";
const F: Record<IoLook, string> = {
  ui: "none",
  night: "contrast(1.08) saturate(0.85) brightness(0.92)",
  day: "contrast(1.05) saturate(1.03)",
  server: "contrast(1.08) saturate(0.95)",
  evening: "contrast(1.06) saturate(1.02)",
  island: "contrast(1.05) saturate(1.02)",
};
const T: Record<IoLook, { hi: string; lo: string; vig: number }> = {
  ui: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0.36 },
  night: { hi: "rgba(110,130,255,0.08)", lo: "rgba(4,6,24,0.28)", vig: 0.40 },
  day: { hi: "rgba(255,215,160,0.05)", lo: "rgba(20,14,8,0.14)", vig: 0.28 },
  server: { hi: "rgba(120,210,255,0.08)", lo: "rgba(2,10,20,0.26)", vig: 0.38 },
  evening: { hi: "rgba(255,170,80,0.09)", lo: "rgba(24,10,4,0.24)", vig: 0.38 },
  island: { hi: "rgba(120,230,220,0.06)", lo: "rgba(4,16,20,0.16)", vig: 0.30 },
};
export const IoGrade: React.FC<{ look: IoLook; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ look, children, top, id }) => {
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
/** UI-world background: deep slate with a soft bloom and a faint dot grid (behind phones, terminals, links). */
export const IoBg: React.FC<{ glow?: [number, number]; grid?: boolean }> = ({ glow = [50, 45], grid = true }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at ${glow[0]}% ${glow[1]}%, #243048 0%, #131A2A 50%, #080B14 84%, #02040A 100%)` }}>
    {grid && <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.6px, rgba(0,0,0,0) 1.8px)", backgroundSize: "40px 40px" }} />}
  </AbsoluteFill>
);
