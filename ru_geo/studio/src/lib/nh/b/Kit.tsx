// nh Builder B kit extensions (chapters 5–8). Own copies / new pieces only; the director's src/lib/nh/* stays untouched.
//   BIcon     — extra line icons in the same stroke style as lib/nh/Icons: temple | suitcase | envelope | land | heart2 | check
//   BChip     — IconChip look (dark plate + icon + label) for any icon node; pop-in at `at`, optional `lit` glow, `dim`
//   PaperCard — warm paper card (nh paper palette): title + rows that appear / tick / strike on their words
//   Ladder    — QueueLadder copy with wrapped labels (legal texts stay complete), row highlight pulse, optional sub-line and cut line
//   CatRow    — 10 cat icons; `lit` of them turn KIN amber one by one from `litAt`
//   Fork      — the Russian short road: origin pill → two branches → two end pills (draw-on)
//   Envelope  — sealed paper envelope (2D) that slides along a path
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../theme";
import { NH, clamp, ease } from "../theme";
import { Icon, IconName } from "../Icons";

export type BIconName = "temple" | "suitcase" | "envelope" | "land" | "check";
const P: Record<BIconName, string[]> = {
  temple: ["M 10 34 C 30 30, 70 30, 90 34", "M 22 30 L 50 14 L 78 30", "M 26 34 L 26 84", "M 74 34 L 74 84", "M 18 48 L 82 48", "M 42 84 L 42 60 L 58 60 L 58 84", "M 12 86 L 88 86"],
  suitcase: ["M 16 34 L 84 34 L 84 82 L 16 82 Z", "M 38 34 L 38 22 L 62 22 L 62 34", "M 34 34 L 34 82", "M 66 34 L 66 82"],
  envelope: ["M 12 28 L 88 28 L 88 76 L 12 76 Z", "M 12 28 L 50 56 L 88 28", "M 44 62 a 6 6 0 1 0 0.1 0"],
  land: ["M 10 70 L 34 50 L 52 62 L 70 44 L 90 70 Z", "M 10 84 L 90 84", "M 22 76 L 30 76", "M 60 78 L 72 78"],
  check: ["M 20 52 L 42 74 L 82 28"],
};
export const BIcon: React.FC<{ name: BIconName | IconName; size?: number; color?: string; draw?: number; width?: number }> = ({ name, size = 120, color = "#fff", draw = 1, width = 6 }) => {
  if (!(name in P)) return <Icon name={name as IconName} size={size} color={color} draw={draw} width={width} />;
  const ps = P[name as BIconName];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", display: "block" }}>
      {ps.map((d, i) => <path key={i} d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, draw * ps.length - i))} />)}
    </svg>
  );
};

