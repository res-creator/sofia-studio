// nd SIGNATURE 2: THE KEY. One big drawn keyboard key with the backspace glyph «⌫» (no letters, no brand). Presses on `press` frames
// (travels down, shadow shrinks, a green glow pulse). Used in c0 (the line is erased) and in the finale (same key, same place).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ND, clamp, ease } from "./theme";

export const DeleteKey: React.FC<{ x: number; y: number; at: number; press?: number[]; size?: number; glow?: string }> = ({ x, y, at, press = [], size = 300, glow = ND.open }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  let d = 0, g = 0;
  for (const p of press) {
    d = Math.max(d, interpolate(f, [p - 3, p, p + 5, p + 10], [0, 1, 1, 0], clamp));
    g = Math.max(g, interpolate(f, [p, p + 3, p + 22], [0, 1, 0], clamp));
  }
  const w = size * 1.5, h = size, depth = size * 0.09;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h + depth, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.4) }}>
      <div style={{ position: "absolute", left: -size * 0.3, top: -size * 0.3, width: w + size * 0.6, height: h + size * 0.6, borderRadius: size * 0.4,
        background: `radial-gradient(closest-side, ${glow}${Math.round(g * 120).toString(16).padStart(2, "0")}, transparent)` }} />
      <div style={{ position: "absolute", left: 0, top: depth, width: w, height: h, borderRadius: size * 0.14, background: "#0A0C10" }} />
      <div style={{ position: "absolute", left: 0, top: depth * d, width: w, height: h, borderRadius: size * 0.14,
        background: "linear-gradient(180deg, #3A414C 0%, #262B33 60%, #1D2128 100%)", border: "2px solid rgba(255,255,255,.14)",
        boxShadow: `inset 0 ${size * 0.03}px 0 rgba(255,255,255,.12), 0 ${depth * (1 - d)}px ${size * 0.12}px rgba(0,0,0,.6)`,
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={size * 0.62} height={size * 0.42} viewBox="0 0 100 64" style={{ overflow: "visible" }}>
          <path d="M 30 6 L 92 6 L 92 58 L 30 58 L 6 32 Z" fill="none" stroke={g > 0.2 ? glow : "#E8ECF2"} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 46 20 L 72 44 M 72 20 L 46 44" stroke={g > 0.2 ? glow : "#E8ECF2"} strokeWidth={6} strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
