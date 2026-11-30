// RUBLE COIN + KOPECK COUNTER (fast 2.5D, CSS): a gold coin with «₽» that spins in (scaleX = cos) and drops into a stack; the
// counter next to it ROLLS (rollInt) — never random glyphs. For «рубль набегает за 4 часа», «4 копейки за это видео», ruble totals.
//   <RubleCoin x y size at spin />   <CoinStack x y n at />
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { BT, clamp } from "./theme";

export const RubleCoin: React.FC<{ x: number; y: number; size?: number; at?: number; spin?: number; label?: string }> = ({ x, y, size = 220, at = 0, spin = 2, label = "₽" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: ease.out });
  const ang = (1 - k) * spin * Math.PI * 2 + Math.sin(f / 18) * 0.15;
  const sx = Math.cos(ang), drop = (1 - k) * -260;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2 + drop, width: size, height: size, opacity: Math.min(1, k * 3),
      transform: `scaleX(${Math.max(0.06, Math.abs(sx))})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #FFF0C2 0%, ${BT.coin} 35%, ${BT.rubleDeep} 100%)`,
        boxShadow: `inset 0 0 0 ${size * 0.05}px rgba(120,70,10,.55), inset 0 0 ${size * 0.1}px rgba(0,0,0,.35), 0 ${size * 0.08}px ${size * 0.16}px rgba(0,0,0,.5)` }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900,
        fontSize: size * 0.55, color: "#8A5514", textShadow: "0 2px 0 rgba(255,240,200,.6)", opacity: sx > 0 ? 1 : 0.3 }}>{label}</div>
    </div>
  );
};

export const CoinStack: React.FC<{ x: number; y: number; n: number; at: number; every?: number; size?: number }> = ({ x, y, n, at, every = 4, size = 200 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      {Array.from({ length: n }, (_, i) => {
        const a = at + i * every; const k = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.in });
        if (k <= 0) return null;
        return <div key={i} style={{ position: "absolute", left: -size / 2, top: -i * size * 0.09 - (1 - k) * 300, width: size, height: size * 0.18, borderRadius: "50%",
          background: `linear-gradient(180deg, #FFE7A8, ${BT.coin} 40%, ${BT.rubleDeep})`, boxShadow: "0 6px 10px rgba(0,0,0,.4), inset 0 -4px 0 rgba(120,70,10,.5)" }} />;
      })}
    </div>
  );
};