export const BChip: React.FC<{ icon: BIconName | IconName; label?: string; x: number; y: number; at: number; size?: number; color?: string; lit?: number; dim?: number; sub?: string }> = ({
  icon, label, x, y, at, size = 120, color = NH.kin, lit, dim, sub,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const d = interpolate(f, [at + 2, at + 16], [0, 1], { ...clamp, easing: ease.out });
  const l = lit !== undefined ? interpolate(f, [lit, lit + 10], [0, 1], clamp) : 0;
  const m = dim !== undefined ? interpolate(f, [dim, dim + 10], [1, 0.35], clamp) : 1;
  const box = size * 1.35;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5) * m,
      display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ width: box, height: box, borderRadius: box * 0.24, background: NH.plate, border: `2px solid ${l > 0 ? color : NH.plateEdge}`,
        boxShadow: `0 18px 40px rgba(0,0,0,.5), 0 0 ${18 + 40 * l}px ${color}${l > 0 ? "77" : "33"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <BIcon name={icon} size={size * 0.8} color={color} draw={d} />
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, size * 0.32), color: "#fff", letterSpacing: 2, whiteSpace: "nowrap",
        textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: d }}>{label}</div>}
      {sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color, whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: d }}>{sub}</div>}
    </div>
  );
};

export type PaperRow = { text: string; at: number; tick?: number; strike?: number; icon?: BIconName | IconName; color?: string; big?: boolean };
export const PaperCard: React.FC<{ x: number; y: number; at: number; title: string; sub?: string; rows: PaperRow[]; w?: number; rot?: number; size?: number; boxes?: boolean }> = ({
  x, y, at, title, sub, rows, w = 900, rot = -1.5, size = 50, boxes = true,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 50}px) rotate(${rot}deg)`,
      background: `linear-gradient(170deg, ${NH.paper}, ${NH.paperShade})`, borderRadius: 16, padding: "38px 50px 42px", boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginBottom: 18 }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 66, color: NH.ink, letterSpacing: 1 }}>{title}</div>
        {sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: NH.inkDim }}>{sub}</div>}
      </div>
      {rows.map((r, i) => {
        const a = interpolate(f, [r.at, r.at + 9], [0, 1], { ...clamp, easing: ease.out });
        const t = r.tick !== undefined ? interpolate(f, [r.tick, r.tick + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
        const s = r.strike !== undefined ? interpolate(f, [r.strike, r.strike + 7], [0, 1], clamp) : 0;
        const bs = size + 12;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, padding: "13px 0", borderTop: "2px solid rgba(28,26,23,.14)", opacity: a, transform: `translateX(${(1 - a) * -24}px)` }}>
            {boxes && <svg width={bs} height={bs} style={{ flex: "none" }}>
              <rect x={3} y={3} width={bs - 6} height={bs - 6} rx={bs * 0.14} fill="rgba(255,255,255,.6)" stroke={NH.ink} strokeWidth={4} />
              {t > 0 && <path d={`M ${bs * 0.2} ${bs * 0.52} L ${bs * 0.42} ${bs * 0.74} L ${bs * 0.84} ${bs * 0.22}`} fill="none" stroke={NH.tick} strokeWidth={bs * 0.13}
                strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} />}
            </svg>}
            {r.icon && <div style={{ flex: "none" }}><BIcon name={r.icon} size={size + 10} color={r.color ?? NH.ink} width={7} /></div>}
            <div style={{ position: "relative", fontFamily: FONT.head, fontWeight: r.big ? 900 : 800, fontSize: r.big ? size * 1.25 : size, color: r.color ?? NH.ink, lineHeight: 1.12 }}>
              {r.text}
              {s > 0 && <div style={{ position: "absolute", left: -6, top: "50%", height: 9, borderRadius: 5, width: `${s * 104}%`, background: NH.tick }} />}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export type LRow = { n: string; label: string; at: number; color?: string; sub?: string; subAt?: number; hi?: number; dim?: number };
export const Ladder: React.FC<{ x: number; y: number; at: number; rows: LRow[]; w?: number; rowH?: number; title?: string; titleColor?: string; size?: number;
  cutAfter?: number; cutAt?: number; cutLabel?: string; pulse?: number }> = ({ x, y, at, rows, w = 1200, rowH = 92, title, titleColor = "#fff", size = 40, cutAfter, cutAt, cutLabel, pulse }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const c = cutAt !== undefined ? interpolate(f, [cutAt, cutAt + 10], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const pl = pulse !== undefined ? 0.5 + 0.5 * Math.sin((f - pulse) / 4) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      {title && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: titleColor, letterSpacing: 2, opacity: t, marginBottom: 18, whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0,0,0,.8)", height: 82 }}>{title}</div>}
      <div style={{ position: "relative" }}>
        {rows.map((r, i) => {
          const k = interpolate(f, [r.at, r.at + 10], [0, 1], { ...clamp, easing: ease.out });
          const h = r.hi !== undefined ? interpolate(f, [r.hi, r.hi + 8], [0, 1], clamp) : 0;
          const dm = r.dim !== undefined ? interpolate(f, [r.dim, r.dim + 10], [1, 0.45], clamp) : 1;
          const sb = r.sub ? interpolate(f, [r.subAt ?? r.at, (r.subAt ?? r.at) + 10], [0, 1], { ...clamp, easing: ease.out }) : 0;
          const col = r.color ?? NH.ru;
          const glow = h > 0 ? 12 + 26 * h * (pulse !== undefined && f >= pulse ? 0.6 + 0.4 * pl : 1) : 0;
          return (
            <div key={i} style={{ position: "relative", minHeight: rowH - 12, marginBottom: 12, width: w * k, overflow: "hidden", borderRadius: 16, background: NH.nodeBg,
              border: `${2 + 2 * h}px solid ${h > 0 ? NH.kin : col + "88"}`, display: "flex", alignItems: "stretch", opacity: Math.min(1, k * 2) * dm,
              boxShadow: `0 10px 26px rgba(0,0,0,.45), 0 0 ${glow}px ${NH.kin}` }}>
              <div style={{ flex: "none", width: rowH - 12, background: h > 0 ? NH.kin : col, display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: FONT.head, fontWeight: 900, fontSize: size * 1.1, color: NH.ink }}>{r.n}</div>
              <div style={{ padding: "10px 24px", display: "flex", flexDirection: "column", justifyContent: "center", width: w - rowH }}>
                <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#fff", lineHeight: 1.12 }}>{r.label}</div>
                {r.sub && sb > 0 && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: NH.kin, lineHeight: 1.15, marginTop: 4, opacity: sb,
                  clipPath: `inset(-20% ${(1 - sb) * 100}% -20% 0)` }}>{r.sub}</div>}
              </div>
            </div>
          );
        })}
        {cutAfter !== undefined && c > 0 && (
          <div style={{ position: "absolute", left: -20, top: cutAfter * rowH - 4, width: (w + 40) * c, height: 0, borderTop: `8px dashed ${NH.cut}`,
            filter: pulse !== undefined && f >= pulse ? `drop-shadow(0 0 ${6 + 10 * pl}px ${NH.cut})` : undefined }}>
            {cutLabel && <div style={{ position: "absolute", left: 20, top: 14, fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: NH.cut, whiteSpace: "nowrap", opacity: c,
              textShadow: "0 3px 12px rgba(0,0,0,.8)" }}>{cutLabel}</div>}
          </div>
        )}
      </div>
    </div>
  );
};

