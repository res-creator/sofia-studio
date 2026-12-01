// Builder B kit extensions for «ai_stipend» chapters 5–7 (КОСТЫЛЬ, РЕПЕТИТОР, ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ). All 2D, no 3D, no brands.
//   Darken      — multiply-ish rgba layer for footage under graphics (same as as_c0 Real.tsx).
//   PeopleRow   — N plain pictograms (no faces), the first `lit` ones light teal one by one (survey «9 из 10»).
//   BalanceB    — copy of lib/as/Money Balance + `ember` keys (0..1: tokens glow ember and fade to ash) + `tokenLabel`.
//   BrainNet    — simple 2D network (dots + links), links thin out / drop from `thinAt` (MIT: «связи слабее»). NOT anatomical.
//   EegWaves    — 4 scrolling wave lines (our own 2D, «запись работы мозга»), amplitude keys.
//   WeekStrip   — calendar strip: 6 weeks light, then a long strip of ≈ 1,5–2 years of weeks fills (Nigeria).
//   Crutch      — a plain line-drawn crutch that can tip over (`fallAt`).
//   LoopArrows  — two curved arrows circling between two windows (empty-learning loop).
//   VoucherCard — our own neutral voucher card (paper), crossed actions («ПРОДАТЬ ✕ ПЕРЕДАТЬ ✕»).
//   Cross       — a coral ✕ that slams onto the frame.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { AS, clamp, ease, kf, rng } from "../theme";
import { TokenHex } from "../Meter";

export const Darken: React.FC<{ a?: number; side?: "left" | "right" | "all" | "bottom" }> = ({ a = 0.6, side = "all" }) => (
  <AbsoluteFill style={{ background: side === "all" ? `rgba(4,10,16,${a})` : side === "bottom"
    ? `linear-gradient(0deg, rgba(4,10,16,${a}) 0%, rgba(4,10,16,${a * 0.5}) 40%, rgba(0,0,0,0) 70%)`
    : `linear-gradient(${side === "right" ? 270 : 90}deg, rgba(4,10,16,${a}) 0%, rgba(4,10,16,${a * 0.6}) 40%, rgba(0,0,0,0) 70%)` }} />
);

const Person: React.FC<{ x: number; y: number; h: number; color: string; glow: number }> = ({ x, y, h, color, glow }) => (
  <g transform={`translate(${x},${y})`}>
    {glow > 0 && <circle cx={0} cy={-h * 0.45} r={h * 0.6} fill={color} opacity={0.12 * glow} />}
    <circle cx={0} cy={-h * 0.78} r={h * 0.15} fill={color} />
    <path d={`M ${-h * 0.27} 0 C ${-h * 0.27} ${-h * 0.42}, ${-h * 0.18} ${-h * 0.58}, 0 ${-h * 0.58} C ${h * 0.18} ${-h * 0.58}, ${h * 0.27} ${-h * 0.42}, ${h * 0.27} 0 Z`} fill={color} />
  </g>
);
export const PeopleRow: React.FC<{ x: number; y: number; n?: number; lit: number; at: number; litAt: number; stagger?: number; h?: number; gap?: number }> = ({
  x, y, n = 10, lit, at, litAt, stagger = 4, h = 200, gap = 150,
}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const a = interpolate(f, [at + i * 2, at + i * 2 + 8], [0, 1], { ...clamp, easing: ease.out });
        const l = i < lit ? interpolate(f, [litAt + i * stagger, litAt + i * stagger + 6], [0, 1], clamp) : 0;
        const col = l > 0.5 ? AS.token : "#55636F";
        return <g key={i} opacity={a} transform={`translate(0,${(1 - a) * 30})`}><Person x={x + i * gap} y={y} h={h} color={col} glow={l} /></g>;
      })}
    </svg>
  );
};

