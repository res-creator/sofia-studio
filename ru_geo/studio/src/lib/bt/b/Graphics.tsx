// Builder B (bt chapters 4–6) 2D pieces. Own copies, no shared file is edited.
//   Wisps2D      — SOFT breath / methane wisps for footage (director: the c0 2D puffs read as snow specks over crowds → fewer,
//                  larger, blurred, elongated wisps that curl and fade). color "232,116,42" = methane/fuel.
//   ReceiptPrint — SP14 thermal receipt that prints out of a slot (copy of the idea of lib/hg/Ticket.tsx, BT paper, torn edge).
//   Balance2D    — a brass beam balance; `tilt` −1..1 (positive = right pan goes DOWN), pans hold any node.
//   CowIcon / PersonIcon — flat silhouettes for the «1 корова ≈ 20 человек» balance (figurine-like person, no faces).
//   Molecule     — CO2 / CH4 ball-and-stick (flat shaded).
//   Newspaper2D  — our OWN invented newspaper (masthead invented, «ВЫДУМАННАЯ ГАЗЕТА» line), no real titles.
//   Parliament2D — generic columned building outline + a toy tractor rolling in (not any real parliament).
//   LuftSign     — own design road-style plate «LUFTKURORT» (no emblems).
//   TornInvoice  — the c0 invoice (InvoiceCard design) torn in two halves that fall apart.
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { FONT, ease } from "../../theme";
import { BT, clamp } from "../theme";
import { InvoiceCard, type InvRow } from "../Invoice";

export const Wisps2D: React.FC<{ points: [number, number][]; rate?: number; dir?: [number, number]; size?: number; life?: number; color?: string; opacity?: number; seed?: string; t0?: number }> = ({
  points, rate = 0.5, dir = [0, -160], size = 120, life = 2.8, color = "236,248,250", opacity = 0.32, seed = "w", t0 = 0,
}) => {
  const f = useCurrentFrame(); const t = f / 30 + t0;
  const els: React.ReactNode[] = [];
  const ang = Math.atan2(dir[1], dir[0]) * 180 / Math.PI;
  points.forEach(([x, y], i) => {
    const per = 1 / rate, ph = random(`${seed}${i}`) * per;
    for (let p = 0; p < Math.ceil(life / per) + 1; p++) {
      const birth = (Math.floor((t + ph) / per) - p) * per - ph, age = t - birth;
      if (age < 0 || age > life) continue;
      const u = age / life, go = 1 - Math.pow(1 - u, 2.2);
      for (let j = 0; j < 2; j++) {
        const r0 = random(`${seed}a${i}${p}${j}`), r1 = random(`${seed}b${i}${p}${j}`);
        const curl = Math.sin(u * 3.2 + r0 * 6) * size * 0.35 * u;
        const w = size * (0.55 + 1.6 * Math.sqrt(u)) * (0.8 + 0.4 * r1), h = w * (0.42 + 0.2 * r0);
        const cx = x + dir[0] * go * (0.8 + 0.4 * r1) + curl * Math.sin(ang * Math.PI / 180) + (j - 0.5) * size * 0.25;
        const cy = y + dir[1] * go * (0.8 + 0.4 * r1) - curl * Math.cos(ang * Math.PI / 180) * 0.4;
        const a = opacity * Math.min(1, age / 0.35) * Math.pow(1 - u, 1.3) * (j ? 0.7 : 1);
        els.push(<div key={`${i}-${p}-${j}`} style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: "50%",
          transform: `rotate(${ang + (r0 - 0.5) * 30}deg)`, filter: `blur(${(6 + size * 0.12 * (0.5 + u)).toFixed(1)}px)`,
          background: `radial-gradient(ellipse, rgba(${color},${a}) 0%, rgba(${color},${a * 0.5}) 40%, rgba(${color},0) 72%)` }} />);
      }
    }
  });
  return <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>{els}</div>;
};

