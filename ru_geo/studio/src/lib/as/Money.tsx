// as SIGNATURE 3: rubles and the stipend-vs-tokens balance (2D, no 3D).
//   PriceTag  — a paper price tag on a string that swings in (ruble prices: «> 100 000 ₽», «2 296 ₽»); optional coral strike + small caption.
//   Stamp     — a rotated outlined word slammed onto the frame («В НЕДЕЛЮ», «СГОРАЕТ»).
//   Balance   — a balance beam: left pan = rubles (gold coins), right pan = tokens (teal hexes); tilt keys in degrees (+ = right side down).
//   Bars      — two/three bars that grow to a value (compare: «с ботом / без бота»), value text lime, labels white.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { AS, clamp, ease, kf } from "./theme";
import { TokenHex } from "./Meter";

export const PriceTag: React.FC<{ x: number; y: number; at: number; price: string; label?: string; w?: number; size?: number; strikeAt?: number; gold?: boolean; rot?: number; out?: number }> = ({
  x, y, at, price, label, w = 620, size = 110, strikeAt, gold = false, rot = -4, out,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.back });
  const o = interpolate(f, [at, at + 4], [0, 1], clamp) * (out !== undefined ? interpolate(f, [out, out + 8], [1, 0], clamp) : 1);
  const sw = Math.sin((f - at) / 9) * 5 * Math.exp(-(Math.max(0, f - at)) / 40);
  const st = strikeAt !== undefined ? interpolate(f, [strikeAt, strikeAt + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const bg = gold ? `linear-gradient(170deg, #FBE3A1, ${AS.rub})` : `linear-gradient(170deg, ${AS.paper}, ${AS.paperShade})`;
  return (
    <div style={{ position: "absolute", left: x, top: y, minWidth: w, opacity: o, transformOrigin: "50% -120px", transform: `translateY(${(1 - k) * -140}px) rotate(${rot + sw}deg)` }}>
      <svg width={w} height={120} style={{ position: "absolute", left: 0, top: -120, overflow: "visible" }}>
        <path d={`M ${w / 2} 0 C ${w / 2 - 20} 50, ${w / 2 + 10} 90, ${w * 0.16} 120`} stroke="rgba(255,255,255,.7)" strokeWidth={3} fill="none" />
      </svg>
      <div style={{ position: "relative", display: "inline-block", minWidth: w, boxSizing: "border-box", background: bg, clipPath: "polygon(10% 0, 100% 0, 100% 100%, 10% 100%, 0 50%)", padding: `28px 60px 30px ${w * 0.16}px`,
        boxShadow: "0 30px 60px rgba(0,0,0,.5)", filter: "drop-shadow(0 20px 30px rgba(0,0,0,.45))" }}>
        <div style={{ position: "absolute", left: w * 0.05, top: "50%", width: 26, height: 26, marginTop: -13, borderRadius: 13, background: "rgba(0,0,0,.55)" }} />
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1, color: AS.ink, whiteSpace: "nowrap", letterSpacing: -1 }}>{price}</div>
        {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: AS.inkDim, marginTop: 10, whiteSpace: "nowrap" }}>{label}</div>}
        {st > 0 && <div style={{ position: "absolute", left: w * 0.12, top: "46%", width: (w * 0.84) * st, height: 16, borderRadius: 8, background: AS.bad, transform: "rotate(-6deg)", transformOrigin: "0 50%" }} />}
      </div>
    </div>
  );
};