const Coin: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g><ellipse cx={x} cy={y + r * 0.18} rx={r} ry={r * 0.38} fill={AS.rubDeep} /><ellipse cx={x} cy={y} rx={r} ry={r * 0.38} fill={AS.rub} stroke="#FFE7A6" strokeWidth={2} />
    <text x={x} y={y + r * 0.2} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={r * 0.62} fill={AS.rubDeep}>₽</text></g>
);
const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;
export const BalanceB: React.FC<{ cx: number; cy: number; at: number; tilt: [number, number][]; coins?: number; tokens?: number; tokensAt?: number;
  leftLabel?: string; rightLabel?: string; span?: number; labelAt?: number; ember?: [number, number][] }> = ({
  cx, cy, at, tilt, coins = 6, tokens = 8, tokensAt, leftLabel, rightLabel, span = 500, labelAt, ember,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const a = (kf(f, tilt, ease.inOut) * Math.PI) / 180;
  const em = ember ? kf(f, ember) : 0;   // 0 teal → 1 ember → 2 ash
  const L = [cx - span * Math.cos(a), cy - span * Math.sin(a)], R = [cx + span * Math.cos(a), cy + span * Math.sin(a)];
  const drop = 210, pw = 320;
  const lab = labelAt !== undefined ? interpolate(f, [labelAt, labelAt + 10], [0, 1], { ...clamp, easing: ease.out }) : 1;
  const tcol = em <= 1 ? mix([63, 224, 208], [255, 106, 61], em) : mix([255, 106, 61], [91, 97, 104], em - 1);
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
  const R2 = rng(5);
  const sparks = Array.from({ length: 22 }, () => [R2(), R2(), R2()]);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: k, overflow: "visible" }}>
      <path d={`M ${cx} ${cy} L ${cx - 70} ${cy + 520} L ${cx + 70} ${cy + 520} Z`} fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.45)" strokeWidth={3} />
      <line x1={L[0]} y1={L[1]} x2={R[0]} y2={R[1]} stroke="#E9EEF2" strokeWidth={12} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={18} fill="#E9EEF2" />
      {pan(L, <g>{Array.from({ length: coins }, (_, i) => <Coin key={i} x={(i % 3 - 1) * 70} y={-24 - Math.floor(i / 3) * 34 - (i % 2) * 6} r={42} />)}</g>, leftLabel, AS.rub)}
      {pan(R, <g>
        {em > 0.05 && em < 1.8 && <ellipse cx={0} cy={-70} rx={170} ry={90} fill={AS.burn} opacity={0.18 * Math.min(1, em) * (em > 1 ? 1.8 - em : 1)} />}
        {Array.from({ length: tokens }, (_, i) => {
          const t0 = (tokensAt ?? at) + i * 3; const d = interpolate(f, [t0, t0 + 10], [-500, 0], { ...clamp, easing: ease.in }); const o = interpolate(f, [t0, t0 + 2], [0, 1], clamp);
          const fade = em > 1 ? 1 - 0.55 * (em - 1) : 1;
          return <g key={i} transform={`translate(0,${d})`}><TokenHex x={(i % 4 - 1.5) * 64} y={-30 - Math.floor(i / 4) * 56} r={30} opacity={o * fade} color={tcol} glow={em > 0.3 && em < 1.5 ? 1.4 : 0.6} /></g>;
        })}
        {em > 0.3 && em < 1.7 && sparks.map(([p, q, s], i) => {
          const t = ((f * (0.02 + 0.03 * s)) + p) % 1;
          return <circle key={i} cx={(q - 0.5) * 260} cy={-60 - t * 220} r={2 + 3 * s * (1 - t)} fill={s > 0.5 ? AS.burnHot : AS.burn} opacity={(1 - t) * Math.min(1, (em - 0.3) * 3)} />;
        })}
      </g>, rightLabel, em > 0.5 && em < 1.6 ? AS.burn : AS.token)}
    </svg>
  );
};

/** 2D network: 26 nodes, links fade/thin from thinAt over 40 frames down to `keep` of them. */
export const BrainNet: React.FC<{ cx: number; cy: number; at: number; thinAt: number; keep?: number; rx?: number; ry?: number }> = ({ cx, cy, at, thinAt, keep = 0.25, rx = 520, ry = 300 }) => {
  const f = useCurrentFrame();
  const R = rng(21);
  const nodes = Array.from({ length: 26 }, () => { const a = R() * Math.PI * 2, r = Math.sqrt(R()); return [cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry]; });
  const links: [number, number, number][] = [];
  nodes.forEach((p, i) => nodes.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], (p[1] - q[1]) * 1.5) < 290) links.push([i, j, R()]); }));
  const app = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease.out });
  const thin = interpolate(f, [thinAt, thinAt + 40], [0, 1], { ...clamp, easing: ease.inOut });
  const pulse = 0.6 + 0.4 * Math.sin(f / 5);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: app }}>
      {links.map(([i, j, r], k) => {
        const alive = r < keep;                 // survivors stay (thinner)
        const o = alive ? 1 - 0.45 * thin : 1 - thin;
        const w = (alive ? 5 - 2.5 * thin : 5 * (1 - thin)) * (0.6 + 0.4 * r);
        if (o <= 0.01) return null;
        const col = thin > 0.2 && !alive ? AS.ash : AS.token;
        return <line key={k} x1={nodes[i][0]} y1={nodes[i][1]} x2={nodes[j][0]} y2={nodes[j][1]} stroke={col} strokeWidth={Math.max(0.5, w)} opacity={o * (0.45 + 0.35 * pulse * (1 - thin))} />;
      })}
      {nodes.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={12} fill={AS.ink1} stroke={thin > 0.5 ? "#8A98A5" : AS.token} strokeWidth={4} />)}
    </svg>
  );
};

