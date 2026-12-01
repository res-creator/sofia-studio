// as SIGNATURE 1: the TOKEN METER — a weekly allowance that fills on Monday 08:00 and BURNS DOWN to ash at midnight.
//   <TokenMeter x={260} y={520} at={0} keys={[[0,0],[40,1]]} />                    fills 0 → 100 % (counter rolls to 100 000 000)
//   <TokenMeter … keys={[[0,1],[60,0.025]]} burn />                                 the drop is drawn as a burning edge + ash + sparks
// level 0..1 of `max` tokens. Segments = tokens (teal). Lime counter = number (rule: lime for numbers only). `days` = ПН…ВС strip under it.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { C } from "../theme";
import { AS, clamp, ease, kf, rng } from "./theme";
import { thin } from "../ws/Type";

export const TokenHex: React.FC<{ x: number; y: number; r: number; color?: string; glow?: number; opacity?: number }> = ({ x, y, r, color = AS.token, glow = 0.6, opacity = 1 }) => {
  const pts = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return `${x + r * Math.cos(a)},${y + r * Math.sin(a)}`; }).join(" ");
  return <g opacity={opacity}>
    {glow > 0 && <circle cx={x} cy={y} r={r * 1.5} fill={color} opacity={0.12 * glow} />}
    <polygon points={pts} fill="rgba(5,20,24,.85)" stroke={color} strokeWidth={Math.max(2, r * 0.16)} />
    <circle cx={x} cy={y} r={r * 0.32} fill={color} />
  </g>;
};

export const TokenMeter: React.FC<{
  x: number; y: number; w?: number; h?: number; at: number; keys: [number, number][]; max?: number; burn?: boolean; count?: boolean;
  label?: string; days?: boolean; dayHi?: number; countSize?: number; prefix?: string;
}> = ({ x, y, w = 1400, h = 120, at, keys, max = 100_000_000, burn = false, count = true, label = "токенов", days = false, dayHi, countSize = 120, prefix = "" }) => {
  const f = useCurrentFrame();
  const app = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const lv = kf(f, keys, ease.inOut);
  const moving = Math.abs(kf(f + 1, keys, ease.inOut) - lv) > 1e-4;
  const N = 56, gap = 6, pad = 12, sw = (w - pad * 2 - gap * (N - 1)) / N;
  const edge = pad + (w - pad * 2) * lv;
  const R = rng(11);
  const sparks = burn ? Array.from({ length: 26 }, () => [R(), R(), R()]) : [];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: app, transform: `translateY(${(1 - app) * 30}px)` }}>
      {count && <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginBottom: 18 }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: countSize, lineHeight: 1, color: C.lime, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap",
          WebkitTextStroke: `${countSize * 0.05}px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: "0 10px 30px rgba(0,0,0,.55)" }}>{prefix}{thin(Math.round(lv * max))}</div>
        {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 48, color: "#fff", whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{label}</div>}
      </div>}
      <svg width={w} height={h + 40} style={{ overflow: "visible", display: "block" }}>
        <defs>
          <linearGradient id="asMeterGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(255,255,255,.10)" /><stop offset="1" stopColor="rgba(255,255,255,.02)" /></linearGradient>
        </defs>
        <rect x={0} y={0} width={w} height={h} rx={h / 2} fill="rgba(4,10,14,.78)" stroke="rgba(255,255,255,.22)" strokeWidth={3} />
        {Array.from({ length: N }, (_, i) => {
          const sx = pad + i * (sw + gap), cx = sx + sw / 2;
          const on = cx < edge;
          const ash = burn && !on && cx < pad + (w - pad * 2) * (keys[0][1]);
          const near = Math.max(0, 1 - Math.abs(cx - edge) / 90);
          const col = on ? (burn && moving && near > 0 ? `rgb(${255},${Math.round(106 + 90 * (1 - near))},${Math.round(61 + 140 * (1 - near))})` : AS.token) : ash ? AS.ash : "rgba(255,255,255,.06)";
          return <rect key={i} x={sx} y={pad} width={sw} height={h - pad * 2} rx={Math.min(8, sw / 2)} fill={col} opacity={on ? 0.95 : ash ? 0.35 : 1} />;
        })}
        {lv > 0.003 && <rect x={edge - 6} y={pad - 6} width={12} height={h - pad * 2 + 12} rx={6} fill={burn && moving ? AS.burnHot : "#E9FFFC"}
          style={{ filter: `drop-shadow(0 0 ${burn && moving ? 22 : 14}px ${burn && moving ? AS.burn : AS.token})` }} />}
        {burn && moving && sparks.map(([a, b, c], i) => {
          const t = ((f * (0.02 + 0.03 * c)) + a) % 1;
          return <circle key={i} cx={edge + (b - 0.3) * 60 + t * 40} cy={h / 2 - t * (h + 60) + (b - 0.5) * 30} r={2 + 3 * c * (1 - t)} fill={c > 0.5 ? AS.burnHot : AS.burn} opacity={1 - t} />;
        })}
        <rect x={0} y={0} width={w} height={h / 2} rx={h / 2} fill="url(#asMeterGlass)" />
      </svg>
      {days && <div style={{ display: "flex", justifyContent: "space-between", padding: `0 ${pad + 10}px`, marginTop: -26 }}>
        {["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"].map((d, i) => (
          <div key={d} style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: i === dayHi ? AS.token : "rgba(255,255,255,.55)", letterSpacing: 2 }}>{d}</div>
        ))}
      </div>}
    </div>
  );
};
