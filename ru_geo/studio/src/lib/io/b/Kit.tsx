// io builder B kit (chapters 5–8). Own pieces only; the director's lib/io/* stays untouched (imported read-only).
//   atOf      — film-seconds → shot-local frame helper (cuts/events written in film seconds from internet_off/words.json).
//   Photo     — still photo plate with a slow push (remotion <Img>, waits for load).
//   XIcon / XChip / XRow — extra line icons (game, doc, mail, diary, homework, bread, paper) + every lib/io icon, same chip mechanics as
//               lib/io/Icons IconChip (pop at `at`, `gone` red ✕, `ok` green ✓).
//   HalfBed   — c5 gag: our drawn bed whose backrest rises and STICKS half-sitting («застряло полусидя»).
//   PctRing   — a ring that fills to a percent (Tonga remittances ≈ 40 % of GDP), value text whole.
//   DayBar    — one long bar «ВВП за день» with a red sliver (1–1,9 %), optional dashed «потолок».
//   MoveBlock — c7: the 150 млрд ₽ card block: a green part stays (выделенные каналы), the rest slides from «СЕГОДНЯ» to «ЗАВТРА».
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../../theme";
import { IO, clamp, ease } from "../theme";
import { Icon, IoIcon } from "../Icons";
import type { Shot } from "../../Edit";

/** t (film seconds) → frame local to shot `id` of a chapter. */
export const atOf = (shots: Shot[], filmFrom: number, id: string) => {
  const s = shots.find((x) => x.id === id);
  const base = filmFrom + (s ? s.from : 0);
  return (t: number) => Math.round(t * 30) - base;
};

export const Photo: React.FC<{ src: string; scale?: [number, number]; pan?: [[number, number], [number, number]]; filter?: string }> = ({
  src, scale = [1.04, 1.12], pan = [[0, 0], [0, 0]], filter }) => {
  const f = useCurrentFrame(); const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { ...clamp, easing: ease.inOut });
  const s = scale[0] + (scale[1] - scale[0]) * p;
  const x = pan[0][0] + (pan[1][0] - pan[0][0]) * p, y = pan[0][1] + (pan[1][1] - pan[0][1]) * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, filter }}>
        <Img src={staticFile(src)} style={{ width: 1920, height: 1080, objectFit: "cover" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type XName = "game" | "doc" | "mail" | "diary" | "homework" | "bread" | "paper";
const XP: Record<XName, string[]> = {
  game: ["M 22 34 L 78 34 C 90 34, 96 50, 94 66 C 92 80, 80 82, 72 72 L 66 64 L 34 64 L 28 72 C 20 82, 8 80, 6 66 C 4 50, 10 34, 22 34 Z", "M 24 44 L 24 56", "M 18 50 L 30 50", "M 70 46 L 71 46", "M 78 54 L 79 54"],
  doc: ["M 22 8 L 62 8 L 80 26 L 80 92 L 22 92 Z", "M 62 8 L 62 26 L 80 26", "M 34 44 L 68 44", "M 34 58 L 68 58", "M 34 72 L 56 72"],
  mail: ["M 8 22 L 92 22 L 92 78 L 8 78 Z", "M 8 22 L 50 56 L 92 22"],
  diary: ["M 18 10 L 78 10 L 78 90 L 18 90 Z", "M 30 10 L 30 90", "M 42 30 L 68 30", "M 42 44 L 68 44", "M 42 58 L 60 58"],
  homework: ["M 14 16 L 86 16 L 86 88 L 14 88 Z", "M 14 32 L 86 32", "M 14 48 L 86 48", "M 14 64 L 86 64", "M 30 16 L 30 88", "M 44 26 L 70 26"],
  bread: ["M 12 54 C 12 30, 88 30, 88 54 C 88 60, 84 62, 80 62 L 80 80 L 20 80 L 20 62 C 16 62, 12 60, 12 54 Z", "M 36 44 L 42 52", "M 50 42 L 56 50", "M 64 44 L 70 52"],
  paper: ["M 16 10 L 84 10 L 84 90 L 16 90 Z", "M 28 28 L 72 28", "M 28 42 L 72 42", "M 28 56 L 72 56", "M 28 70 L 58 70"],
};
export const XIcon: React.FC<{ name: IoIcon | XName; size?: number; color?: string; draw?: number; width?: number }> = ({ name, size = 120, color = "#fff", draw = 1, width = 6 }) => {
  const ps = (XP as Record<string, string[]>)[name];
  if (!ps) return <Icon name={name as IoIcon} size={size} color={color} draw={draw} width={width} />;
  return <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", display: "block" }}>
    {ps.map((d, i) => <path key={i} d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, draw * ps.length - i))} />)}
  </svg>;
};

