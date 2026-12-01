// pn SIGNATURE 2: «СТОП-КАДР» — time is stopped at Wed 12:00 МСК.
//   StopClock  — an analog clock face (our drawing) whose second hand runs, then STOPS at `stopAt` with a pause badge «⏸» drawn as two bars
//                (no emoji glyphs) and the line «СРЕДА · 12:00 ПО МОСКВЕ». The clock reads 12:00 at rest.
//   CityClock  — a chip «НЬЮ-ЙОРК 04:00» with a moon (night) or sun (day) icon; pops in at `at`. Digits appear whole (no flap).
//   FreezeFx   — wrap REAL footage: plays until `at`, then freezes (remotion <Freeze>) and drains colour with a quick white pulse.
import React from "react";
import { AbsoluteFill, Freeze, interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { MOMENT, PN, clamp, ease } from "./theme";
import { Icon } from "./Icons";

export const PauseBadge: React.FC<{ size?: number; color?: string }> = ({ size = 60, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
    <rect x={22} y={16} width={20} height={68} rx={5} fill={color} /><rect x={58} y={16} width={20} height={68} rx={5} fill={color} />
  </svg>
);

export const StopClock: React.FC<{ x: number; y: number; at: number; stopAt: number; size?: number; label?: string | null; anchor?: "center" | "left" }> = ({
  x, y, at, stopAt, size = 360, label = MOMENT.label, anchor = "center",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  // the second hand sweeps up to 12 and stops there exactly at stopAt; minute hand a hair before 12 until then
  const run = Math.max(0, stopAt - f);
  const secDeg = -run * 6 * 0.9;
  const minDeg = -run * 0.1;
  const st = interpolate(f, [stopAt, stopAt + 8], [0, 1], { ...clamp, easing: ease.back });
  const r = size / 2;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"},-50%) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.5),
      display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} viewBox="-100 -100 200 200" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <circle r={96} fill="rgba(6,10,18,.88)" stroke="#fff" strokeWidth={5} />
          <circle r={96} fill="none" stroke={PN.sky} strokeWidth={10} opacity={0.25 + 0.5 * st} style={{ filter: "blur(4px)" }} />
          {Array.from({ length: 60 }, (_, i) => <line key={i} x1={0} y1={-86} x2={0} y2={i % 5 ? -80 : -70} stroke="#fff" strokeWidth={i % 5 ? 2 : 5}
            transform={`rotate(${i * 6})`} opacity={i % 5 ? 0.5 : 1} />)}
          <line x1={0} y1={10} x2={0} y2={-46} stroke="#fff" strokeWidth={9} strokeLinecap="round" transform={`rotate(${minDeg / 12})`} />
          <line x1={0} y1={12} x2={0} y2={-66} stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${minDeg})`} />
          <line x1={0} y1={18} x2={0} y2={-80} stroke={PN.care} strokeWidth={3} strokeLinecap="round" transform={`rotate(${secDeg})`} />
          <circle r={6} fill={PN.care} />
        </svg>
        {st > 0 && <div style={{ position: "absolute", right: -r * 0.18, bottom: -r * 0.12, width: r * 0.62, height: r * 0.62, borderRadius: "50%", background: PN.care,
          display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${st})`, boxShadow: "0 10px 30px rgba(0,0,0,.5)" }}><PauseBadge size={r * 0.36} /></div>}
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(44, size * 0.15), color: "#fff", letterSpacing: 3, whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0,0,0,.9)", opacity: interpolate(f, [at + 6, at + 14], [0, 1], clamp) }}>{label}</div>}
    </div>
  );
};

export const CityClock: React.FC<{ x: number; y: number; at: number; city: string; time: string; night?: boolean; size?: number; anchor?: "left" | "right" | "center"; color?: string }> = ({
  x, y, at, city, time, night = false, size = 56, anchor = "left", color,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const c = color ?? (night ? PN.sleep : PN.life);
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx},-50%) scale(${0.6 + 0.4 * k})`, transformOrigin: anchor === "right" ? "100% 50%" : "0 50%",
      opacity: Math.min(1, k * 1.5), display: "flex", alignItems: "center", gap: size * 0.32, padding: `${size * 0.22}px ${size * 0.42}px`, borderRadius: size * 0.3,
      background: PN.plate, border: `2px solid ${PN.plateEdge}`, boxShadow: `0 14px 34px rgba(0,0,0,.5), 0 0 24px ${c}33` }}>
      <Icon name={night ? "moon" : "sun"} size={size * 1.05} color={c} width={7} />
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#fff", letterSpacing: 1, whiteSpace: "nowrap" }}>{city}</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size * 1.1, color: c, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{time}</div>
    </div>
  );
};

export const FreezeFx: React.FC<{ at: number; children: React.ReactNode; desat?: number }> = ({ at, children, desat = 0.85 }) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [at, at + 10], [0, desat], { ...clamp, easing: ease.out });
  const pulse = interpolate(f, [at, at + 2, at + 9], [0, 0.55, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: `saturate(${1 - d}) contrast(${1 + 0.12 * d})` }}>
        <Freeze frame={at} active={(fr) => fr >= at}>{children}</Freeze>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff", opacity: pulse }} />
    </AbsoluteFill>
  );
};
