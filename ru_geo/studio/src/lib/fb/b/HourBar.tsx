// fb Builder B kit — SP11 «ЧАСЫ ДРУЖБЫ»: a horizontal hour bar (our own 2D design, no UI of any app).
//   <HourBar x y w max={220} keys={[[f0,0],[f1,50],…]} marks={[{h:50,label:"ПРИЯТЕЛЬ",at}]} unit="ч" />
// The fill follows `keys` (frame → hours, eased); the rolling value sits above the fill end (Counter-style: digits only, exact at rest).
// `grey` = time that counts weakly (work); `frozen` (frame) = the bar stops and its edge blinks coral («надо как-нибудь встретиться»).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { FB, clamp, ease } from "../theme";

export const HourBar: React.FC<{
  x: number; y: number; w: number; h?: number; max: number; keys: [number, number][]; at?: number; marks?: { h: number; label: string; at: number; sub?: string }[];
  unit?: string; color?: string; grey?: boolean; frozen?: number; showValue?: boolean; valueSize?: number; valueText?: (v: number) => string; plus?: number; limit?: { h: number; label: string; at: number };
  opacity?: number;
}> = ({ x, y, w, h = 46, max, keys, at = -20, marks = [], unit = "ч", color = FB.made, grey, frozen, showValue = true, valueSize = 64, valueText, plus, limit, opacity = 1 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const v = keys.length > 1 ? interpolate(f, keys.map((q) => q[0]), keys.map((q) => q[1]), { ...clamp, easing: ease.inOut }) : keys[0]?.[1] ?? 0;
  const fw = (Math.min(v, max) / max) * w;
  const col = grey ? "#8C96A6" : color;
  const fz = frozen !== undefined && f >= frozen ? 0.5 + 0.5 * Math.sin((f - frozen) * 0.5) : 0;
  const shown = valueText ? valueText(v) : `${Math.round(v)}${plus !== undefined && f >= plus ? "+" : ""} ${unit}`;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: k * opacity, transform: `scaleX(${0.6 + 0.4 * k})`, transformOrigin: "0 50%" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: h / 2, background: "rgba(255,255,255,0.10)", border: "2px solid rgba(255,255,255,0.35)", boxShadow: "0 12px 40px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: Math.max(h, fw), borderRadius: h / 2, opacity: fw > 1 ? 1 : 0,
        background: `linear-gradient(180deg, ${col}, ${grey ? "#5E6878" : "#2E9E68"})`, boxShadow: fz ? `0 0 ${20 + 30 * fz}px ${FB.broken}` : `0 0 26px ${col}66`,
        outline: fz ? `${3 + 3 * fz}px solid ${FB.broken}` : undefined }} />
      {marks.map((m, i) => {
        const mk = interpolate(f, [m.at, m.at + 9], [0, 1], { ...clamp, easing: ease.back });
        const reached = v >= m.h - 0.5;
        const mx = (m.h / max) * w;
        return (
          <div key={i} style={{ position: "absolute", left: mx, top: -14, height: h + 28, width: 0, opacity: mk }}>
            <div style={{ position: "absolute", left: -3, top: 0, width: 6, height: "100%", borderRadius: 3, background: reached ? "#fff" : "rgba(255,255,255,.55)" }} />
            <div style={{ position: "absolute", top: h + 40, left: 0, transform: "translateX(-50%)", textAlign: "center", whiteSpace: "nowrap" }}>
              <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: C.lime, WebkitTextStroke: `3px ${C.limeOutline}`, paintOrder: "stroke fill", lineHeight: 1 }}>{m.h}</div>
              <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: reached ? "#fff" : "rgba(255,255,255,.7)", marginTop: 6, textShadow: "0 3px 12px rgba(0,0,0,.9)" }}>{m.label}</div>
              {m.sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: "rgba(255,255,255,.7)" }}>{m.sub}</div>}
            </div>
          </div>
        );
      })}
      {limit && (() => {
        const lk = interpolate(f, [limit.at, limit.at + 9], [0, 1], { ...clamp, easing: ease.back }); const lx = (limit.h / max) * w;
        return <div style={{ position: "absolute", left: lx, top: -26, height: h + 52, width: 0, opacity: lk }}>
          <div style={{ position: "absolute", left: -4, top: 0, width: 8, height: "100%", borderRadius: 4, background: FB.broken, boxShadow: `0 0 18px ${FB.broken}` }} />
          <div style={{ position: "absolute", top: -78, left: 0, transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: FONT.head, fontWeight: 900, fontSize: 56, color: "#fff",
            textShadow: "0 3px 14px rgba(0,0,0,.9)" }}>{limit.label}</div>
        </div>;
      })()}
      {showValue && <div style={{ position: "absolute", left: Math.max(0, fw), top: -valueSize - 30, transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: FONT.head, fontWeight: 900,
        fontSize: valueSize, color: grey ? "#D5DBE4" : C.lime, WebkitTextStroke: `${valueSize * 0.05}px ${C.limeOutline}`, paintOrder: "stroke fill", fontVariantNumeric: "tabular-nums",
        textShadow: "0 8px 24px rgba(0,0,0,.6)" }}>{shown}</div>}
    </div>
  );
};
