// Rubber-stamp impression (ink with grain, double border) that SLAMS onto paper/cards, and a paper sticker that slaps on.
//   <InkStamp x={900} y={500} text="НЕ РОДСТВЕННИКИ" at={20} rot={-8} size={70} />
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { HG, clamp } from "./theme";

export const InkStamp: React.FC<{ x: number; y: number; text: string; sub?: string; at: number; rot?: number; size?: number; color?: string; id: string; anchor?: "center" | "left" }> = ({
  x, y, text, sub, at, rot = -7, size = 72, color = HG.stampInk, id, anchor = "center",
}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 4], [1.7, 1], { ...clamp, easing: ease.in });
  const o = interpolate(f, [at, at + 3], [0, 1], clamp);
  const jolt = f >= at + 4 && f < at + 8 ? Math.sin((f - at - 4) * 2.2) * 3 * (1 - (f - at - 4) / 4) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y + jolt, transform: `translate(${anchor === "center" ? "-50%" : "0"}, -50%) rotate(${rot}deg) scale(${k})`, opacity: o }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={7} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.55" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" /></filter>
      </svg>
      <div style={{ filter: `url(#${id})`, padding: `${size * 0.16}px ${size * 0.34}px`, border: `${size * 0.075}px solid ${color}`, borderRadius: size * 0.16,
        outline: `${size * 0.03}px solid ${color}`, outlineOffset: -size * 0.16, color, fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1,
        letterSpacing: size * 0.03, whiteSpace: "nowrap", textAlign: "center" }}>
        {text}
        {sub && <div style={{ fontSize: Math.max(35, size * 0.42), fontWeight: 800, marginTop: size * 0.1, letterSpacing: 1 }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Paper sticker that slaps on (overshoot + settle), white with dark text or coloured. */
export const Sticker: React.FC<{ x: number; y: number; text: string; sub?: string; at: number; rot?: number; size?: number; bg?: string; ink?: string }> = ({
  x, y, text, sub, at, rot = -6, size = 80, bg = "#FFFFFF", ink = HG.ink,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 7], [0, 1], { ...clamp, easing: ease.back });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot + (1 - p) * -14}deg) scale(${0.4 + 0.6 * p})`, opacity: Math.min(1, p * 2),
      background: bg, color: ink, padding: `${size * 0.22}px ${size * 0.4}px`, borderRadius: size * 0.12, fontFamily: FONT.head, fontWeight: 900, fontSize: size,
      lineHeight: 1, whiteSpace: "nowrap", boxShadow: "0 14px 30px rgba(0,0,0,.35), inset 0 -6px 0 rgba(0,0,0,.06)" }}>
      {text}
      {sub && <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: Math.max(35, size * 0.45), marginTop: size * 0.12, opacity: 0.75 }}>{sub}</div>}
    </div>
  );
};