export const Stamp: React.FC<{ text: string; x: number; y: number; at: number; size?: number; color?: string; rot?: number; anchor?: "left" | "center" }> = ({
  text, x, y, at, size = 96, color = AS.burn, rot = -8, anchor = "center",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: ease.out });
  const sc = interpolate(f, [at, at + 6, at + 10], [1.8, 0.94, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${anchor === "center" ? "-50%" : "0"}) rotate(${rot}deg) scale(${sc})`, opacity: k,
      border: `${size * 0.07}px solid ${color}`, borderRadius: size * 0.16, padding: `${size * 0.08}px ${size * 0.3}px`, fontFamily: FONT.head, fontWeight: 900,
      fontSize: size, lineHeight: 1.05, color, letterSpacing: 3, whiteSpace: "nowrap", background: "rgba(0,0,0,.25)", textShadow: "0 4px 16px rgba(0,0,0,.6)" }}>{text}</div>
  );
};

const Coin: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g><ellipse cx={x} cy={y + r * 0.18} rx={r} ry={r * 0.38} fill={AS.rubDeep} /><ellipse cx={x} cy={y} rx={r} ry={r * 0.38} fill={AS.rub} stroke="#FFE7A6" strokeWidth={2} />
    <text x={x} y={y + r * 0.2} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={r * 0.62} fill={AS.rubDeep}>₽</text></g>
);

export const Balance: React.FC<{ cx: number; cy: number; at: number; tilt: [number, number][]; coins?: number; tokens?: number; tokensAt?: number;
  leftLabel?: string; rightLabel?: string; span?: number; labelAt?: number }> = ({
  cx, cy, at, tilt, coins = 5, tokens = 7, tokensAt, leftLabel, rightLabel, span = 560, labelAt,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const a = (kf(f, tilt, ease.inOut) * Math.PI) / 180;
  const L = [cx - span * Math.cos(a), cy - span * Math.sin(a)], R = [cx + span * Math.cos(a), cy + span * Math.sin(a)];
  const drop = 210, pw = 320;
  const lab = labelAt !== undefined ? interpolate(f, [labelAt, labelAt + 10], [0, 1], { ...clamp, easing: ease.out }) : 1;
  const pan = (p: number[], content: React.ReactNode, label?: string, col?: string) => (
    <g>
      <line x1={p[0]} y1={p[1]} x2={p[0] - pw / 2} y2={p[1] + drop} stroke="rgba(255,255,255,.55)" strokeWidth={3} />
      <line x1={p[0]} y1={p[1]} x2={p[0] + pw / 2} y2={p[1] + drop} stroke="rgba(255,255,255,.55)" strokeWidth={3} />
      <path d={`M ${p[0] - pw / 2} ${p[1] + drop} Q ${p[0]} ${p[1] + drop + 70} ${p[0] + pw / 2} ${p[1] + drop}`} fill="rgba(220,230,235,.16)" stroke="rgba(255,255,255,.75)" strokeWidth={4} />
      <g transform={`translate(${p[0]},${p[1] + drop})`}>{content}</g>
      {label && <text x={p[0]} y={p[1] + drop + 140} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={66} fill={col ?? "#fff"} opacity={lab}
        style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.6)", strokeWidth: 8 }}>{label}</text>}
    </g>
  );
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: k, overflow: "visible" }}>
      <path d={`M ${cx} ${cy} L ${cx - 70} ${cy + 520} L ${cx + 70} ${cy + 520} Z`} fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.45)" strokeWidth={3} />
      <line x1={L[0]} y1={L[1]} x2={R[0]} y2={R[1]} stroke="#E9EEF2" strokeWidth={12} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={18} fill="#E9EEF2" />
      {pan(L, <g>{Array.from({ length: coins }, (_, i) => <Coin key={i} x={(i % 3 - 1) * 70} y={-24 - Math.floor(i / 3) * 34 - (i % 2) * 6} r={42} />)}</g>, leftLabel, AS.rub)}
      {pan(R, <g>{Array.from({ length: tokens }, (_, i) => {
        const t0 = (tokensAt ?? at) + i * 3; const d = interpolate(f, [t0, t0 + 10], [-500, 0], { ...clamp, easing: ease.in }); const o = interpolate(f, [t0, t0 + 2], [0, 1], clamp);
        return <g key={i} transform={`translate(0,${d})`}><TokenHex x={(i % 4 - 1.5) * 64} y={-30 - Math.floor(i / 4) * 56} r={30} opacity={o} /></g>;
      })}</g>, rightLabel, AS.token)}
    </svg>
  );
};

export const Bars: React.FC<{ x: number; y: number; at: number; items: { label: string; v: number; text: string; color: string; at?: number }[]; max: number; h?: number; bw?: number; gap?: number; base?: number }> = ({
  x, y, at, items, max, h = 520, bw = 230, gap = 120, base,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: items.length * (bw + gap), height: h + 120, opacity: k }}>
      <div style={{ position: "absolute", left: -30, right: gap - 30, top: h, height: 4, background: "rgba(255,255,255,.6)" }} />
      {base !== undefined && <div style={{ position: "absolute", left: -30, right: gap - 30, top: h - (base / max) * h, height: 0, borderTop: "3px dashed rgba(255,255,255,.45)" }} />}
      {items.map((it, i) => {
        const g = interpolate(f, [it.at ?? at, (it.at ?? at) + 16], [0, 1], { ...clamp, easing: ease.out });
        const bh = (it.v / max) * h * g;
        return (
          <div key={i} style={{ position: "absolute", left: i * (bw + gap), top: 0, width: bw, height: h + 120 }}>
            <div style={{ position: "absolute", bottom: 120, width: bw, height: bh, background: it.color, borderRadius: "14px 14px 0 0", boxShadow: `0 0 30px ${it.color}55` }} />
            <div style={{ position: "absolute", bottom: 120 + bh + 14, width: bw, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: C.lime, opacity: g,
              WebkitTextStroke: `3px ${C.limeOutline}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{it.text}</div>
            <div style={{ position: "absolute", bottom: 40, width: bw + gap, left: -gap / 2, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#fff", opacity: k, whiteSpace: "nowrap" }}>{it.label}</div>
          </div>
        );
      })}
    </div>
  );
};