export const EegWaves: React.FC<{ x: number; y: number; w: number; at: number; amp: [number, number][]; rows?: number; gap?: number; color?: string }> = ({ x, y, w, at, amp, rows = 4, gap = 70, color = AS.token }) => {
  const f = useCurrentFrame();
  const app = interpolate(f, [at, at + 10], [0, 1], clamp);
  const A = kf(f, amp);
  return (
    <svg width={w} height={rows * gap + 60} style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: app }}>
      {Array.from({ length: rows }, (_, r) => {
        const pts = Array.from({ length: 120 }, (_, i) => {
          const t = i / 119, ph = (f * 0.25 + i * 0.35) + r * 1.7;
          const v = Math.sin(ph) * 0.6 + Math.sin(ph * 2.3 + r) * 0.3 + Math.sin(ph * 5.1) * 0.15;
          return `${(t * w).toFixed(1)},${(30 + r * gap + v * A * 26 * (0.6 + 0.4 * Math.sin(t * Math.PI))).toFixed(1)}`;
        }).join(" ");
        return <polyline key={r} points={pts} fill="none" stroke={color} strokeWidth={4} opacity={0.85} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />;
      })}
    </svg>
  );
};

/** Calendar: 6 big week cells light one by one (teal), then a long strip of 104 small week cells fills to 78…104 (≈ 1,5–2 года). */
export const WeekStrip: React.FC<{ x: number; y: number; at: number; weeksAt: number; longAt: number; longDur?: number }> = ({ x, y, at, weeksAt, longAt, longDur = 50 }) => {
  const f = useCurrentFrame();
  const app = interpolate(f, [at, at + 10], [0, 1], clamp);
  const cw = 150, ch = 120, g = 18;
  const N = 104, sw = 12, sg = 3.2;
  const fill = interpolate(f, [longAt, longAt + longDur], [0, 104], { ...clamp, easing: ease.inOut });
  const la = interpolate(f, [longAt - 8, longAt], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: app }}>
      <svg width={1760} height={460} style={{ overflow: "visible" }}>
        {Array.from({ length: 6 }, (_, i) => {
          const on = interpolate(f, [weeksAt + i * 5, weeksAt + i * 5 + 5], [0, 1], clamp);
          return <g key={i}>
            <rect x={i * (cw + g)} y={0} width={cw} height={ch} rx={16} fill={on > 0.5 ? "rgba(63,224,208,.22)" : "rgba(255,255,255,.05)"} stroke={on > 0.5 ? AS.token : "rgba(255,255,255,.25)"} strokeWidth={4} />
            <text x={i * (cw + g) + cw / 2} y={ch / 2 + 16} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={44} fill={on > 0.5 ? AS.token : "rgba(255,255,255,.4)"}>{`Н${i + 1}`}</text>
          </g>;
        })}
        <g opacity={la} transform="translate(0,250)">
          {Array.from({ length: N }, (_, i) => {
            const on = i < fill; const band = i >= 78;
            return <rect key={i} x={i * (sw + sg)} y={0} width={sw} height={110} rx={4} fill={on ? (band ? C.lime : AS.good) : "rgba(255,255,255,.07)"} opacity={on ? (band ? 0.75 : 0.9) : 1} />;
          })}
          <line x1={78 * (sw + sg) - sg / 2} y1={-16} x2={78 * (sw + sg) - sg / 2} y2={126} stroke="rgba(255,255,255,.6)" strokeWidth={3} strokeDasharray="6 6" />
        </g>
      </svg>
    </div>
  );
};

export const Crutch: React.FC<{ x: number; y: number; h: number; at: number; fallAt?: number; color?: string; dir?: 1 | -1 }> = ({ x, y, h, at, fallAt, color = "#E9EEF2", dir = -1 }) => {
  const f = useCurrentFrame();
  const app = interpolate(f, [at, at + 10], [0, 1], clamp);
  const draw = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: ease.out });
  const rot = fallAt !== undefined ? interpolate(f, [fallAt, fallAt + 14], [0, 84 * dir], { ...clamp, easing: ease.in }) : 0;
  const bounce = fallAt !== undefined ? interpolate(f, [fallAt + 14, fallAt + 18, fallAt + 22], [0, -6, 0], clamp) : 0;
  const w = h * 0.22;
  const d = `M ${-w / 2} ${-h} L ${w / 2} ${-h} M ${-w / 2 + 6} ${-h} L 0 ${-h * 0.25} L ${w / 2 - 6} ${-h} M ${-w * 0.35} ${-h * 0.58} L ${w * 0.35} ${-h * 0.58} M 0 ${-h * 0.25} L 0 0`;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: app }}>
      <g transform={`translate(${x},${y + bounce}) rotate(${rot})`}>
        <path d={d} fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}
          style={{ filter: "drop-shadow(0 6px 16px rgba(0,0,0,.7))" }} />
        <rect x={-w / 2 - 6} y={-h - 10} width={w + 12} height={22} rx={11} fill={AS.burn} opacity={draw} />
      </g>
    </svg>
  );
};