export const CatRow: React.FC<{ cx: number; y: number; at: number; lit: number; litAt: number; stagger?: number; size?: number; gap?: number }> = ({ cx, y, at, lit, litAt, stagger = 3, size = 110, gap = 150 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: 10 }, (_, i) => {
    const k = interpolate(f, [at + i * 2, at + i * 2 + 8], [0, 1], { ...clamp, easing: ease.back });
    const l = i < lit ? interpolate(f, [litAt + i * stagger, litAt + i * stagger + 6], [0, 1], clamp) : 0;
    const x = cx + (i - 4.5) * gap;
    return (
      <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${(0.6 + 0.4 * k) * (1 + 0.08 * l)})`, opacity: Math.min(1, k * 1.5),
        filter: l > 0 ? `drop-shadow(0 0 ${14 * l}px ${NH.kinGlow})` : undefined }}>
        <Icon name="cat" size={size} color={l > 0.5 ? NH.kin : "rgba(255,255,255,0.45)"} width={6} />
      </div>
    );
  })}</>;
};

const Pill: React.FC<{ x: number; y: number; k: number; text: string; color: string; sub?: string; icon?: BIconName | IconName; size?: number }> = ({ x, y, k, text, color, sub, icon, size = 52 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(0,-50%) scale(${0.85 + 0.15 * k})`, transformOrigin: "0 50%", opacity: k,
    background: NH.nodeBg, border: `3px solid ${color}`, borderRadius: 26, padding: "18px 30px", display: "flex", alignItems: "center", gap: 22,
    boxShadow: `0 16px 40px rgba(0,0,0,.5), 0 0 26px ${color}44` }}>
    {icon && <BIcon name={icon} size={size * 1.5} color={color} />}
    <div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: "#fff", whiteSpace: "nowrap", lineHeight: 1.05 }}>{text}</div>
      {sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color, whiteSpace: "nowrap", marginTop: 6 }}>{sub}</div>}
    </div>
  </div>
);
/** Origin pill at (ox, oy) → two elbow branches to end pills. Times: b[i].at draws the branch, b[i].endAt pops the end pill. */
export const Fork: React.FC<{ ox: number; oy: number; origin: string; originAt: number; sx?: number; mx?: number; ex?: number; pill?: number;
  b: { y: number; label: string; endLabel: string; endSub?: string; at: number; endAt: number; color: string; icon?: BIconName | IconName }[] }> = ({
  ox, oy, origin, originAt, b, sx = ox + 470, mx = sx + 90, ex = mx + 660, pill = 50,
}) => {
  const f = useCurrentFrame();
  const ko = interpolate(f, [originAt, originAt + 10], [0, 1], { ...clamp, easing: ease.out });
  const lx = mx + 40;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {b.map((r, i) => {
          const k = interpolate(f, [r.at, r.at + 14], [0, 1], { ...clamp, easing: ease.out });
          return <path key={i} d={`M ${sx} ${oy} L ${mx} ${oy} L ${mx} ${r.y} L ${ex - 20} ${r.y}`} fill="none" stroke={r.color} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />;
        })}
      </svg>
      <Pill x={ox} y={oy} k={ko} text={origin} color={NH.kin} size={56} />
      {b.map((r, i) => {
        const k = interpolate(f, [r.at + 4, r.at + 14], [0, 1], { ...clamp, easing: ease.out });
        const e = interpolate(f, [r.endAt, r.endAt + 10], [0, 1], { ...clamp, easing: ease.out });
        return <React.Fragment key={i}>
          {r.label && <div style={{ position: "absolute", left: lx, top: r.y - 66, fontFamily: FONT.head, fontWeight: 800, fontSize: 42, color: "#fff", opacity: k, whiteSpace: "nowrap",
            textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{r.label}</div>}
          <Pill x={ex} y={r.y} k={e} text={r.endLabel} sub={r.endSub} color={r.color} icon={r.icon} size={pill} />
        </React.Fragment>;
      })}
    </div>
  );
};

export const Envelope: React.FC<{ from: [number, number]; to: [number, number]; at: number; dur?: number; w?: number; rot?: [number, number] }> = ({ from, to, at, dur = 22, w = 300, rot = [-8, 0] }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.inOut });
  const x = from[0] + (to[0] - from[0]) * p, y = from[1] + (to[1] - from[1]) * p, h = w * 0.62;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(-50%,-50%) rotate(${rot[0] + (rot[1] - rot[0]) * p}deg)`,
      filter: "drop-shadow(0 22px 30px rgba(0,0,0,.55))" }}>
      <svg width={w} height={h} viewBox="0 0 100 62">
        <rect x={1} y={1} width={98} height={60} rx={3} fill={NH.paper} stroke={NH.paperShade} strokeWidth={1} />
        <path d="M 1 2 L 50 36 L 99 2" fill="none" stroke="#C9BBA2" strokeWidth={1.6} />
        <circle cx={50} cy={36} r={7} fill="#A8322E" /><circle cx={50} cy={36} r={4.2} fill="none" stroke="#7E2220" strokeWidth={1} />
      </svg>
    </div>
  );
};
