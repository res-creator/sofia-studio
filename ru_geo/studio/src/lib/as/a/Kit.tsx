// Builder A extensions for «ai_stipend» chapters 1–4 (2D only, no WebGL). Uses the director's kit read-only.
//   ChinaMap   — SP4: our own simplified outline of eastern China (no satellite / map brand), token hexes light per university.
//   TokenSplit — SP5: a Russian word splits into token chunks (hex over each chunk).
//   LampGrid   — SP6: 9 × 3 desk lamps light one by one (27 people reading round the clock).
//   Receipt    — paper receipt card (no app UI): rows appear one by one.
//   Plates     — SP10: 40 lunch plates seen from above; one gets eaten.
//   SheetGrid  — a neutral spreadsheet-like grid (no app UI) whose cells fill.
//   Darken     — multiply layer for footage under graphics (first child of <Footage>, like as_c0).
//   Chip       — small rounded label with a token hex / icon.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { AS, clamp, ease, rng } from "../theme";
import { TokenHex } from "../Meter";

export const Darken: React.FC<{ a?: number; side?: "left" | "right" | "all" | "bottom" }> = ({ a = 0.6, side = "all" }) => (
  <AbsoluteFill style={{ background: side === "all" ? `rgba(4,10,16,${a})` : side === "bottom"
    ? `linear-gradient(0deg, rgba(4,10,16,${a}) 0%, rgba(4,10,16,${a * 0.5}) 40%, rgba(0,0,0,0) 70%)`
    : `linear-gradient(${side === "right" ? 270 : 90}deg, rgba(4,10,16,${a}) 0%, rgba(4,10,16,${a * 0.6}) 40%, rgba(0,0,0,0) 70%)` }} />
);

