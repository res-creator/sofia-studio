// Builder A fast-2D pieces for chapters 1–3 (all frame-driven, no random glyphs, text ≥ 38 px):
//   TracerBody  — SP5: a human silhouette holding two kinds of tagged atoms (teal H-2 / orange O-18). Teal leaves only as water drops;
//                 orange leaves as water drops AND as breath puffs from the mouth → fewer orange remain.
//   RemainBars  — two «what is left» bars (teal vs orange) with the gap marked = exhaled CO2.
//   RankBars    — SP6: ranked horizontal bars whose rows can SLIDE to a new rank (the breath row pushes Russia down).
//   Balance2D   — SP8: a beam balance with two hanging tags (name + grams), tilt −1..1.
//   ShareStrip  — one long bar with a highlighted sliver (≈ 2 %).
//   CoinClock   — SP10: a clock face whose sweeping hand fills a ruble coin in 4 hours.
//   Stamp2D     — a rubber-stamp word that slams down (green «0 ₽», «ВЫДОХНУЛ»).
//   SubPill     — our own subscribe pill (no platform UI copy).
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../../theme";
import { BT, clamp } from "../theme";

const label = (size: number, color = "#fff"): React.CSSProperties => ({ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color, whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.85)", letterSpacing: 1 });

// ---------------- SP5 ----------------
const BODY = "M100 18 C116 18 126 30 126 46 C126 62 116 74 100 74 C84 74 74 62 74 46 C74 30 84 18 100 18 Z M64 86 C76 80 124 80 136 86 C152 94 160 110 162 130 L170 220 C171 230 160 234 156 224 L144 150 L142 250 L136 360 C135 372 118 372 118 360 L110 262 L90 262 L82 360 C82 372 65 372 64 360 L58 250 L56 150 L44 224 C40 234 29 230 30 220 L38 130 C40 110 48 94 64 86 Z";
export const TracerBody: React.FC<{ x: number; y: number; h?: number; at?: number; outAt?: number; n?: number }> = ({ x, y, h = 760, at = 0, outAt = 20, n = 16 }) => {
  const f = useCurrentFrame();
  const s = h / 380, k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < n * 2; i++) {
    const teal = i % 2 === 0;
    const bx = 70 + random(`tb${i}`) * 60, by = 100 + random(`tby${i}`) * 140;
    // leave schedule: teal → only water (down, drop); orange → half water (down), half breath (up through the head)
    const leaveF = outAt + (i * 3.1) % 120;
    const leaves = teal ? i % 4 === 0 : i % 4 === 1 || i % 4 === 3;
    const viaBreath = !teal && i % 4 === 3;
    const u = leaves ? interpolate(f, [leaveF, leaveF + 26], [0, 1], { ...clamp, easing: ease.in }) : 0;
    const px = viaBreath ? bx + (126 - bx) * Math.min(1, u * 1.6) + 120 * Math.max(0, u - 0.6) : bx + (u > 0 ? (random(`tx${i}`) - 0.5) * 30 * u : 0);
    const py = viaBreath ? by + (52 - by) * Math.min(1, u * 1.6) - 40 * Math.max(0, u - 0.6) : by + 220 * u;
    const col = teal ? BT.breathTint : BT.fossil;
    const o = k * (u >= 1 ? 0 : 1) * (viaBreath ? 1 - Math.max(0, u - 0.7) * 3 : 1);
    dots.push(<circle key={i} cx={px} cy={py} r={viaBreath && u > 0.6 ? 7 + 18 * (u - 0.6) : 6.5} fill={col} opacity={viaBreath && u > 0.6 ? o * 0.6 : o}
      style={{ filter: `drop-shadow(0 0 6px ${col})` }} />);
    if (leaves && !viaBreath && u > 0.55 && u < 1) dots.push(<path key={`d${i}`} d={`M${px} ${py - 14} C${px + 7} ${py - 2} ${px + 7} ${py + 6} ${px} ${py + 8} C${px - 7} ${py + 6} ${px - 7} ${py - 2} ${px} ${py - 14} Z`} fill="rgba(160,210,255,.7)" />);
  }
  return (
    <svg width={200 * s} height={400 * s} viewBox="0 0 200 400" style={{ position: "absolute", left: x - 100 * s, top: y, overflow: "visible", opacity: k }}>
      <path d={BODY} fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.85)" strokeWidth={2.2} />
      {dots}
    </svg>
  );
};