export type ReceiptLine = { t: string; size?: number; bold?: boolean; big?: boolean; gap?: number; color?: string };
export const ReceiptPrint: React.FC<{ x: number; y: number; w?: number; at?: number; dur?: number; lines: ReceiptLine[]; paperH: number; rot?: number; lead?: number }> = ({
  x, y, w = 460, at = 0, dur = 40, lines, paperH, rot = 0, lead = 0,
}) => {
  const f = useCurrentFrame();
  // `lead` (editor pass): a first stretch of paper (fraction of paperH) feeds out over frames 1–14, so the slot is never empty at the cut
  const raw = Math.max(lead * interpolate(f, [1, 14], [0, 1], { ...clamp, easing: ease.out }), interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out }));
  const feed = raw - 0.012 * Math.max(0, Math.sin(f * 1.9)) * (raw < 1 ? 1 : 0);
  const shown = paperH * Math.max(0.05, feed);
  const teeth = Array.from({ length: 24 }, (_, i) => `${100 - (i / 23) * 100}% ${i % 2 ? 100 : 97}%`).join(",");
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w + 80, transform: `rotate(${rot}deg)` }}>
      <div style={{ position: "absolute", left: 40, top: 34, width: w, height: shown, overflow: "hidden", filter: "drop-shadow(0 26px 24px rgba(0,0,0,.45))" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: paperH, background: "linear-gradient(90deg,#ECEAE4,#FBFAF7 18%,#FFFFFF 50%,#F6F4EF 85%,#E5E2DA)",
          padding: "34px 30px", boxSizing: "border-box", color: BT.ink, clipPath: `polygon(0 0,100% 0,${teeth})` }}>
          {lines.map((l, i) => (
            <div key={i} style={{ fontFamily: FONT.head, fontWeight: l.bold || l.big ? 900 : 700, fontSize: l.size ?? (l.big ? 120 : 38), lineHeight: l.big ? 1.0 : 1.2,
              textAlign: "center", marginTop: l.gap ?? 10, color: l.color ?? BT.ink, letterSpacing: l.big ? -2 : 0.5, whiteSpace: "pre-line" }}>{l.t}</div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: w + 80, height: 60, borderRadius: 14, background: "linear-gradient(180deg,#5b636c,#2a2f35 60%,#1b1f23)",
        boxShadow: "0 10px 24px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.25)" }}>
        <div style={{ position: "absolute", left: 30, right: 30, top: 26, height: 10, borderRadius: 5, background: "#07080a", boxShadow: "inset 0 3px 4px rgba(0,0,0,.9)" }} />
      </div>
    </div>
  );
};

/** Beam balance centred at (x, y) = pivot top. tilt −1..1: positive → right pan lower. */
export const Balance2D: React.FC<{ x: number; y: number; w?: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode; at?: number }> = ({ x, y, w = 1100, tilt, left, right, at = -10 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const a = tilt * 9 * Math.PI / 180, hw = w / 2;
  const lx = -hw * Math.cos(a), ly = -hw * Math.sin(a), rx = hw * Math.cos(a), ry = hw * Math.sin(a);
  const brass = "linear-gradient(180deg,#F6DFA0,#C9973E 55%,#8A5F1E)";
  const pan = (px: number, py: number, node: React.ReactNode) => (
    <div style={{ position: "absolute", left: px - 230, top: py, width: 460, height: 300 }}>
      <svg width={460} height={300} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={230} y1={0} x2={40} y2={210} stroke="#E8C77A" strokeWidth={4} /><line x1={230} y1={0} x2={420} y2={210} stroke="#E8C77A" strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 10, top: 205, width: 440, height: 40, borderRadius: "0 0 220px 220px / 0 0 40px 40px", background: brass, boxShadow: "0 14px 24px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: 0, bottom: 95, width: 460, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>{node}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div style={{ position: "absolute", left: -18, top: 0, width: 36, height: 560, background: brass, borderRadius: 10, boxShadow: "0 10px 30px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: -150, top: 540, width: 300, height: 40, background: brass, borderRadius: 14 }} />
      <div style={{ position: "absolute", left: -hw, top: -10, width: w, height: 20, background: brass, borderRadius: 10, transform: `rotate(${tilt * 9}deg)`, boxShadow: "0 8px 20px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: -26, top: -26, width: 52, height: 52, borderRadius: "50%", background: brass, boxShadow: "0 4px 12px rgba(0,0,0,.5)" }} />
      {pan(lx, ly, left)}{pan(rx, ry, right)}
    </div>
  );
};

export const PersonIcon: React.FC<{ h?: number; color?: string }> = ({ h = 60, color = BT.breath }) => (
  <svg width={h * 0.5} height={h} viewBox="0 0 50 100" style={{ display: "block", filter: "drop-shadow(0 3px 4px rgba(0,0,0,.5))" }}>
    <circle cx={25} cy={15} r={13} fill={color} /><rect x={8} y={32} width={34} height={44} rx={14} fill={color} /><rect x={11} y={66} width={11} height={34} rx={5} fill={color} /><rect x={28} y={66} width={11} height={34} rx={5} fill={color} />
  </svg>
);
export const CowIcon: React.FC<{ w?: number; color?: string }> = ({ w = 300, color = BT.fossil }) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 200 124" style={{ display: "block", filter: "drop-shadow(0 6px 8px rgba(0,0,0,.5))" }}>
    <rect x={30} y={30} width={120} height={56} rx={24} fill={color} />
    <path d="M140 38 L172 26 Q190 24 192 40 L190 62 Q186 72 172 70 L150 64 Z" fill={color} />
    <path d="M168 26 L160 10 M180 26 L188 10" stroke={color} strokeWidth={6} strokeLinecap="round" />
    {[40, 62, 112, 134].map((x) => <rect key={x} x={x} y={76} width={13} height={46} rx={5} fill={color} />)}
    <path d="M30 44 Q14 50 16 80" stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" />
    <ellipse cx={86} cy={52} rx={16} ry={11} fill="rgba(255,255,255,.35)" /><ellipse cx={116} cy={66} rx={10} ry={7} fill="rgba(255,255,255,.3)" />
  </svg>
);