export const Chip: React.FC<{ text: string; x: number; y: number; at: number; size?: number; color?: string; icon?: "hex" | "gift" | "antenna" | "lock" | "none"; anchor?: "left" | "center" | "right"; out?: number }> = ({
  text, x, y, at, size = 46, color = AS.token, icon = "hex", anchor = "left", out,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const o = interpolate(f, [at, at + 4], [0, 1], clamp) * (out !== undefined ? interpolate(f, [out, out + 8], [1, 0], clamp) : 1);
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  const s = size * 1.1;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${tx}) scale(${0.85 + 0.15 * k})`, transformOrigin: "0 50%", opacity: o,
      display: "flex", alignItems: "center", gap: size * 0.4, background: "rgba(8,16,22,.88)", border: `2px solid ${color}88`, borderRadius: size,
      padding: `${size * 0.26}px ${size * 0.6}px ${size * 0.26}px ${size * 0.34}px`, boxShadow: "0 14px 40px rgba(0,0,0,.55)", whiteSpace: "nowrap" }}>
      {icon !== "none" && <svg width={s} height={s} style={{ flex: "none" }}>
        {icon === "hex" && <TokenHex x={s / 2} y={s / 2} r={s * 0.42} glow={0} color={color} />}
        {icon === "gift" && <g stroke={color} strokeWidth={4} fill="none" strokeLinejoin="round">
          <rect x={s * 0.14} y={s * 0.42} width={s * 0.72} height={s * 0.46} rx={4} /><rect x={s * 0.08} y={s * 0.28} width={s * 0.84} height={s * 0.16} rx={3} />
          <line x1={s / 2} y1={s * 0.28} x2={s / 2} y2={s * 0.88} /><path d={`M ${s / 2} ${s * 0.28} C ${s * 0.3} ${s * 0.05}, ${s * 0.18} ${s * 0.25}, ${s / 2} ${s * 0.28} C ${s * 0.7} ${s * 0.05}, ${s * 0.82} ${s * 0.25}, ${s / 2} ${s * 0.28}`} /></g>}
        {icon === "antenna" && <g stroke={color} strokeWidth={4} fill="none" strokeLinecap="round">
          <path d={`M ${s * 0.3} ${s * 0.9} L ${s / 2} ${s * 0.3} L ${s * 0.7} ${s * 0.9} M ${s * 0.37} ${s * 0.7} L ${s * 0.63} ${s * 0.7}`} />
          <path d={`M ${s * 0.3} ${s * 0.22} A ${s * 0.25} ${s * 0.25} 0 0 1 ${s * 0.7} ${s * 0.22}`} /><path d={`M ${s * 0.18} ${s * 0.12} A ${s * 0.4} ${s * 0.4} 0 0 1 ${s * 0.82} ${s * 0.12}`} /></g>}
        {icon === "lock" && <g stroke={color} strokeWidth={4} fill="none"><rect x={s * 0.2} y={s * 0.46} width={s * 0.6} height={s * 0.42} rx={6} fill={`${color}33`} />
          <path d={`M ${s * 0.32} ${s * 0.46} V ${s * 0.32} A ${s * 0.18} ${s * 0.18} 0 0 1 ${s * 0.68} ${s * 0.32} V ${s * 0.46}`} /></g>}
      </svg>}
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#fff", letterSpacing: 1 }}>{text}</div>
    </div>
  );
};

// ---------- SP4: eastern China (our own simplified coastline; lon/lat → px) ----------
const K = 40, X0 = 560, Y0 = 110;
export const P = (lon: number, lat: number) => [X0 + (lon - 104) * K, Y0 + (42 - lat) * K] as const;
const COAST: [number, number][] = [[124.4, 40.1], [122.9, 39.6], [121.6, 38.9], [121.2, 39.5], [122.2, 40.6], [121.1, 41.0], [119.6, 39.9], [117.7, 39.0],
  [117.5, 38.3], [118.7, 37.6], [119.9, 37.2], [120.8, 37.8], [122.1, 37.5], [122.6, 37.0], [121.0, 36.6], [120.4, 36.1], [119.5, 35.4], [119.4, 34.6],
  [120.4, 33.6], [120.9, 32.6], [121.9, 31.8], [121.9, 31.0], [121.0, 30.6], [121.9, 29.9], [121.6, 28.6], [120.9, 27.9], [119.7, 26.1], [118.9, 25.2],
  [118.1, 24.5], [116.7, 23.4], [115.4, 22.8], [114.2, 22.3], [113.3, 22.0], [111.8, 21.6], [110.4, 21.2], [109.7, 21.5], [108.4, 21.6], [106.7, 22.0]];
export const CITY = {
  beijing: { lon: 116.4, lat: 39.9, name: "ПЕКИН" }, shanghai: { lon: 121.5, lat: 31.2, name: "ШАНХАЙ" },
  hefei: { lon: 117.3, lat: 31.8, name: "ХЭФЭЙ" }, changsha: { lon: 112.9, lat: 28.2, name: "ЧАНША" },
} as const;
export type CityKey = keyof typeof CITY;
const OFF = [[0, 0], [52, 0], [26, -45], [26, 45]];

export const ChinaMap: React.FC<{ at: number; hexes: { c: CityKey; i: number; at: number }[]; labels?: { c: CityKey; at: number; side?: "l" | "r" }[]; dim?: number }> = ({ at, hexes, labels = [], dim = 1 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease.out });
  const pts = COAST.map(([a, b]) => P(a, b));
  const d = "M " + pts.map((p) => `${p[0]} ${p[1]}`).join(" L ");
  const land = `${d} L ${P(90, 21.5)[0]} ${P(90, 21.5)[1]} L ${P(90, 47)[0]} ${P(90, 47)[1]} L ${P(124.4, 47)[0]} ${P(124.4, 47)[1]} Z`;
  const len = 3200;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: dim }}>
      <defs><linearGradient id="asLand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(63,224,208,0)" /><stop offset=".5" stopColor="rgba(63,224,208,.05)" /><stop offset="1" stopColor="rgba(63,224,208,.14)" /></linearGradient></defs>
      <path d={land} fill="url(#asLand)" opacity={k} />
      <path d={d} fill="none" stroke="rgba(160,240,232,.75)" strokeWidth={4} strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
      <text x={P(124.5, 27.5)[0]} y={P(124.5, 27.5)[1]} fontFamily={FONT.head} fontWeight={700} fontSize={40} fill="rgba(255,255,255,.28)" letterSpacing={6} opacity={k}>МОРЕ</text>
      {hexes.map((h, j) => {
        const c = CITY[h.c]; const [x, y] = P(c.lon, c.lat); const o = OFF[h.i % OFF.length];
        const a = interpolate(f, [h.at, h.at + 8], [0, 1], { ...clamp, easing: ease.back });
        const glow = interpolate(f, [h.at, h.at + 6, h.at + 24], [0, 1, 0.5], clamp);
        return a > 0 ? <g key={j} transform={`translate(${x + o[0]},${y + o[1]}) scale(${a})`}>
          <circle r={46} fill={AS.token} opacity={0.18 * glow} /><TokenHex x={0} y={0} r={24} glow={0.4} />
        </g> : null;
      })}
      {labels.map((l, j) => {
        const c = CITY[l.c]; const [x, y] = P(c.lon, c.lat); const o = interpolate(f, [l.at, l.at + 8], [0, 1], clamp);
        const left = l.side === "l";
        return <text key={j} x={left ? x - 46 : x + 98} y={y + 15} textAnchor={left ? "end" : "start"} fontFamily={FONT.head} fontWeight={900} fontSize={46} fill="#fff" opacity={o}
          style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.75)", strokeWidth: 8 }}>{c.name}</text>;
      })}
    </svg>
  );
};

// ---------- SP5: a word → tokens ----------
export const TokenSplit: React.FC<{ chunks: string[]; x: number; y: number; at: number; splitAt: number; size?: number }> = ({ chunks, x, y, at, splitAt, size = 190 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const s = interpolate(f, [splitAt, splitAt + 14], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translateX(-50%)", display: "flex", alignItems: "flex-end", gap: 70 * s, opacity: k }}>
      {chunks.map((c, i) => {
        const hk = interpolate(f, [splitAt + 6 + i * 5, splitAt + 14 + i * 5], [0, 1], { ...clamp, easing: ease.back });
        const col = i % 2 ? "#E9FFFC" : AS.token;
        return (
          <div key={i} style={{ position: "relative", textAlign: "center" }}>
            <svg width={120} height={120} style={{ position: "absolute", left: "50%", top: -150, marginLeft: -60, overflow: "visible", opacity: hk, transform: `scale(${hk})` }}>
              <TokenHex x={60} y={60} r={46} color={col} />
            </svg>
            <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1, color: "#fff", padding: `${10 * s}px ${22 * s}px`,
              border: `${5 * s}px solid ${s > 0.02 ? col : "transparent"}`, borderRadius: 26, background: `rgba(63,224,208,${0.08 * s})`,
              textShadow: "0 8px 30px rgba(0,0,0,.6)" }}>{c}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- SP6: 27 lamps ----------
export const LampGrid: React.FC<{ x: number; y: number; at: number; step?: number; cols?: number; rows?: number; cell?: number }> = ({ x, y, at, step = 2, cols = 9, rows = 3, cell = 120 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={cols * cell} height={rows * cell} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const cx = (i % cols) * cell + cell / 2, cy = Math.floor(i / cols) * cell + cell / 2;
        const on = interpolate(f, [at + i * step, at + i * step + 5], [0, 1], clamp);
        const flick = 0.92 + 0.08 * Math.sin(f * 0.3 + i);
        return <g key={i}>
          <circle cx={cx} cy={cy + 6} r={cell * 0.5} fill="rgba(255,196,110,.35)" opacity={on * 0.5 * flick} style={{ filter: "blur(12px)" }} />
          <path d={`M ${cx - 26} ${cy + 4} L ${cx - 14} ${cy - 26} L ${cx + 14} ${cy - 26} L ${cx + 26} ${cy + 4} Z`} fill={on > 0.5 ? "#FFD08A" : "#2A3540"} stroke="rgba(255,255,255,.35)" strokeWidth={2} />
          <rect x={cx - 3} y={cy + 4} width={6} height={26} fill="#56616B" /><rect x={cx - 20} y={cy + 30} width={40} height={6} rx={3} fill="#56616B" />
          <path d={`M ${cx - 26} ${cy + 4} L ${cx - 46} ${cy + 44} L ${cx + 46} ${cy + 44} L ${cx + 26} ${cy + 4} Z`} fill="rgba(255,208,138,.18)" opacity={on * flick} />
        </g>;
      })}
    </svg>
  );
};

// ---------- receipt (paper, no app UI) ----------
export const Receipt: React.FC<{ x: number; y: number; at: number; w?: number; title: string; rows: { l: string; r: string; at: number; hl?: boolean }[]; foot?: { text: string; at: number } }> = ({
  x, y, at, w = 760, title, rows, foot,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translateY(${(1 - k) * 120}px) rotate(-1.5deg)`, opacity: k,
      background: `linear-gradient(175deg, ${AS.paper}, ${AS.paperShade})`, padding: "40px 50px 56px", boxShadow: "0 40px 80px rgba(0,0,0,.55)",
      clipPath: "polygon(0 0,100% 0,100% 100%,95% 97%,90% 100%,85% 97%,80% 100%,75% 97%,70% 100%,65% 97%,60% 100%,55% 97%,50% 100%,45% 97%,40% 100%,35% 97%,30% 100%,25% 97%,20% 100%,15% 97%,10% 100%,5% 97%,0 100%)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: AS.ink, letterSpacing: 4, textAlign: "center", borderBottom: `3px dashed ${AS.inkDim}`, paddingBottom: 18, marginBottom: 18 }}>{title}</div>
      {rows.map((r, i) => {
        const o = interpolate(f, [r.at, r.at + 8], [0, 1], { ...clamp, easing: ease.out });
        return <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 30, opacity: o, transform: `translateX(${(1 - o) * -20}px)`,
          fontFamily: FONT.head, fontWeight: r.hl ? 900 : 700, fontSize: r.hl ? 66 : 44, color: r.hl ? AS.bad : AS.ink, marginTop: 10 }}>
          <span style={{ fontSize: 42, fontWeight: 700, color: AS.inkDim }}>{r.l}</span><span style={{ whiteSpace: "nowrap" }}>{r.r}</span></div>;
      })}
      {foot && <div style={{ marginTop: 22, paddingTop: 16, borderTop: `3px dashed ${AS.inkDim}`, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: AS.tokenDeep,
        opacity: interpolate(f, [foot.at, foot.at + 8], [0, 1], clamp) }}>{foot.text}</div>}
    </div>
  );
};

