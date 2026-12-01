// Builder A kit extensions for nh chapters 1–4 (own pieces; the director's src/lib/nh/* stays untouched).
//   wf          — film seconds → frame local to a shot (cut times come from words.json / pauses.txt).
//   DayRing     — a 24-hour ring that fills once (c1 «в сутки»).
//   CellGrid    — N dim cells (budget = 1 000 cells), one cell lights amber (c1 «≈ 0,1 %»).
//   Doors       — a row of apartment doors; some get a full mailbox (c3 «≈ 29 %»).
//   SubscribeBtn— our own plain pill «ПОДПИСАТЬСЯ» (no YouTube UI/logo), presses once (c2 gag).
//   HouseRow    — 7 house icons, one goes dark (c4 «каждое 7-е жильё»).
//   TreeLines   — orthogonal amber family-tree lines drawn over footage (c1 → c2 bridge).
//   MapDots     — soft amber dots on the Japan map, 1 dot = 10 000 people (c2 SP6).
//   NearBranch  — the green «был рядом» branch splitting off the estate path (c4 SP8).
//   PhotoBg     — a still photo layer (for blurred chapter-card backgrounds).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT } from "../../theme";
import { NH, clamp, ease, rng } from "../theme";
import { Icon } from "../Icons";
import { geo } from "../JapanMap";

export const wf = (t: number, filmFrom: number, shotFrom: number) => Math.round(t * 30) - filmFrom - shotFrom;

export const PhotoBg: React.FC<{ name: string }> = ({ name }) => (
  <AbsoluteFill><Img src={staticFile(`${name}_L0.jpg`)} style={{ width: 1920, height: 1080 }} /></AbsoluteFill>
);

export const DayRing: React.FC<{ x: number; y: number; r?: number; at: number; dur?: number; label?: string }> = ({ x, y, r = 150, at, dur = 90, label = "24 ЧАСА" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at - 6, at + 6], [0, 1], { ...clamp, easing: ease.out });
  const p = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.inOut });
  const C = 2 * Math.PI * r;
  return (
    <div style={{ position: "absolute", left: x - r - 20, top: y - r - 20, width: 2 * r + 40, height: 2 * r + 40, opacity: k }}>
      <svg width={2 * r + 40} height={2 * r + 40} style={{ overflow: "visible" }}>
        <circle cx={r + 20} cy={r + 20} r={r + 14} fill={NH.plate} stroke={NH.plateEdge} strokeWidth={2} />
        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth={18} />
        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke={NH.rub} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${C * p} ${C}`}
          transform={`rotate(-90 ${r + 20} ${r + 20})`} style={{ filter: `drop-shadow(0 0 10px ${NH.rub}88)` }} />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * 2 * Math.PI - Math.PI / 2; const r1 = r - 26, r2 = r - (i % 6 === 0 ? 46 : 36);
          return <line key={i} x1={r + 20 + r1 * Math.cos(a)} y1={r + 20 + r1 * Math.sin(a)} x2={r + 20 + r2 * Math.cos(a)} y2={r + 20 + r2 * Math.sin(a)}
            stroke="rgba(255,255,255,.6)" strokeWidth={i % 6 === 0 ? 5 : 3} strokeLinecap="round" />;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900,
        fontSize: 44, color: "#fff", letterSpacing: 1 }}>{label}</div>
    </div>
  );
};

export const CellGrid: React.FC<{ x: number; y: number; cols?: number; rows?: number; cell?: number; gap?: number; at: number; litAt: number; lit?: number }> = ({
  x, y, cols = 40, rows = 25, cell = 18, gap = 6, at, litAt, lit = 507,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const l = interpolate(f, [litAt, litAt + 8], [0, 1], { ...clamp, easing: ease.back });
  const ring = interpolate((f - litAt) % 40, [0, 40], [0, 1], clamp);
  const lx = (lit % cols) * (cell + gap), ly = Math.floor(lit / cols) * (cell + gap);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: cols * (cell + gap), height: rows * (cell + gap), opacity: k }}>
      {Array.from({ length: cols * rows }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i % cols) * (cell + gap), top: Math.floor(i / cols) * (cell + gap), width: cell, height: cell, borderRadius: 3,
          background: "rgba(143,179,217,.20)" }} />
      ))}
      {f >= litAt && <>
        <div style={{ position: "absolute", left: lx, top: ly, width: cell, height: cell, borderRadius: 3, background: NH.kin, transform: `scale(${0.4 + 0.6 * l})`,
          boxShadow: `0 0 22px ${NH.kin}, 0 0 6px #fff` }} />
        <div style={{ position: "absolute", left: lx + cell / 2, top: ly + cell / 2, width: 20 + 90 * ring, height: 20 + 90 * ring, borderRadius: "50%",
          border: `3px solid ${NH.kin}`, opacity: 1 - ring, transform: "translate(-50%,-50%)" }} />
      </>}
    </div>
  );
};