export const RemainBars: React.FC<{ x: number; y: number; at: number; gapAt: number; h?: number }> = ({ x, y, at, gapAt, h = 420 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 40], [1, 0], { ...clamp, easing: ease.inOut });
  const hb = (v: number) => h * (0.35 + 0.65 * v);
  const teal = hb(0.55 + 0.45 * k), org = hb(0.3 + 0.7 * k);
  const g = interpolate(f, [gapAt, gapAt + 10], [0, 1], { ...clamp, easing: ease.out });
  const bar = (left: number, hh: number, col: string, name: string) => (
    <div style={{ position: "absolute", left, bottom: 0, width: 160 }}>
      <div style={{ height: hh, background: col, borderRadius: "12px 12px 0 0", boxShadow: `0 0 26px ${col}` }} />
      <div style={{ ...label(38), position: "absolute", top: "100%", marginTop: 12, width: 300, left: -70, textAlign: "center" }}>{name}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 520, height: h }}>
      {bar(0, teal, BT.breathTint, "ВОДОРОД")}
      {bar(330, org, BT.fossil, "КИСЛОРОД")}
      {/* gap bracket between the two tops = exhaled CO2 */}
      <div style={{ position: "absolute", left: 330, bottom: org, width: 160, height: Math.max(0, teal - org), border: `4px dashed ${BT.breath}`, borderBottom: "none", opacity: g, borderRadius: "10px 10px 0 0" }} />
      <div style={{ ...label(44, BT.breath), position: "absolute", left: 520, bottom: org + (teal - org) / 2 - 26, opacity: g }}>= ВЫДОХНУТЫЙ CO2</div>
    </div>
  );
};

// ---------------- SP6 ----------------
export type RankRow = { name: string; v: number; breath?: boolean; at: number; rankFrom?: number; rankTo?: number; moveAt?: number };
export const RankBars: React.FC<{ x: number; y: number; w: number; rows: RankRow[]; rowH?: number; lab?: number }> = ({ x, y, w, rows, rowH = 112, lab = 400 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      {rows.map((r) => {
        const k = interpolate(f, [r.at, r.at + 12], [0, 1], { ...clamp, easing: ease.out });
        const m = r.moveAt !== undefined ? interpolate(f, [r.moveAt, r.moveAt + 12], [0, 1], { ...clamp, easing: ease.inOut }) : 0;
        const rank = (r.rankFrom ?? 0) + ((r.rankTo ?? r.rankFrom ?? 0) - (r.rankFrom ?? 0)) * m;
        const col = r.breath ? BT.breathTint : "rgba(255,255,255,0.8)";
        return (
          <div key={r.name} style={{ position: "absolute", top: rank * rowH, left: 0, width: w, height: rowH - 22, opacity: Math.min(1, k * 2), transform: r.breath ? `translateX(${(1 - k) * 260}px)` : undefined }}>
            <div style={{ ...label(44, r.breath ? BT.breath : "#fff"), fontWeight: r.breath ? 900 : 700, position: "absolute", left: 0, width: lab - 30, textAlign: "right", lineHeight: `${rowH - 22}px` }}>{r.name}</div>
            <div style={{ position: "absolute", left: lab, top: 8, height: rowH - 38, width: Math.max(6, (w - lab) * r.v * k), borderRadius: 10, background: col, boxShadow: r.breath ? `0 0 34px ${BT.breathTint}` : "0 8px 20px rgba(0,0,0,.4)" }} />
          </div>
        );
      })}
    </div>
  );
};