export const XChip: React.FC<{ name: IoIcon | XName; label?: string; x: number; y: number; at: number; size?: number; color?: string; gone?: number; ok?: number;
  anchor?: "center" | "left"; labelSize?: number }> = ({ name, label, x, y, at, size = 150, color = IO.net, gone, ok, anchor = "center", labelSize }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const d = interpolate(f, [at + 2, at + 16], [0, 1], { ...clamp, easing: ease.out });
  const g = gone !== undefined ? interpolate(f, [gone, gone + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const o = ok !== undefined ? interpolate(f, [ok, ok + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const box = size * 1.35;
  const mark = (p: string, c: string, v: number) => <svg width={box} height={box} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <path d={p} stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - v} fill="none" /></svg>;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"},-50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5) * (1 - 0.4 * g),
      display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ position: "relative", width: box, height: box, borderRadius: box * 0.24, background: IO.plate, border: `2px solid ${o > 0.5 ? IO.works : g > 0.5 ? IO.off : IO.plateEdge}`,
        boxShadow: `0 18px 40px rgba(0,0,0,.5), 0 0 ${30 * (1 - g)}px ${o > 0.5 ? IO.works : color}44`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <XIcon name={name} size={size * 0.8} color={g > 0.5 ? IO.ghost : color} draw={d} />
        {g > 0 && mark(`M ${box * 0.2} ${box * 0.2} L ${box * 0.8} ${box * 0.8} M ${box * 0.8} ${box * 0.2} L ${box * 0.2} ${box * 0.8}`, IO.off, g)}
        {o > 0 && mark(`M ${box * 0.62} ${box * 0.86} L ${box * 0.74} ${box * 0.98} L ${box * 0.98} ${box * 0.7}`, IO.works, o)}
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, labelSize ?? size * 0.3), color: "#fff", letterSpacing: 2, whiteSpace: "nowrap",
        textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: d }}>{label}</div>}
    </div>
  );
};

export const XRow: React.FC<{ y: number; at: number[]; names: (IoIcon | XName)[]; labels?: string[]; colors?: string[]; size?: number; cx?: number; gap?: number;
  gone?: (number | undefined)[]; ok?: (number | undefined)[]; labelSize?: number }> = ({ y, at, names, labels = [], colors = [], size = 130, cx = 960, gap = 330, gone = [], ok = [], labelSize }) => (
  <>{names.map((n, i) => <XChip key={i} name={n} label={labels[i]} x={cx + (i - (names.length - 1) / 2) * gap} y={y} at={at[i] ?? at[0]} size={size}
    color={colors[i] ?? IO.net} gone={gone[i]} ok={ok[i]} labelSize={labelSize} />)}</>
);

