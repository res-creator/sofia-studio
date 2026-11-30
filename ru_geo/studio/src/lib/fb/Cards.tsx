// fb 2D cards and counters (no 3D, no WebGL):
//   PairGrid       — 100 «pairs» (two dots + a thread) in a 10×10 grid; `lit` of them turn into green made threads one by one (7 из 100).
//   SelfCheckCard  — the paper self-check card: title + 4 rows with empty boxes; rows reveal at `rows[i]`, ticks land at `ticks[i]`.
//   CitationCard   — a plain paper card for a study (who / where / journal / date / sample). Our own design: no logos, no journal mastheads.
//   SilhouettePair — two FACELESS 2D figures (max 3 scenes in the whole film) with a thread between them (kinds as in Network.tsx).
//   Plate          — dark rounded plate for a number/word over footage (≥ 38 px).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { FB, clamp, ease, rng } from "./theme";
import { NetGraph, EdgeKind } from "./Network";

export const PairGrid: React.FC<{ x: number; y: number; cell?: number; at: number; lit: number; litAt: number; litStagger?: number; seed?: number; cols?: number; rows?: number }> = ({
  x, y, cell = 84, at, lit, litAt, litStagger = 5, seed = 3, cols = 10, rows = 10,
}) => {
  const f = useCurrentFrame();
  const R = rng(seed); const order = Array.from({ length: cols * rows }, (_, i) => i).map((i) => [i, R()] as [number, number]).sort((a, b) => a[1] - b[1]).map((a) => a[0]);
  const litSet = new Map(order.slice(0, lit).map((v, j) => [v, litAt + j * litStagger]));
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const cx = x + (i % cols) * cell, cy = y + Math.floor(i / cols) * cell;
        const appear = interpolate(f, [at + (i % cols + Math.floor(i / cols)) * 0.8, at + (i % cols + Math.floor(i / cols)) * 0.8 + 6], [0, 1], { ...clamp, easing: ease.out });
        const la = litSet.get(i); const L = la !== undefined ? interpolate(f, [la, la + 6], [0, 1], { ...clamp, easing: ease.out }) : 0;
        const pulse = la !== undefined ? interpolate(f, [la, la + 4, la + 18], [0, 1, 0], clamp) : 0;
        const d = cell * 0.27, w = 3 + 2 * L;
        return (
          <g key={i} opacity={appear} transform={`translate(${cx},${cy}) scale(${1 + 0.25 * pulse})`}>
            {L > 0 && <circle r={cell * 0.45} fill={FB.made} opacity={0.18 * L} />}
            <line x1={-d} y1={0} x2={d} y2={0} stroke={L > 0.5 ? FB.made : FB.ghost} strokeWidth={w} strokeLinecap="round" strokeDasharray={L > 0.5 ? undefined : "5 6"} opacity={L > 0.5 ? 1 : 0.55} />
            <circle cx={-d} cy={0} r={7 + 2 * L} fill={L > 0.5 ? "#fff" : FB.nodeDim} />
            <circle cx={d} cy={0} r={7 + 2 * L} fill={L > 0.5 ? "#fff" : FB.nodeDim} />
          </g>
        );
      })}
    </svg>
  );
};

const Box: React.FC<{ size: number; tick: number }> = ({ size, tick }) => (
  <svg width={size} height={size} style={{ flex: "none" }}>
    <rect x={3} y={3} width={size - 6} height={size - 6} rx={size * 0.14} fill="rgba(255,255,255,.6)" stroke={FB.ink} strokeWidth={4} />
    {tick > 0 && <path d={`M ${size * 0.2} ${size * 0.52} L ${size * 0.42} ${size * 0.74} L ${size * 0.84} ${size * 0.22}`} fill="none" stroke={FB.tick} strokeWidth={size * 0.13}
      strokeLinecap="round" strokeLinejoin="round" strokeDasharray={size * 1.2} strokeDashoffset={size * 1.2 * (1 - tick)} />}
  </svg>
);

