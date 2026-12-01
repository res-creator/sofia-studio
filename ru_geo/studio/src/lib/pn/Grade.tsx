// pn grades (copy of lib/nd/Grade.tsx with own looks). Wrap a whole shot; type and plates go in `top`.
//   map: 2D world (none) · sky: planes/cabins, cool bright · night: sleeping cities, deep blue · under: metro/sea, warm sodium ·
//   day: work/school/markets at midday, warm neutral · orbit: NASA space footage, cold
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";
export { Darken } from "../nd/Grade";

export type PnLook = "map" | "sky" | "night" | "under" | "day" | "orbit";
const F: Record<PnLook, string> = {
  map: "none",
  sky: "contrast(1.04) saturate(0.98) brightness(1.02)",
  night: "contrast(1.08) saturate(0.85) brightness(0.92)",
  under: "contrast(1.06) saturate(1.0)",
  day: "contrast(1.05) saturate(1.04)",
  orbit: "contrast(1.08) saturate(0.9)",
};
const T: Record<PnLook, { hi: string; lo: string; vig: number }> = {
  map: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0.36 },
  sky: { hi: "rgba(170,220,255,0.07)", lo: "rgba(6,16,30,0.14)", vig: 0.26 },
  night: { hi: "rgba(110,130,255,0.08)", lo: "rgba(4,6,24,0.28)", vig: 0.40 },
  under: { hi: "rgba(255,180,90,0.08)", lo: "rgba(24,12,4,0.20)", vig: 0.34 },
  day: { hi: "rgba(255,210,150,0.06)", lo: "rgba(20,14,8,0.14)", vig: 0.28 },
  orbit: { hi: "rgba(180,170,255,0.06)", lo: "rgba(2,2,10,0.22)", vig: 0.36 },
};
export const PnGrade: React.FC<{ look: PnLook; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ look, children, top, id }) => {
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
/** MAP-world background: deep night-blue slate with a soft bloom (behind the world map and the 2D graphics). */
export const PnBg: React.FC<{ glow?: [number, number] }> = ({ glow = [50, 45] }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at ${glow[0]}% ${glow[1]}%, #26304A 0%, #141B2C 50%, #080B14 84%, #02040A 100%)` }} />
);