const Door: React.FC<{ w: number; h: number; full: number; dim: number }> = ({ w, h, full, dim }) => (
  <svg width={w} height={h + 40} style={{ overflow: "visible" }}>
    <rect x={4} y={4} width={w - 8} height={h - 8} rx={10} fill="rgba(18,16,13,.92)" stroke={full > 0.5 ? NH.kin : "rgba(255,255,255,.45)"} strokeWidth={4} />
    <circle cx={w - 26} cy={h * 0.55} r={6} fill="rgba(255,255,255,.6)" />
    <rect x={w * 0.25} y={h * 0.2} width={w * 0.5} height={14} rx={4} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth={3} />
    {full > 0 && [0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${w * 0.22 + i * 6}, ${h * 0.2 - 10 - i * 14 * full}) rotate(${-8 + i * 7})`} opacity={full}>
        <rect width={w * 0.52} height={26} rx={3} fill={NH.paper} stroke={NH.inkDim} strokeWidth={2} />
        <path d={`M 2 2 L ${w * 0.26} 15 L ${w * 0.52 - 2} 2`} fill="none" stroke={NH.inkDim} strokeWidth={2} />
      </g>
    ))}
    <rect x={0} y={0} width={w} height={h} fill="#000" opacity={dim} rx={10} />
  </svg>
);
export const Doors: React.FC<{ x: number; y: number; n?: number; w?: number; h?: number; gap?: number; at: number; full: number[]; fullAt: number[] }> = ({
  x, y, n = 10, w = 130, h = 250, gap = 34, at, full, fullAt,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      {Array.from({ length: n }, (_, i) => {
        const k = interpolate(f, [at + i * 2, at + i * 2 + 8], [0, 1], { ...clamp, easing: ease.out });
        const j = full.indexOf(i); const fu = j >= 0 ? interpolate(f, [fullAt[j], fullAt[j] + 10], [0, 1], { ...clamp, easing: ease.back }) : 0;
        return <div key={i} style={{ position: "absolute", left: i * (w + gap), top: 0, opacity: k }}><Door w={w} h={h} full={fu} dim={0} /></div>;
      })}
    </div>
  );
};

export const SubscribeBtn: React.FC<{ x: number; y: number; at: number; pressAt: number; size?: number }> = ({ x, y, at, pressAt, size = 64 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const pr = interpolate(f, [pressAt, pressAt + 4, pressAt + 10], [1, 0.9, 1], clamp);
  const on = f >= pressAt + 3;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${(0.6 + 0.4 * k) * pr})`, opacity: Math.min(1, k * 1.5),
      background: on ? NH.kin : NH.plate, border: `4px solid ${NH.kin}`, borderRadius: size, padding: `${size * 0.35}px ${size * 0.8}px`,
      fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: on ? NH.ink : "#fff", letterSpacing: 2, whiteSpace: "nowrap",
      boxShadow: `0 18px 40px rgba(0,0,0,.55), 0 0 ${on ? 40 : 14}px ${NH.kinGlow}` }}>{on ? "✓ ПОДПИСАНЫ" : "ПОДПИСАТЬСЯ"}</div>
  );
};

export const HouseRow: React.FC<{ x: number; y: number; n?: number; size?: number; gap?: number; at: number; dark: number; darkAt: number }> = ({
  x, y, n = 7, size = 120, gap = 40, at, dark, darkAt,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", gap }}>
      {Array.from({ length: n }, (_, i) => {
        const k = interpolate(f, [at + i * 3, at + i * 3 + 8], [0, 1], { ...clamp, easing: ease.back });
        const d = i === dark ? interpolate(f, [darkAt, darkAt + 10], [0, 1], clamp) : 0;
        return (
          <div key={i} style={{ width: size * 1.25, height: size * 1.25, borderRadius: size * 0.3, background: NH.plate, border: `2px solid ${d > 0.5 ? NH.cutDim : NH.plateEdge}`,
            display: "flex", alignItems: "center", justifyContent: "center", opacity: Math.min(1, k * 1.5), transform: `scale(${0.6 + 0.4 * k})`,
            boxShadow: `0 0 ${24 * (1 - d)}px ${NH.kinGlow}` }}>
            <Icon name="flat" size={size * 0.85} color={d > 0.5 ? NH.ghost : NH.kin} />
          </div>
        );
      })}
    </div>
  );
};