const Ball: React.FC<{ x: number; y: number; r: number; c: string; label?: string }> = ({ x, y, r, c, label }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #fff 0%, ${c} 38%, rgba(0,0,0,.55) 120%)`,
    boxShadow: `0 10px 26px rgba(0,0,0,.5)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: r * 0.9, color: "rgba(0,0,0,.6)" }}>{label}</div>
);
/** CO2 (O=C=O, white) or CH4 (C + 4 H, orange). Centre (x, y); `spin` rad; `k` 0..1 build. */
export const Molecule: React.FC<{ kind: "co2" | "ch4"; x: number; y: number; s?: number; spin?: number; k?: number }> = ({ kind, x, y, s = 1, spin = 0, k = 1 }) => {
  const parts = kind === "co2"
    ? [{ a: 0, d: 0, r: 70, c: "#9aa3ab", l: "C" }, { a: 0, d: 150, r: 62, c: BT.breath, l: "O" }, { a: Math.PI, d: 150, r: 62, c: BT.breath, l: "O" }]
    : [{ a: 0, d: 0, r: 72, c: BT.fossil, l: "C" }, ...[0.3, 2.0, 3.5, 5.0].map((a, i) => ({ a, d: 135, r: 44, c: "#FFD9B8", l: "H" }))];
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s * (0.6 + 0.4 * k)})`, opacity: k }}>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "visible" }}>
        {parts.slice(1).map((p, i) => <line key={i} x1={0} y1={0} x2={Math.cos(p.a + spin) * p.d} y2={Math.sin(p.a + spin) * p.d * 0.8} stroke="#ddd" strokeWidth={16} strokeLinecap="round" />)}
      </svg>
      {parts.slice(1).filter((p) => Math.sin(p.a + spin) < 0).map((p, i) => <Ball key={`b${i}`} x={Math.cos(p.a + spin) * p.d} y={Math.sin(p.a + spin) * p.d * 0.8} r={p.r} c={p.c} label={p.l} />)}
      <Ball x={0} y={0} r={parts[0].r} c={parts[0].c} label={parts[0].l} />
      {parts.slice(1).filter((p) => Math.sin(p.a + spin) >= 0).map((p, i) => <Ball key={`f${i}`} x={Math.cos(p.a + spin) * p.d} y={Math.sin(p.a + spin) * p.d * 0.8} r={p.r} c={p.c} label={p.l} />)}
    </div>
  );
};

/** Our invented newspaper page (A3-ish, w px wide). Headline appears whole. */
export const Newspaper2D: React.FC<{ x: number; y: number; w?: number; rot?: number; at?: number; headline: string }> = ({ x, y, w = 900, rot = -4, at = 0, headline }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease.out });
  const spin = (1 - k) * 200;
  const lines = (n: number, seed: string) => Array.from({ length: n }, (_, i) => <div key={i} style={{ height: 9, margin: "11px 0", borderRadius: 4, background: "rgba(40,36,30,.32)", width: `${70 + 30 * random(seed + i)}%` }} />);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 1.12, transform: `rotate(${rot + spin}deg) scale(${0.2 + 0.8 * k})`, opacity: Math.min(1, k * 2),
      background: "linear-gradient(135deg,#EEE7D6,#E2D8C1)", boxShadow: "0 30px 60px rgba(0,0,0,.55)", padding: "38px 44px", boxSizing: "border-box", color: "#1d1a15" }}>
      <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 700, fontSize: 66, textAlign: "center", letterSpacing: 2, borderBottom: "4px double #1d1a15", paddingBottom: 10 }}>Утренний листок</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: BT.stamp, marginTop: 8 }}><span>ВЫДУМАННАЯ ГАЗЕТА</span><span>2003</span></div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 112, lineHeight: 1.0, marginTop: 24, letterSpacing: -1 }}>{headline}</div>
      <div style={{ display: "flex", gap: 30, marginTop: 26 }}>
        <div style={{ flex: 1.2 }}>
          <div style={{ height: 300, background: "linear-gradient(180deg,#9fb08a,#6f8560)", position: "relative", overflow: "hidden" }}>
            {[[60, 190], [170, 210], [290, 180], [380, 220]].map(([sx, sy], i) => <div key={i} style={{ position: "absolute", left: sx, top: sy, width: 90, height: 56, borderRadius: 30, background: "#f3efe6" }} />)}
          </div>
          {lines(4, "a")}
        </div>
        <div style={{ flex: 1 }}>{lines(13, "b")}</div>
      </div>
    </div>
  );
};