export const LoopArrows: React.FC<{ cx: number; cy: number; rx: number; ry: number; at: number; color?: string }> = ({ cx, cy, rx, ry, at, color = AS.token }) => {
  const f = useCurrentFrame();
  const app = interpolate(f, [at, at + 10], [0, 1], clamp);
  const off = -((f - at) * 0.012) % 1;
  const arc = (top: boolean) => `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 ${top ? 1 : 0} ${cx + rx} ${cy}`;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: app }}>
      <defs><marker id="asbArr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill={color} /></marker></defs>
      <path d={arc(true)} fill="none" stroke={color} strokeWidth={8} strokeDasharray="0.06 0.04" pathLength={1} strokeDashoffset={off} opacity={0.9} markerEnd="url(#asbArr)" />
      <path d={`M ${cx + rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`} fill="none" stroke={color} strokeWidth={8} strokeDasharray="0.06 0.04" pathLength={1} strokeDashoffset={off} opacity={0.9} markerEnd="url(#asbArr)" />
    </svg>
  );
};

export const Cross: React.FC<{ x: number; y: number; at: number; size?: number; color?: string }> = ({ x, y, at, size = 160, color = AS.bad }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: ease.out });
  const b = interpolate(f, [at + 3, at + 9], [0, 1], { ...clamp, easing: ease.out });
  const s = size / 2;
  return (
    <svg width={size + 40} height={size + 40} style={{ position: "absolute", left: x - s - 20, top: y - s - 20, overflow: "visible", filter: "drop-shadow(0 6px 18px rgba(0,0,0,.6))" }}>
      <line x1={20} y1={20} x2={20 + size * a} y2={20 + size * a} stroke={color} strokeWidth={size * 0.13} strokeLinecap="round" opacity={a > 0 ? 1 : 0} />
      <line x1={20 + size} y1={20} x2={20 + size - size * b} y2={20 + size * b} stroke={color} strokeWidth={size * 0.13} strokeLinecap="round" opacity={b > 0 ? 1 : 0} />
    </svg>
  );
};

/** Our own neutral voucher card (paper; no crest, no logo): title, amount, and actions that get crossed out. */
export const VoucherCard: React.FC<{ x: number; y: number; at: number; title: string; amount: string; sub?: string; actions: { text: string; at: number }[]; w?: number; rot?: number }> = ({
  x, y, at, title, amount, sub, actions, w = 900, rot = -2,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.back });
  const o = interpolate(f, [at, at + 4], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - k) * 60}px) rotate(${rot}deg)`,
      background: `linear-gradient(170deg, ${AS.paper}, ${AS.paperShade})`, borderRadius: 22, padding: "34px 48px 38px", boxShadow: "0 34px 80px rgba(0,0,0,.55)",
      border: `3px dashed rgba(28,26,23,.25)`, boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width={64} height={64}><TokenHex x={32} y={32} r={26} glow={0} color={AS.tokenDeep} /></svg>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: AS.tick }}>{title}</div>
      </div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 100, color: AS.ink, lineHeight: 1.05, marginTop: 10 }}>{amount}</div>
      {sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: AS.inkDim }}>{sub}</div>}
      <div style={{ display: "flex", gap: 40, marginTop: 24 }}>
        {actions.map((a, i) => {
          const s = interpolate(f, [a.at, a.at + 8], [0, 1], { ...clamp, easing: ease.out });
          return <div key={i} style={{ position: "relative", fontFamily: FONT.head, fontWeight: 900, fontSize: 56, color: s > 0.5 ? AS.bad : AS.ink, letterSpacing: 2 }}>
            {a.text}
            <div style={{ position: "absolute", left: -8, top: "48%", height: 12, borderRadius: 6, width: `calc(${s * 100}% + 16px)`, background: AS.bad, transform: "rotate(-5deg)" }} />
          </div>;
        })}
      </div>
    </div>
  );
};