/** Family-tree lines drawn over footage: ВЫ in the middle, branches up / sideways / down (no labels, just the shape of a tree). */
export const TreeLines: React.FC<{ at: number; dur?: number; cx?: number; cy?: number; color?: string }> = ({ at, dur = 40, cx = 960, cy = 560, color = NH.kin }) => {
  const f = useCurrentFrame();
  const segs = [
    `M ${cx} ${cy} L ${cx} ${cy - 220}`, `M ${cx - 420} ${cy - 220} L ${cx + 420} ${cy - 220}`, `M ${cx - 420} ${cy - 220} L ${cx - 420} ${cy - 360}`,
    `M ${cx + 420} ${cy - 220} L ${cx + 420} ${cy - 360}`, `M ${cx} ${cy} L ${cx + 400} ${cy}`, `M ${cx} ${cy} L ${cx - 400} ${cy}`,
    `M ${cx} ${cy} L ${cx} ${cy + 230}`, `M ${cx - 400} ${cy} L ${cx - 400} ${cy + 230}`,
  ];
  const dots: [number, number][] = [[cx, cy], [cx - 420, cy - 360], [cx + 420, cy - 360], [cx + 400, cy], [cx - 400, cy], [cx, cy + 230], [cx - 400, cy + 230]];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {segs.map((d, i) => {
        const k = interpolate(f, [at + (i * dur) / segs.length, at + ((i + 1.6) * dur) / segs.length], [0, 1], { ...clamp, easing: ease.out });
        return <path key={i} d={d} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k}
          style={{ filter: `drop-shadow(0 0 10px ${NH.kinGlow})` }} />;
      })}
      {dots.map(([x, y], i) => {
        const k = interpolate(f, [at + (i * dur) / dots.length + 6, at + (i * dur) / dots.length + 14], [0, 1], { ...clamp, easing: ease.back });
        return <circle key={i} cx={x} cy={y} r={(i === 0 ? 30 : 20) * k} fill={i === 0 ? "#fff" : NH.kin} stroke="rgba(0,0,0,.5)" strokeWidth={3} />;
      })}
    </svg>
  );
};

// Japan centre line (lon, lat) for dot sampling: Kyushu → Honshu → Hokkaido; Shikoku separately.
const SPINE: [number, number][] = [[130.6, 31.8], [130.8, 32.8], [130.9, 33.5], [132.0, 34.3], [133.4, 34.6], [134.8, 34.75], [135.6, 34.8], [136.7, 35.1], [137.6, 35.3],
  [138.6, 35.6], [139.5, 35.8], [139.9, 36.4], [140.3, 37.4], [140.7, 38.4], [140.9, 39.4], [140.8, 40.4], [140.7, 40.9], [141.5, 42.9], [142.4, 43.3], [143.3, 43.4], [144.0, 43.5]];
const SHIKOKU: [number, number][] = [[132.8, 33.6], [133.5, 33.8], [134.2, 33.9]];
const POINTS = (() => {
  const r = rng(77); const pts: [number, number][] = [];
  const pool = [...SPINE, ...SPINE, ...SPINE.slice(8, 14), ...SPINE.slice(8, 14), ...SHIKOKU];
  for (let i = 0; i < 520; i++) {
    const a = pool[Math.floor(r() * (pool.length - 1))]; const b = SPINE[Math.min(SPINE.length - 1, SPINE.indexOf(a) + 1)] ?? a; const t = r();
    const lon = a[0] + (b[0] - a[0]) * t + (r() - 0.5) * 0.7, lat = a[1] + (b[1] - a[1]) * t + (r() - 0.5) * 0.55;
    pts.push(geo(lon, lat));
  }
  return pts;
})();
export const MapDots: React.FC<{ n1: number; a1: number; n2?: number; a2?: number; dur?: number; r?: number }> = ({ n1, a1, n2, a2, dur = 30, r = 5 }) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [a1, a1 + dur], [0, n1], clamp) + (n2 !== undefined && a2 !== undefined ? interpolate(f, [a2, a2 + dur], [0, n2 - n1], clamp) : 0));
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {POINTS.slice(0, n).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={i >= n1 ? NH.kin : "#F7D79A"} opacity={0.85} />)}
    </svg>
  );
};

export const NearBranch: React.FC<{ from: [number, number]; to: [number, number]; at: number; label: string; sub?: string; subAt?: number }> = ({ from, to, at, label, sub, subAt }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease.out });
  const n = interpolate(f, [at + 10, at + 20], [0, 1], { ...clamp, easing: ease.back });
  const s = subAt !== undefined ? interpolate(f, [subAt, subAt + 10], [0, 1], { ...clamp, easing: ease.out }) : 1;
  const d = `M ${from[0]} ${from[1]} C ${from[0]} ${(from[1] + to[1]) / 2}, ${to[0]} ${(from[1] + to[1]) / 2}, ${to[0]} ${to[1]}`;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={d} fill="none" stroke={NH.near} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k}
          style={{ filter: "drop-shadow(0 0 10px rgba(108,203,142,.5))" }} />
      </svg>
      <div style={{ position: "absolute", left: to[0], top: to[1], transform: `translate(-50%,-10%) scale(${0.7 + 0.3 * n})`, opacity: Math.min(1, n * 1.5), textAlign: "center",
        background: NH.nodeBg, border: `4px solid ${NH.near}`, borderRadius: 40, padding: "16px 34px", boxShadow: "0 14px 34px rgba(0,0,0,.6), 0 0 26px rgba(108,203,142,.35)" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: "#fff", whiteSpace: "nowrap" }}>{label}</div>
        {sub && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: NH.near, whiteSpace: "nowrap", marginTop: 4, opacity: s }}>{sub}</div>}
      </div>
    </>
  );
};