/** Generic columned building outline (no real parliament), white line art; a toy tractor rolls to its steps (tractor x 0..1 = `roll`). */
export const Parliament2D: React.FC<{ x: number; y: number; w?: number; at?: number; roll: number; toy?: boolean }> = ({ x, y, w = 1200, at = 0, roll, toy = true }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: ease.inOut });
  const s = w / 1200;
  const L = 6000;
  const stroke = { fill: "none", stroke: "#fff", strokeWidth: 6, strokeLinejoin: "round" as const, strokeDasharray: L, strokeDashoffset: L * (1 - draw) };
  const tx = -300 + roll * 640;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 600 * s }}>
      <svg width={w} height={600 * s} viewBox="0 0 1200 600" style={{ overflow: "visible", filter: "drop-shadow(0 0 12px rgba(127,214,217,.5))" }}>
        <path {...stroke} d="M240 470 L960 470 M220 500 L980 500 M200 530 L1000 530 M260 470 L260 260 L940 260 L940 470 M240 260 L600 140 L960 260 Z" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} {...stroke} d={`M${310 + i * 83} 280 L${310 + i * 83} 460`} />)}
        <path {...stroke} d="M520 150 Q600 40 680 150 M600 60 L600 30" />
        {toy && <g transform={`translate(${tx},0)`}>
          <rect x={0} y={448} width={150} height={52} rx={10} fill="#3FA34D" />
          <rect x={90} y={404} width={62} height={58} rx={8} fill="#3FA34D" /><rect x={100} y={412} width={42} height={30} rx={4} fill="#BFE3F5" />
          <circle cx={120} cy={512} r={34} fill="#222" stroke="#999" strokeWidth={6} /><circle cx={28} cy={520} r={22} fill="#222" stroke="#999" strokeWidth={5} />
          <rect x={10} y={420} width={10} height={32} fill="#555" />
        </g>}
      </svg>
    </div>
  );
};

export const LuftSign: React.FC<{ x: number; y: number; at?: number; w?: number }> = ({ x, y, at = 0, w = 720 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${0.7 + 0.3 * k}) rotate(${(1 - k) * -6}deg)`, opacity: Math.min(1, k * 2), transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: w / 2 - 14, top: 150, width: 28, height: 360, background: "linear-gradient(90deg,#8a8f96,#d5d9de,#7d838a)" }} />
      <div style={{ position: "relative", background: "#F7F7F2", border: "14px solid #1F6B3A", borderRadius: 18, padding: "22px 30px", textAlign: "center",
        boxShadow: "0 24px 50px rgba(0,0,0,.5)" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 78, color: "#1F6B3A", letterSpacing: 2, lineHeight: 1 }}>LUFTKURORT</div>
      </div>
    </div>
  );
};

/** The invoice torn in two: halves rotate/fall apart after `tearAt` (jagged tear line down the middle). */
export const TornInvoice: React.FC<{ x: number; y: number; w?: number; tearAt: number; total?: string; rows?: InvRow[] }> = ({ x, y, w = 620, tearAt, total, rows }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [tearAt, tearAt + 22], [0, 1], { ...clamp, easing: ease.in });
  const crack = interpolate(f, [tearAt - 8, tearAt], [0, 1], clamp);
  const pts = Array.from({ length: 15 }, (_, i) => [50 + (i % 2 ? 3 : -3) * (0.6 + random(`t${i}`)), (i / 14) * 100]);
  const leftPoly = `polygon(0 0, ${pts.map(([a, b]) => `${a}% ${b}%`).join(",")}, 0 100%)`;
  const rightPoly = `polygon(100% 0, ${pts.map(([a, b]) => `${a}% ${b}%`).join(",")}, 100% 100%)`;
  const half = (poly: string, dir: number) => (
    <div style={{ position: "absolute", inset: 0, clipPath: poly, transform: `translate(${dir * (p * 260 + crack * 6)}px, ${p * p * 520}px) rotate(${dir * (p * 22 + crack * 1.5)}deg)`,
      transformOrigin: `${50 + dir * 50}% 0%` }}>
      <InvoiceCard x={0} y={0} w={w} at={-30} rot={0} rowsAt={-99} totalAt={-99} total={total} rows={rows} />
    </div>
  );
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 1.414 }}>{half(leftPoly, -1)}{half(rightPoly, 1)}</div>;
};
