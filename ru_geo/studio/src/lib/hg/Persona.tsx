// Persona / role card: ID-card style with a rim-lit silhouette. The ONLY way fictional characters (Чжао, Вэй, Сяо Линь) and the
// viewer's «roles» appear on screen. Paper-white card, thin colour band, big heavy title, sub line, small tag.
//   <PersonaCard x={300} y={260} kind="elder" tint={PERSONA.zhao} title="ЧЖАО, 78" sub="бывший бухгалтер" tag="ПЕРСОНАЖ ВЫМЫШЛЕН" start={0} />
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { HG, clamp } from "./theme";
import { Silhouette, type SilKind } from "./Silhouette";

export const PersonaCard: React.FC<{
  x: number; y: number; w?: number; rot?: number; start?: number; kind: SilKind; tint: string; title: string; sub?: string; tag?: string;
  kicker?: string; from?: [number, number]; scale?: number; dark?: boolean;
}> = ({ x, y, w = 600, rot = 0, start = 0, kind, tint, title, sub, tag, kicker, from = [0, 120], scale = 1, dark = false }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 10], [0, 1], { ...clamp, easing: ease.out });
  const settle = interpolate(f, [start, start + 14], [1, 0], { ...clamp, easing: ease.back });
  const h = w * 0.6;
  const bg = dark ? "#1A1F27" : HG.paper, ink = dark ? "#fff" : HG.ink;
  const longest = Math.max(...title.split(/\s+/).map((t) => t.length));
  const fsT = Math.min(w * 0.1, (w * 0.5) / (longest * 0.82));
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 1.6),
      transform: `translate(${from[0] * (1 - p)}px, ${from[1] * (1 - p)}px) rotate(${rot + settle * 6}deg) scale(${scale})`, transformOrigin: "50% 60%",
      filter: `drop-shadow(0 ${18 + 30 * (1 - p)}px ${26 + 20 * (1 - p)}px rgba(0,0,0,${0.45 - 0.15 * (1 - p)}))`,
    }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.035, background: bg, overflow: "hidden",
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,.08), inset 0 -40px 60px rgba(120,90,40,.08)" }}>
        {/* photo slot with the silhouette */}
        <div style={{ position: "absolute", left: w * 0.045, top: h * 0.1, width: w * 0.36, height: h * 0.8, borderRadius: w * 0.02, overflow: "hidden",
          background: `radial-gradient(circle at 35% 30%, ${tint}55 0%, #2B323C 55%, #11151B 100%)` }}>
          <div style={{ position: "absolute", left: "50%", bottom: -h * 0.02, transform: "translateX(-50%)" }}>
            <Silhouette kind={kind} tint={tint} height={h * 0.86} shadow={false} />
          </div>
        </div>
        {/* text column: colour band, kicker, title, sub (flow layout: long titles wrap without overlapping) */}
        <div style={{ position: "absolute", left: w * 0.45, right: w * 0.04, top: h * 0.12, display: "flex", flexDirection: "column", gap: h * 0.035 }}>
          <div style={{ height: Math.max(6, w * 0.012), background: tint, width: "100%" }} />
          {kicker && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(32, w * 0.05), color: dark ? "rgba(255,255,255,.75)" : "rgba(28,26,23,.6)", letterSpacing: 2 }}>{kicker}</div>}
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: fsT, lineHeight: 1.0, color: ink }}>{title}</div>
          {sub && <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: Math.max(35, w * 0.058), lineHeight: 1.1, color: dark ? "rgba(255,255,255,.85)" : "#3B3730" }}>{sub}</div>}
        </div>
        {tag && <div style={{ position: "absolute", left: w * 0.45, bottom: h * 0.09, padding: `${w * 0.008}px ${w * 0.02}px`, border: `2px solid ${dark ? "rgba(255,255,255,.5)" : "rgba(28,26,23,.45)"}`,
          borderRadius: 6, fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(24, w * 0.035), letterSpacing: 1.5, color: dark ? "rgba(255,255,255,.8)" : "rgba(28,26,23,.7)" }}>{tag}</div>}
      </div>
    </div>
  );
};