/** Our drawn bed (side view). The backrest angle follows `rise` keys [frame, deg]; after `stickAt` it jitters and a red «stuck» ring pulses. */
export const HalfBed: React.FC<{ x: number; y: number; w?: number; rise: [number, number][]; stickAt?: number; color?: string; ok?: number }> = ({
  x, y, w = 760, rise, stickAt, color = IO.net, ok }) => {
  const f = useCurrentFrame();
  let a = interpolate(f, rise.map((r) => r[0]), rise.map((r) => r[1]), { ...clamp, easing: ease.inOut });
  const st = stickAt !== undefined ? interpolate(f, [stickAt, stickAt + 6], [0, 1], clamp) : 0;
  if (st > 0) a += Math.sin(f * 1.7) * 1.6 * Math.exp(-Math.max(0, f - stickAt!) / 12);
  const o = ok !== undefined ? interpolate(f, [ok, ok + 8], [0, 1], clamp) : 0;
  const s = w / 760, col = st > 0.5 ? IO.off : o > 0.5 ? IO.works : color;
  return (
    <svg width={760 * s} height={420 * s} viewBox="0 0 760 420" style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <g fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 14px ${col}88)` }}>
        <path d="M 60 300 L 700 300 L 700 360 M 60 300 L 60 380 M 700 300 L 700 380" />
        <path d="M 300 270 L 690 270 C 700 270, 704 280, 700 300" />
        <rect x={520} y={230} width={150} height={40} rx={18} />
        <g transform={`translate(300 270) rotate(${a})`}>
          <path d="M 0 0 L -250 0" />
          <rect x={-230} y={-40} width={130} height={36} rx={16} />
        </g>
        <path d="M 60 300 L 300 300" opacity={0.5} />
      </g>
      {st > 0 && <g transform={`translate(300 270)`} opacity={st}>
        <circle r={60 + 10 * Math.sin(f / 4)} fill="none" stroke={IO.off} strokeWidth={6} opacity={0.7} />
      </g>}
    </svg>
  );
};

/** Ring that fills to `pct` between frames a..b; value text appears whole at the end (no rolling glyphs). */
export const PctRing: React.FC<{ x: number; y: number; r?: number; pct: number; a: number; b: number; text: string; color?: string; show?: number }> = ({ x, y, r = 170, pct, a, b, text, color = IO.cash, show }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, b], [0, pct / 100], { ...clamp, easing: ease.out });
  const L = 2 * Math.PI * r; const s0 = show ?? a - 6; const k = interpolate(f, [s0, s0 + 6], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x - r - 20, top: y - r - 20, width: 2 * r + 40, height: 2 * r + 40, opacity: k }}>
      <svg width={2 * r + 40} height={2 * r + 40} viewBox={`${-r - 20} ${-r - 20} ${2 * r + 40} ${2 * r + 40}`}>
        <circle r={r} fill={IO.plate} stroke="rgba(255,255,255,.14)" strokeWidth={28} />
        <circle r={r} fill="none" stroke={color} strokeWidth={28} strokeLinecap="round" strokeDasharray={`${L * p} ${L}`} transform="rotate(-90)" style={{ filter: `drop-shadow(0 0 16px ${color}88)` }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: r * 0.4,
        color: C.lime, WebkitTextStroke: `4px ${C.limeOutline}`, paintOrder: "stroke fill", opacity: interpolate(f, [b - 4, b + 2], [0, 1], clamp), whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

/** «ВВП за день» bar with a red sliver at the right end (pct of the bar), optional dashed ceiling marker. */
export const DayBar: React.FC<{ x: number; y: number; w: number; at: number; sliverAt: number; pct: number; label: string; ceilAt?: number; ceilText?: string }> = ({
  x, y, w, at, sliverAt, pct, label, ceilAt, ceilText }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: ease.out });
  const sl = interpolate(f, [sliverAt, sliverAt + 10], [0, 1], { ...clamp, easing: ease.back });
  const cl = ceilAt !== undefined ? interpolate(f, [ceilAt, ceilAt + 10], [0, 1], clamp) : 0;
  const sw = Math.max(18, w * pct / 100) * 3; // exaggerated ×3 so the sliver reads; the number says the truth
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 260 }}>
      <div style={{ position: "absolute", left: 0, top: 60, width: w * g, height: 110, borderRadius: 18, background: "linear-gradient(90deg, #2B3A55, #3E5378)", border: "2px solid rgba(255,255,255,.25)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, fontFamily: FONT.head, fontWeight: 800, fontSize: 42, color: "#fff", opacity: g, whiteSpace: "nowrap" }}>{label}</div>
      <div style={{ position: "absolute", left: w - sw, top: 60, width: sw, height: 110, borderRadius: "0 18px 18px 0", background: IO.off, opacity: sl, transform: `scaleY(${0.6 + 0.4 * sl})`,
        boxShadow: `0 0 30px ${IO.off}` }} />
      {cl > 0 && <>
        <div style={{ position: "absolute", left: w - sw - 6, top: 30, width: 0, height: 170 * cl, borderLeft: "5px dashed #fff" }} />
        <div style={{ position: "absolute", left: w - sw - 20, top: 210, transform: "translateX(-100%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 46, color: "#fff", opacity: cl, whiteSpace: "nowrap" }}>{ceilText}</div>
      </>}
    </div>
  );
};

/** c7: two columns СЕГОДНЯ / ЗАВТРА; the gold «≈ 150 млрд ₽» block appears at `at`; at `splitAt` a green slice is marked; at `moveAt` the rest slides right. */
export const MoveBlock: React.FC<{ at: number; splitAt: number; moveAt: number; y?: number }> = ({ at, splitAt, moveAt, y = 380 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const sp = interpolate(f, [splitAt, splitAt + 10], [0, 1], { ...clamp, easing: ease.out });
  const mv = interpolate(f, [moveAt, moveAt + 18], [0, 1], { ...clamp, easing: ease.inOut });
  const colX = [300, 1100], W = 520, H = 340, green = 0.22;
  const col = (cx: number, t: string) => <div style={{ position: "absolute", left: cx - 20, top: y - 90, width: W + 40, height: H + 130, borderRadius: 30, border: "3px dashed rgba(255,255,255,.28)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: H + 140, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 54, color: "#fff", letterSpacing: 3 }}>{t}</div></div>;
  return (
    <>
      {col(colX[0], "СЕГОДНЯ")}{col(colX[1], "ЗАВТРА")}
      <div style={{ position: "absolute", left: colX[0], top: y, width: W, height: H * green, opacity: k * sp, borderRadius: "22px 22px 0 0", background: IO.works,
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: IO.ink }}>ВЫДЕЛЕННЫЕ КАНАЛЫ</div>
      <div style={{ position: "absolute", left: colX[0] + (colX[1] - colX[0]) * mv, top: y + H * green * sp, width: W, height: H * (1 - green * sp), opacity: k,
        transform: `scale(${0.85 + 0.15 * k})`, borderRadius: sp > 0.5 ? "0 0 22px 22px" : 22, background: `linear-gradient(170deg, #F6D57A, ${IO.cashDeep})`,
        boxShadow: `0 0 ${40 * (1 - mv * 0.5)}px ${IO.cash}66`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 60, color: C.lime, WebkitTextStroke: `3px ${C.limeOutline}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>≈ 150 млрд ₽</div>
      </div>
      {mv > 0 && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${colX[0] + W + 30} ${y + H * 0.62} L ${colX[1] - 40} ${y + H * 0.62}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - mv} opacity={0.8} />
      </svg>}
    </>
  );
};
