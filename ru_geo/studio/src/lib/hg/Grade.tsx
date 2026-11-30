// Per-world grade for hg (copy of the idea in ../Grade.tsx, own looks):
//   city  : hospital city, clean cool daylight (neutral whites, slight cyan shadows), light vignette
//   desk  : warm lamp, amber highlights, deeper vignette
//   studio: light studio, airy, almost no grade
//   night : distance / evening, teal-blue shadows, warm practical lights
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";

export type HgWorld = "city" | "desk" | "studio" | "night";
const F: Record<HgWorld, string> = {
  city: "contrast(1.06) saturate(1.04) brightness(1.02)",
  desk: "contrast(1.05) saturate(1.02)",
  studio: "contrast(1.02)",
  night: "contrast(1.08) saturate(1.08) brightness(0.98)",
};
const T: Record<HgWorld, { hi: string; lo: string; vig: number; grain: number }> = {
  city: { hi: "rgba(235,245,255,0.06)", lo: "rgba(0,50,70,0.12)", vig: 0.2, grain: 0.02 },
  desk: { hi: "rgba(255,200,140,0.10)", lo: "rgba(40,20,5,0.18)", vig: 0.35, grain: 0.03 },
  studio: { hi: "rgba(255,255,255,0)", lo: "rgba(0,0,0,0)", vig: 0.12, grain: 0.015 },
  night: { hi: "rgba(255,190,120,0.08)", lo: "rgba(0,40,70,0.25)", vig: 0.4, grain: 0.03 },
};
export const HgGrade: React.FC<{ world: HgWorld; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ world, children, top, id }) => {
  const t = T[world];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: F[world] }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: t.hi, mixBlendMode: "soft-light", pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${t.lo}, rgba(0,0,0,0) 55%, ${t.lo})`, mixBlendMode: "multiply", pointerEvents: "none" }} />
      {t.vig > 0 && <Vignette strength={t.vig} />}
      {t.grain > 0 && <Grain id={id} opacity={t.grain} />}
      {top}
    </AbsoluteFill>
  );
};

/** Screen-flat caption block with a soft dark backing (never touches edges: keep x/y ≥ 80 px). Main ≥ 65 px, sub ≥ 35 px. */
export const Caption: React.FC<{ x: number; y: number; main: string; sub?: string; kicker?: string; align?: "left" | "right" | "center"; size?: number; o?: number; color?: string; dy?: number; w?: number }> = ({
  x, y, main, sub, kicker, align = "left", size = 88, o = 1, color = "#fff", dy = 0, w,
}) => (
  <div style={{ position: "absolute", left: align === "right" ? undefined : x, right: align === "right" ? 1920 - x : undefined, top: y, width: w, textAlign: align,
    opacity: o, transform: `translateY(${dy}px)${align === "center" ? " translateX(-50%)" : ""}`, filter: "drop-shadow(0 6px 18px rgba(0,0,0,.55))" }}>
    {kicker && <div style={{ fontFamily: "Montserrat", fontWeight: 800, fontSize: Math.max(36, size * 0.42), letterSpacing: 3, color: "rgba(255,255,255,.85)", marginBottom: 8 }}>{kicker}</div>}
    <div style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: size, lineHeight: 1.02, color }}>{main}</div>
    {sub && <div style={{ fontFamily: "Golos Text", fontWeight: 600, fontSize: Math.max(36, size * 0.44), marginTop: 10, color: "rgba(255,255,255,.9)" }}>{sub}</div>}
  </div>
);