export const SelfCheckCard: React.FC<{ x: number; y: number; at: number; title?: string; sub?: string; items: string[]; rows: number[]; ticks?: (number | undefined)[]; w?: number; rot?: number; size?: number }> = ({
  x, y, at, title = "САМОПРОВЕРКА", sub = "не прогноз", items, rows, ticks = [], w = 860, rot = -2, size = 46,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translateY(${(1 - k) * 60}px) rotate(${rot * k}deg)`, opacity: k,
      background: `linear-gradient(170deg, ${FB.paper}, ${FB.paperShade})`, borderRadius: 18, padding: "40px 48px 44px", boxShadow: "0 30px 70px rgba(0,0,0,.55), 0 4px 0 rgba(255,255,255,.4) inset" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginBottom: 26 }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 66, color: FB.ink, letterSpacing: 1 }}>{title}</div>
        {sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: FB.inkDim }}>{sub}</div>}
      </div>
      {items.map((t, i) => {
        const r = interpolate(f, [rows[i] ?? at, (rows[i] ?? at) + 8], [0, 1], { ...clamp, easing: ease.out });
        const tk = ticks[i] !== undefined ? interpolate(f, [ticks[i]!, ticks[i]! + 7], [0, 1], { ...clamp, easing: ease.out }) : 0;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, padding: "14px 0", borderTop: `2px solid rgba(28,26,23,.14)`, opacity: r, transform: `translateX(${(1 - r) * -24}px)` }}>
            <Box size={size + 14} tick={tk} />
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: FB.ink, lineHeight: 1.1 }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

export const CitationCard: React.FC<{ x: number; y: number; at: number; kicker?: string; lines: string[]; big?: string; w?: number; rot?: number }> = ({
  x, y, at, kicker = "ИССЛЕДОВАНИЕ", lines, big, w = 820, rot = 1.5,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: k, transform: `translateX(${(1 - k) * 80}px) rotate(${rot}deg)`,
      background: `linear-gradient(170deg, ${FB.paper}, ${FB.paperShade})`, borderRadius: 14, padding: "36px 46px 40px", boxShadow: "0 30px 70px rgba(0,0,0,.5)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, letterSpacing: 6, color: FB.tick, marginBottom: 14 }}>{kicker}</div>
      {big && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: FB.ink, lineHeight: 1.02, marginBottom: 14 }}>{big}</div>}
      {lines.map((l, i) => {
        const r = interpolate(f, [at + 8 + i * 9, at + 16 + i * 9], [0, 1], { ...clamp, easing: ease.out });
        return <div key={i} style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 42, color: FB.ink, lineHeight: 1.25, opacity: r, clipPath: `inset(-20% ${(1 - r) * 100}% -20% 0)` }}>{l}</div>;
      })}
    </div>
  );
};

/** Faceless figure: head disc + shoulders, flat warm-grey with a rim light. Never give it a face or a name tag that implies a real person. */
const Figure: React.FC<{ x: number; y: number; h: number; color?: string; flip?: boolean }> = ({ x, y, h, color = "#2B3545", flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
    <circle cx={0} cy={-h * 0.78} r={h * 0.13} fill={color} stroke={FB.nodeGlow} strokeWidth={3} strokeOpacity={0.55} />
    <path d={`M ${-h * 0.24} 0 C ${-h * 0.25} ${-h * 0.42}, ${-h * 0.16} ${-h * 0.6}, 0 ${-h * 0.6} C ${h * 0.16} ${-h * 0.6}, ${h * 0.25} ${-h * 0.42}, ${h * 0.24} 0 Z`}
      fill={color} stroke={FB.nodeGlow} strokeWidth={3} strokeOpacity={0.55} />
  </g>
);

export const SilhouettePair: React.FC<{ at: number; kind?: EdgeKind; solidAt?: number; ax?: number; bx?: number; y?: number; h?: number; edgeAt?: number; mark?: React.ReactNode }> = ({
  at, kind = "oneway", solidAt, ax = 620, bx = 1300, y = 860, h = 520, edgeAt, mark,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const hy = y - h * 0.78;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: k }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <ellipse cx={(ax + bx) / 2} cy={y + 6} rx={(bx - ax) / 2 + h * 0.4} ry={26} fill="rgba(0,0,0,.35)" />
        <Figure x={ax} y={y} h={h} /><Figure x={bx} y={y} h={h} flip />
      </svg>
      <NetGraph nodes={[{ x: ax + h * 0.16, y: hy, r: 0 }, { x: bx - h * 0.16, y: hy, r: 0 }]} showNodes={false}
        edges={[{ a: 0, b: 1, kind, at: edgeAt ?? at + 10, draw: 14, solidAt, width: 6 }]} />
      {mark}
    </div>
  );
};

export const Plate: React.FC<{ x: number; y: number; at: number; children: React.ReactNode; anchor?: "left" | "center" | "right"; pad?: number }> = ({ x, y, at, children, anchor = "left", pad = 26 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.out });
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${tx}) scale(${0.92 + 0.08 * k})`, opacity: k, background: FB.plate,
    border: `1.5px solid ${FB.plateEdge}`, borderRadius: 22, padding: `${pad * 0.6}px ${pad}px`, boxShadow: "0 14px 40px rgba(0,0,0,.5)" }}>{children}</div>;
};
export { C };