// ---------- SP10: 40 lunches ----------
export const Plates: React.FC<{ x: number; y: number; at: number; eatAt: number; cols?: number; rows?: number; cell?: number }> = ({ x, y, at, eatAt, cols = 10, rows = 4, cell = 150 }) => {
  const f = useCurrentFrame();
  const R = rng(5);
  const foods = Array.from({ length: cols * rows }, () => [R(), R(), R()]);
  const eat = interpolate(f, [eatAt, eatAt + 18], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <svg width={cols * cell} height={rows * cell} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {foods.map(([a, b, c], i) => {
        const cx = (i % cols) * cell + cell / 2, cy = Math.floor(i / cols) * cell + cell / 2;
        const o = interpolate(f, [at + i * 0.8, at + i * 0.8 + 6], [0, 1], { ...clamp, easing: ease.back });
        const mine = i === 13; const full = mine ? 1 - eat : 1;
        return <g key={i} transform={`translate(${cx},${cy}) scale(${o})`}>
          <circle r={cell * 0.44} fill="#E9EEF2" stroke={mine && eat > 0 ? AS.token : "rgba(0,0,0,.25)"} strokeWidth={mine && eat > 0 ? 6 : 2} />
          <circle r={cell * 0.32} fill="#D3DAE0" />
          <g opacity={full}>
            <circle cx={-14} cy={-6} r={cell * 0.14} fill={a > 0.5 ? "#E8A23B" : "#C9653C"} />
            <circle cx={16} cy={-10} r={cell * 0.11} fill="#6DAA4C" />
            <ellipse cx={4} cy={18} rx={cell * 0.16} ry={cell * 0.09} fill={b > 0.5 ? "#F3E2B3" : "#E7CF8A"} />
            {c > 0.6 && <circle cx={-20} cy={20} r={cell * 0.06} fill="#B83A3A" />}
          </g>
        </g>;
      })}
    </svg>
  );
};