// ---------------- SP8 ----------------
export const Balance2D: React.FC<{ x: number; y: number; w?: number; tilt: number; at?: number; a: { name: string; v: string; color?: string; at: number }; b: { name: string; v: string; color?: string; at: number } }> = ({ x, y, w = 980, tilt, at = 0, a, b }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const ang = tilt * 12 * Math.PI / 180, half = w / 2;
  const end = (s: number) => ({ x: s * half * Math.cos(ang), y: s * half * Math.sin(ang) });
  const pan = (s: number, d: { name: string; v: string; color?: string; at: number }) => {
    const e = end(s), kk = interpolate(f, [d.at, d.at + 10], [0, 1], { ...clamp, easing: ease.back });
    return (
      <div key={s} style={{ position: "absolute", left: half + e.x - 190, top: e.y, width: 380 }}>
        <div style={{ position: "absolute", left: 189, top: 0, width: 3, height: 120, background: "rgba(255,255,255,.85)" }} />
        <div style={{ position: "absolute", left: 0, top: 120, width: 380, height: 210, borderRadius: 26, background: "rgba(8,16,28,.86)", border: `3px solid ${d.color ?? BT.breath}`,
          boxShadow: `0 16px 40px rgba(0,0,0,.5), 0 0 30px ${d.color ?? BT.breath}55`, transform: `scale(${0.6 + 0.4 * kk})`, opacity: kk, transformOrigin: "50% 0", textAlign: "center" }}>
          <div style={{ ...label(40), marginTop: 26 }}>{d.name}</div>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 96, color: C.lime, WebkitTextStroke: `5px ${C.limeOutline}`, paintOrder: "stroke fill", lineHeight: 1.15 }}>{d.v}</div>
        </div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: x - half, top: y, width: w, height: 600, opacity: k }}>
      <div style={{ position: "absolute", left: half - 10, top: 0, width: 20, height: 560, background: "linear-gradient(90deg,#9aa2ab,#eef1f4,#9aa2ab)", borderRadius: 8 }} />
      <div style={{ position: "absolute", left: half - 160, top: 548, width: 320, height: 26, background: "linear-gradient(180deg,#eef1f4,#9aa2ab)", borderRadius: 13 }} />
      <div style={{ position: "absolute", left: 0, top: -7, width: w, height: 14, borderRadius: 7, background: "linear-gradient(180deg,#f4f6f8,#9aa2ab)", transform: `rotate(${tilt * 12}deg)`, boxShadow: "0 6px 16px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: half - 18, top: -18, width: 36, height: 36, borderRadius: 18, background: C.lime, border: "5px solid #1a1a1a" }} />
      {pan(-1, a)}{pan(1, b)}
    </div>
  );
};

// ---------------- share strip ----------------
export const ShareStrip: React.FC<{ x: number; y: number; w: number; at: number; sliverAt: number; frac: number; name: string; sliverName: string }> = ({ x, y, w, at, sliverAt, frac, name, sliverName }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease.out });
  const s = interpolate(f, [sliverAt, sliverAt + 10], [0, 1], { ...clamp, easing: ease.back });
  const sw = Math.max(14, w * frac);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      <div style={{ ...label(42), marginBottom: 18, opacity: k }}>{name}</div>
      <div style={{ position: "relative", height: 120, width: w * k, borderRadius: 14, background: `linear-gradient(90deg, ${BT.fossil}, #b5541b)`, boxShadow: "0 12px 30px rgba(0,0,0,.5)", overflow: "visible" }}>
        <div style={{ position: "absolute", right: 0, top: -14 * s, height: 120 + 28 * s, width: sw, background: BT.breath, borderRadius: 8, opacity: s, boxShadow: `0 0 34px ${BT.breathTint}` }} />
      </div>
      <div style={{ ...label(42, BT.breath), position: "absolute", right: 0, top: 210, opacity: s, textAlign: "right" }}>{sliverName}</div>
    </div>
  );
};

