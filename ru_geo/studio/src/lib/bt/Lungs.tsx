// LUNGS / BREATH METER (fast 2D, SVG): stylised lungs that inflate with each breath (`breath` 0..1), a CO₂ «meter» needle that
// shows the tariff as a dial (no numbers unless `value` is passed), optional ruble readout. Used for «заплатить и уменьшить»,
// «сон / бег» (pace changes the breathing rate), «задержать дыхание» (needle frozen, then the debt is exhaled).
//   <Lungs x={960} y={520} size={520} breath={b} />   <BreathGauge x y size needle={0..1} label="ТАРИФ" />
//   breathCycle(t, perMin) → 0..1 smooth inhale/exhale curve for t seconds at perMin breaths per minute.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { BT, clamp } from "./theme";

export const breathCycle = (t: number, perMin = 15) => 0.5 - 0.5 * Math.cos((t * perMin / 60) * Math.PI * 2);

export const Lungs: React.FC<{ x: number; y: number; size?: number; breath: number; tint?: string; glow?: number; at?: number }> = ({ x, y, size = 500, breath, tint = BT.breath, glow = 1, at = -10 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.out });
  const s = 0.9 + 0.13 * breath;
  const lobe = (dir: 1 | -1) => `M ${100 + dir * 12} 70 C ${100 + dir * 40} 40, ${100 + dir * 92} 60, ${100 + dir * 92} 150 C ${100 + dir * 92} 215, ${100 + dir * 60} 232, ${100 + dir * 30} 220 C ${100 + dir * 14} 214, ${100 + dir * 12} 190, ${100 + dir * 12} 160 Z`;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: k, transform: `scale(${(0.85 + 0.15 * k)})` }}>
      <svg viewBox="0 0 200 250" width={size} height={size} style={{ overflow: "visible", filter: `drop-shadow(0 0 ${18 * glow * (0.5 + breath)}px rgba(127,214,217,.55))` }}>
        <defs><radialGradient id="lg" cx="50%" cy="40%" r="70%"><stop offset="0%" stopColor="#fff" stopOpacity={0.95} /><stop offset="100%" stopColor={tint} stopOpacity={0.55} /></radialGradient></defs>
        <g transform={`translate(100 140) scale(${s}) translate(-100 -140)`}>
          <path d={lobe(-1)} fill="url(#lg)" stroke="#fff" strokeWidth={2.5} />
          <path d={lobe(1)} fill="url(#lg)" stroke="#fff" strokeWidth={2.5} />
        </g>
        <path d="M100 10 L100 70 M100 70 C 96 84, 86 92, 76 98 M100 70 C 104 84, 114 92, 124 98" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};

/** Half-dial gauge (graphite plate, white ticks, lime needle). needle 0..1 left→right. */
export const BreathGauge: React.FC<{ x: number; y: number; size?: number; needle: number; label?: string; lo?: string; hi?: string; at?: number }> = ({
  x, y, size = 520, needle, label, lo, hi, at = -10,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const a = -Math.PI + needle * Math.PI, r = size * 0.42, cx = size / 2, cy = size * 0.52;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size * 0.3, width: size, height: size * 0.75, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <svg width={size} height={size * 0.75} style={{ overflow: "visible" }}>
        <path d={`M ${cx - r - 30} ${cy} A ${r + 30} ${r + 30} 0 0 1 ${cx + r + 30} ${cy} Z`} fill="rgba(10,18,28,.86)" stroke="rgba(255,255,255,.25)" strokeWidth={2} />
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="url(#gg)" strokeWidth={22} strokeLinecap="round" />
        <defs><linearGradient id="gg"><stop offset="0%" stopColor={BT.good} /><stop offset="55%" stopColor={BT.ruble} /><stop offset="100%" stopColor={BT.bad} /></linearGradient></defs>
        {Array.from({ length: 11 }, (_, i) => { const t = -Math.PI + (i / 10) * Math.PI; return <line key={i} x1={cx + Math.cos(t) * (r - 30)} y1={cy + Math.sin(t) * (r - 30)} x2={cx + Math.cos(t) * (r - 50)} y2={cy + Math.sin(t) * (r - 50)} stroke="#fff" strokeWidth={4} opacity={0.7} />; })}
        <line x1={cx} y1={cy} x2={cx + Math.cos(a) * (r - 20)} y2={cy + Math.sin(a) * (r - 20)} stroke="#D7E012" strokeWidth={12} strokeLinecap="round" style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,.6))" }} />
        <circle cx={cx} cy={cy} r={20} fill="#D7E012" stroke="#1a1a1a" strokeWidth={5} />
      </svg>
      {label && <div style={{ position: "absolute", left: 0, width: size, top: size * 0.58, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, letterSpacing: 4, color: "#fff" }}>{label}</div>}
      {lo && <div style={{ position: "absolute", left: 0, top: size * 0.56, fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: BT.good }}>{lo}</div>}
      {hi && <div style={{ position: "absolute", right: 0, top: size * 0.56, fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: BT.bad }}>{hi}</div>}
    </div>
  );
};