// ---------- neutral spreadsheet grid ----------
export const SheetGrid: React.FC<{ x: number; y: number; at: number; cols?: number; rows?: number; cw?: number; ch?: number }> = ({ x, y, at, cols = 6, rows = 7, cw = 170, ch = 66 }) => {
  const f = useCurrentFrame();
  const R = rng(9);
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: cols * cw, height: rows * ch, opacity: k, background: "rgba(14,22,28,.92)", border: `1.5px solid ${AS.uiEdge}`, borderRadius: 18, overflow: "hidden",
      boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols); const v = R();
        const o = interpolate(f, [at + 4 + i * 0.6, at + 10 + i * 0.6], [0, 1], clamp);
        return <div key={i} style={{ position: "absolute", left: c * cw, top: r * ch, width: cw, height: ch, borderRight: "1px solid rgba(255,255,255,.08)", borderBottom: "1px solid rgba(255,255,255,.08)",
          background: r === 0 ? "rgba(63,224,208,.12)" : undefined, display: "flex", alignItems: "center", padding: "0 18px" }}>
          <div style={{ height: 14, width: `${r === 0 ? 70 : 30 + v * 60}%`, borderRadius: 7, background: r === 0 ? AS.token : c === 0 ? "rgba(255,255,255,.5)" : "rgba(255,255,255,.22)", opacity: o }} />
        </div>;
      })}
    </div>
  );
};
export { C };