// ---------------- SP10 ----------------
export const CoinClock: React.FC<{ x: number; y: number; size?: number; at: number; dur: number }> = ({ x, y, size = 520, at, dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.inOut });
  const k = interpolate(f, [at - 10, at], [0, 1], { ...clamp, easing: ease.out });
  const r = size / 2, a = p * Math.PI * 2 * (4 / 12) - Math.PI / 2; // hour hand sweeps 4 hours = 1/3 turn
  const sweep = (deg: number) => { const t = -Math.PI / 2 + deg; return `${r + Math.cos(t) * r * 0.86} ${r + Math.sin(t) * r * 0.86}`; };
  const end = p * Math.PI * 2 * (4 / 12);
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: size, height: size, opacity: k, transform: `scale(${0.85 + 0.15 * k})` }}>
      <svg width={size} height={size} style={{ overflow: "visible" }}>
        <circle cx={r} cy={r} r={r} fill="rgba(8,16,28,.88)" stroke="rgba(255,255,255,.85)" strokeWidth={6} />
        {Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return <line key={i} x1={r + Math.sin(t) * r * 0.9} y1={r - Math.cos(t) * r * 0.9} x2={r + Math.sin(t) * r * 0.78} y2={r - Math.cos(t) * r * 0.78} stroke="#fff" strokeWidth={i % 3 ? 4 : 8} />; })}
        <path d={`M ${r} ${r} L ${sweep(0)} A ${r * 0.86} ${r * 0.86} 0 ${end > Math.PI ? 1 : 0} 1 ${sweep(end)} Z`} fill={BT.coin} opacity={0.9} />
        <line x1={r} y1={r} x2={r + Math.cos(a) * r * 0.6} y2={r + Math.sin(a) * r * 0.6} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
        <circle cx={r} cy={r} r={18} fill={C.lime} stroke="#1a1a1a" strokeWidth={5} />
      </svg>
    </div>
  );
};

export const Stamp2D: React.FC<{ text: string; x: number; y: number; at: number; size?: number; color?: string; rot?: number }> = ({ text, x, y, at, size = 120, color = BT.leaf, rot = -8 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 6], [1.8, 1], { ...clamp, easing: ease.in });
  const o = interpolate(f, [at, at + 3], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: o, padding: `${size * 0.12}px ${size * 0.3}px`,
      border: `${size * 0.07}px solid ${color}`, borderRadius: size * 0.16, fontFamily: FONT.head, fontWeight: 900, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap",
      textShadow: "0 4px 18px rgba(0,0,0,.5)", boxShadow: "0 0 0 rgba(0,0,0,0)", background: "rgba(0,0,0,0.18)" }}>{text}</div>
  );
};

export const SubPill: React.FC<{ x: number; y: number; at: number; clickAt: number }> = ({ x, y, at, clickAt }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const c = interpolate(f, [clickAt, clickAt + 4, clickAt + 10], [1, 0.92, 1], clamp);
  const on = f >= clickAt + 2;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k * c})`, opacity: Math.min(1, k * 2), display: "flex", alignItems: "center", gap: 26,
      padding: "26px 54px", borderRadius: 80, background: on ? "rgba(30,34,40,.92)" : BT.paper, border: `3px solid ${on ? "rgba(255,255,255,.4)" : BT.paper}`, boxShadow: "0 20px 50px rgba(0,0,0,.55)" }}>
      <div style={{ width: 46, height: 46, borderRadius: 23, background: on ? BT.leaf : BT.stamp }} />
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 68, color: on ? "#fff" : BT.ink, letterSpacing: 2 }}>{on ? "ВЫ ПОДПИСАНЫ" : "ПОДПИСАТЬСЯ"}</div>
    </div>
  );
};
