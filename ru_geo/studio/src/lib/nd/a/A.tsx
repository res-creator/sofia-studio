// nd builder A kit (chapters 1–3). Own pieces only; the director's lib/nd/* stays untouched (imported read-only).
//   wf           — film seconds → frame local to a shot.
//   Ceiling      — SP2 «бумажный потолок»: a crimson bar that drops onto the dot grid along a step line.
//   UsTiles      — SP4 our own tile-grid map of the US (50 equal squares, no real map data, no labels); `lit` tiles turn green one by one.
//   LineChart    — SP «−10 %»: a simple falling line 2011 → 2021, drawn left → right.
//   TwinStage    — copy of lib/nd/Twins TwinPair with SEPARATE walks for «ВЫ» and «ДВОЙНИК» (TWIN 1), doors with their own open times.
//   CalSheets    — 5 calendar sheets «1 год … 5 лет» that flip in one by one (TWIN 2).
//   DoorStairs   — SP8: a stair of 3 doors; the top one «для выпускников» with the line on its sign, struck on `strikeAt`, opens on `openAt`.
//   ErrorBar     — SP10: an interval 4 % … 23 % with the point 13 %.
//   Desks        — SP11: two desks side by side with person icons + salary bars.
//   Cross        — a drawn crimson ✕ (Montserrat has no ✕ glyph).
//   SubButton    — SP5: our own drawn «ПОДПИСАТЬСЯ» button (no YouTube UI), pops + presses.
//   PaperNote    — a paper card with handwritten-style big number (draft vs journal).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, C } from "../../theme";
import { ND, clamp, ease } from "../theme";
import { Figure } from "../Twins";

export const wf = (t: number, filmFrom: number, shotFrom: number) => Math.round(t * 30) - filmFrom - shotFrom;

export const Cross: React.FC<{ x: number; y: number; size: number; at: number; color?: string; width?: number }> = ({ x, y, size, at, color = ND.line, width }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: ease.out });
  const b = interpolate(f, [at + 4, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const w = width ?? size * 0.14;
  return (
    <svg width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible" }}>
      <path d={`M ${size * 0.12} ${size * 0.12} L ${size * 0.88} ${size * 0.88}`} stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - a} fill="none"
        style={{ filter: "drop-shadow(0 6px 14px rgba(0,0,0,.5))" }} />
      <path d={`M ${size * 0.88} ${size * 0.12} L ${size * 0.12} ${size * 0.88}`} stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - b} fill="none"
        style={{ filter: "drop-shadow(0 6px 14px rgba(0,0,0,.5))" }} />
    </svg>
  );
};

/** Crimson ceiling dropping from above onto a dot grid. `path` = polyline points (px, in the parent's coords) of the ceiling line at rest. */
export const Ceiling: React.FC<{ at: number; path: [number, number][]; label?: string; labelX?: number; labelY?: number; labelAt?: number; drop?: number }> = ({
  at, path, label, labelX = 0, labelY = 0, labelAt, drop = 260,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.in });
  const bounce = interpolate(f, [at + 10, at + 14, at + 20], [0, -10, 0], clamp);
  const dy = -(1 - k) * drop + bounce;
  const la = interpolate(f, [labelAt ?? at + 12, (labelAt ?? at + 12) + 10], [0, 1], { ...clamp, easing: ease.out });
  const d = path.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: Math.min(1, k * 3) }}>
        <g transform={`translate(0, ${dy})`}>
          <path d={d} stroke={ND.lineDim} strokeWidth={34} fill="none" strokeLinejoin="round" style={{ filter: "blur(10px)" }} />
          <path d={d} stroke={ND.line} strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      </svg>
      {label && <div style={{ position: "absolute", left: labelX, top: labelY, fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: ND.line, letterSpacing: 2,
        whiteSpace: "nowrap", textShadow: "0 6px 24px rgba(0,0,0,.8)", opacity: la, clipPath: `inset(-30% ${(1 - la) * 100}% -30% -2%)` }}>{label}</div>}
    </>
  );
};

// US tile grid: [state, col, row] — our own abstract layout (12 × 8), no outlines of real borders, no letters on screen.
export const US_TILES: [string, number, number][] = [
  ["AK", 0, 0], ["ME", 11, 0], ["VT", 10, 1], ["NH", 11, 1],
  ["WA", 1, 2], ["ID", 2, 2], ["MT", 3, 2], ["ND", 4, 2], ["MN", 5, 2], ["IL", 6, 2], ["WI", 7, 2], ["MI", 8, 2], ["NY", 9, 2], ["RI", 10, 2], ["MA", 11, 2],
  ["OR", 1, 3], ["NV", 2, 3], ["WY", 3, 3], ["SD", 4, 3], ["IA", 5, 3], ["IN", 6, 3], ["OH", 7, 3], ["PA", 8, 3], ["NJ", 9, 3], ["CT", 10, 3],
  ["CA", 1, 4], ["UT", 2, 4], ["CO", 3, 4], ["NE", 4, 4], ["MO", 5, 4], ["KY", 6, 4], ["WV", 7, 4], ["VA", 8, 4], ["MD", 9, 4], ["DE", 10, 4],
  ["AZ", 2, 5], ["NM", 3, 5], ["KS", 4, 5], ["AR", 5, 5], ["TN", 6, 5], ["NC", 7, 5], ["SC", 8, 5],
  ["OK", 4, 6], ["LA", 5, 6], ["MS", 6, 6], ["AL", 7, 6], ["GA", 8, 6],
  ["HI", 0, 7], ["TX", 4, 7], ["FL", 9, 7],
];
export const UsTiles: React.FC<{ x: number; y: number; at: number; tile?: number; gap?: number; first?: string; firstAt: number; lit: string[]; litAt: number; litStagger?: number }> = ({
  x, y, at, tile = 84, gap = 10, first = "MD", firstAt, lit, litAt, litStagger = 4,
}) => {
  const f = useCurrentFrame();
  const s = tile + gap;
  return (
    <svg width={12 * s} height={8 * s} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {US_TILES.map(([st, c, r], i) => {
        const a = interpolate(f, [at + (c + r) * 0.8, at + (c + r) * 0.8 + 8], [0, 1], { ...clamp, easing: ease.out });
        const isFirst = st === first;
        const li = lit.indexOf(st);
        const on = isFirst ? interpolate(f, [firstAt, firstAt + 8], [0, 1], { ...clamp, easing: ease.back }) : li >= 0 ? interpolate(f, [litAt + li * litStagger, litAt + li * litStagger + 6], [0, 1], clamp) : 0;
        const fill = on > 0.5 ? ND.open : "rgba(174,182,194,.16)";
        return <g key={st} opacity={a} transform={`translate(${c * s + tile / 2}, ${r * s + tile / 2}) scale(${1 + 0.12 * Math.sin(Math.PI * Math.min(1, on))})`}>
          <rect x={-tile / 2} y={-tile / 2} width={tile} height={tile} rx={12} fill={fill} stroke={on > 0.5 ? "#BFF5D4" : "rgba(255,255,255,.22)"} strokeWidth={2} />
          {isFirst && on > 0 && <rect x={-tile / 2 - 12} y={-tile / 2 - 12} width={tile + 24} height={tile + 24} rx={18} fill="none" stroke={ND.open} strokeWidth={6} opacity={on} />}
        </g>;
      })}
    </svg>
  );
};
export const tileCenter = (st: string, x: number, y: number, tile = 84, gap = 10) => {
  const t = US_TILES.find((u) => u[0] === st)!; const s = tile + gap; return [x + t[1] * s + tile / 2, y + t[2] * s + tile / 2] as [number, number];
};

/** Falling line 2011 → 2021 (abstract shape; only the drop matters: «−10 %+»). Axis years are drawn as text. */
export const LineChart: React.FC<{ x: number; y: number; w: number; h: number; at: number; dur: number; pts: number[]; years: [string, string]; yearsAt: [number, number]; color?: string }> = ({
  x, y, w, h, at, dur, pts, years, yearsAt, color = ND.line,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.inOut });
  const ax = interpolate(f, [at - 10, at], [0, 1], clamp);
  const P = pts.map((v, i) => [x + (w * i) / (pts.length - 1), y + h * (1 - v)] as [number, number]);
  const d = P.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");
  const n = (pts.length - 1) * k; const i0 = Math.floor(n); const fr = n - i0;
  const head = i0 >= pts.length - 1 ? P[pts.length - 1] : [P[i0][0] + (P[i0 + 1][0] - P[i0][0]) * fr, P[i0][1] + (P[i0 + 1][1] - P[i0][1]) * fr];
  const ya = (t: number) => interpolate(f, [t, t + 8], [0, 1], { ...clamp, easing: ease.out });
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g opacity={ax}>
        <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke="rgba(255,255,255,.55)" strokeWidth={4} />
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={x} y1={y + h * (1 - g)} x2={x + w} y2={y + h * (1 - g)} stroke="rgba(255,255,255,.08)" strokeWidth={2} />)}
      </g>
      <text x={x} y={y + h + 70} fill="#fff" fontFamily={FONT.head} fontWeight={800} fontSize={52} opacity={ya(yearsAt[0])}>{years[0]}</text>
      <text x={x + w} y={y + h + 70} fill="#fff" fontFamily={FONT.head} fontWeight={800} fontSize={52} textAnchor="end" opacity={ya(yearsAt[1])}>{years[1]}</text>
      <path d={d} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      {k > 0 && <circle cx={head[0]} cy={head[1]} r={16} fill={color} stroke="#fff" strokeWidth={4} />}
    </svg>
  );
};

const Door: React.FC<{ x: number; y: number; h: number; kind: "erased" | "plain"; open: number; color: string; strike?: number }> = ({ x, y, h, kind, open, color, strike = 1 }) => {
  const w = h * 0.5;
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill="rgba(255,255,255,.05)" stroke={color} strokeWidth={5} rx={6} />
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={`rgba(255,240,200,${0.55 * open})`} rx={6} />
      <path d={`M ${x - w / 2} ${y - h} L ${x - w / 2 + w * (1 - 0.65 * open)} ${y - h + h * 0.04 * open} L ${x - w / 2 + w * (1 - 0.65 * open)} ${y - h * 0.04 * open} L ${x - w / 2} ${y} Z`}
        fill="#1A212B" stroke={color} strokeWidth={4} />
      <rect x={x - w * 0.32} y={y - h * 0.86} width={w * 0.64} height={h * 0.16} fill="rgba(245,243,238,.92)" rx={4} />
      {[0, 1, 2].map((i) => <rect key={i} x={x - w * 0.26} y={y - h * 0.83 + i * h * 0.045} width={w * (i === 1 ? 0.4 : 0.52)} height={h * 0.018} fill={i === 1 && kind === "erased" ? "rgba(224,70,90,.55)" : "rgba(22,26,32,.35)"} />)}
      {kind === "erased" && <rect x={x - w * 0.29} y={y - h * 0.791} width={w * 0.58 * strike} height={h * 0.02} fill={ND.line} />}
    </g>
  );
};

/** TWIN stage: «ВЫ» (green) and «ДВОЙНИК» (grey), faceless. Each walks on its own cue; doors (left «erased», right «plain») appear and open. */
export const TwinStage: React.FC<{ at: number; twinAt: number; ax?: number; bx?: number; y?: number; h?: number; labels?: [string, string];
  youWalk?: { at: number; dur?: number; to: number }; twinWalk?: { at: number; dur?: number; to: number }; doors?: { at: number; xs: [number, number]; h: number; openAt: number; strikeAt?: number };
  stepAhead?: { at: number; dx: number }; children?: React.ReactNode }> = ({ at, twinAt, ax = 760, bx = 1160, y = 900, h = 460, labels = ["ВЫ", "ДВОЙНИК"], youWalk, twinWalk, doors, stepAhead, children }) => {
  const f = useCurrentFrame();
  const ka = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const kb = interpolate(f, [twinAt, twinAt + 10], [0, 1], { ...clamp, easing: ease.out });
  const wp = (w?: { at: number; dur?: number }) => (w ? interpolate(f, [w.at, w.at + (w.dur ?? 50)], [0, 1], { ...clamp, easing: ease.inOut }) : 0);
  const pa = wp(youWalk), pb = wp(twinWalk);
  const bob = (p: number) => (p > 0 && p < 1 ? -Math.abs(Math.sin(f * 0.45)) * h * 0.02 : 0);
  const sa = stepAhead ? interpolate(f, [stepAhead.at, stepAhead.at + 18], [0, 1], { ...clamp, easing: ease.inOut }) : 0;
  const xa = ax + (youWalk ? (youWalk.to - ax) * pa : 0) + (stepAhead?.dx ?? 0) * sa, xb = bx + (twinWalk ? (twinWalk.to - bx) * pb : 0);
  const dk = doors ? interpolate(f, [doors.at, doors.at + 10], [0, 1], clamp) : 0;
  const op = doors ? interpolate(f, [doors.openAt, doors.openAt + 16], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const st = doors?.strikeAt !== undefined ? interpolate(f, [doors.strikeAt, doors.strikeAt + 8], [0, 1], clamp) : 1;
  const ha = h * (1 + 0.06 * sa);
  const lab = (t: string, x: number, c: string, o: number, hh: number) => <div style={{ position: "absolute", left: x, top: doors ? Math.min(y - hh * 1.12 - 70, y - doors.h - 96) : y - hh * 1.12 - 70, transform: "translateX(-50%)", fontFamily: FONT.head,
    fontWeight: 900, fontSize: 56, color: c, letterSpacing: 3, opacity: o, textShadow: "0 3px 14px rgba(0,0,0,.85)", whiteSpace: "nowrap" }}>{t}</div>;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {doors && <g opacity={dk}><Door x={doors.xs[0]} y={y} h={doors.h} kind="erased" open={op} color={ND.open} strike={st} /><Door x={doors.xs[1]} y={y} h={doors.h} kind="plain" open={op} color={ND.twin} /></g>}
        <ellipse cx={(xa + xb) / 2} cy={y + 8} rx={Math.abs(xb - xa) / 2 + h * 0.35} ry={22} fill="rgba(0,0,0,.35)" opacity={ka} />
        <g opacity={ka}><Figure x={xa} y={y + sa * 30} h={ha} color={ND.open} bob={bob(pa)} /></g>
        <g opacity={kb}><Figure x={xb} y={y} h={h} color={ND.twin} bob={bob(pb)} /></g>
      </svg>
      {labels[0] && lab(labels[0], xa, ND.open, ka, ha)}{labels[1] && lab(labels[1], xb, ND.twin, kb, h)}
      {children}
    </div>
  );
};

/** Five calendar sheets in a row; sheet i lands on at[i]. */
export const CalSheets: React.FC<{ x: number; y: number; at: number[]; w?: number; gap?: number }> = ({ x, y, at, w = 150, gap = 26 }) => {
  const f = useCurrentFrame();
  return (
    <>{at.map((a, i) => {
      const k = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.back });
      return <div key={i} style={{ position: "absolute", left: x + i * (w + gap), top: y, width: w, height: w * 1.25, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * -40}px) rotate(${(i - 2) * 1.5}deg)`,
        background: `linear-gradient(170deg, ${ND.paper}, ${ND.paperShade})`, borderRadius: 12, boxShadow: "0 18px 40px rgba(0,0,0,.5)", overflow: "hidden" }}>
        <div style={{ height: w * 0.26, background: ND.line }} />
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.46, color: ND.ink, textAlign: "center", lineHeight: 1, marginTop: w * 0.1 }}>{i + 1}</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: ND.inkDim, textAlign: "center" }}>{i === 0 ? "год" : i < 4 ? "года" : "лет"}</div>
      </div>;
    })}</>
  );
};

/** SP8: a stair of 3 doors going up to the right; the top one is «ДЛЯ ВЫПУСКНИКОВ». */
export const DoorStairs: React.FC<{ at: number; strikeAt: number; openAt: number; x?: number; y?: number; step?: [number, number] }> = ({ at, strikeAt, openAt, x = 260, y = 930, step = [440, 170] }) => {
  const f = useCurrentFrame();
  const k = (i: number) => interpolate(f, [at + i * 5, at + i * 5 + 10], [0, 1], { ...clamp, easing: ease.out });
  const st = interpolate(f, [strikeAt, strikeAt + 8], [0, 1], clamp);
  const op = interpolate(f, [openAt, openAt + 16], [0, 1], { ...clamp, easing: ease.out });
  const dh = 330;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const sx = x + i * step[0], sy = y - i * step[1];
        return <g key={i} opacity={k(i)}>
          <path d={`M ${sx - 60} ${sy} L ${sx + step[0] - 60} ${sy} L ${sx + step[0] - 60} ${sy + i * step[1] + 0} `} stroke="rgba(255,255,255,.0)" fill="none" />
          <rect x={sx - 60} y={sy} width={step[0]} height={1080 - sy} fill={i === 2 ? "rgba(91,155,232,.16)" : "rgba(174,182,194,.10)"} stroke="rgba(255,255,255,.35)" strokeWidth={3} />
          <Door x={sx + 120} y={sy} h={dh} kind={i === 2 ? "erased" : "plain"} open={i === 2 ? op : 0} color={i === 2 ? ND.grad : ND.twin} strike={i === 2 ? st : 1} />
        </g>;
      })}
    </svg>
  );
};

/** SP10: horizontal interval 4 % … 23 % with a point at 13 %. Scale 0–30 %. */
export const ErrorBar: React.FC<{ x: number; y: number; w: number; at: number; lowAt: number; highAt: number; pointAt: number }> = ({ x, y, w, at, lowAt, highAt, pointAt }) => {
  const f = useCurrentFrame();
  const X = (v: number) => x + (w * v) / 30;
  const ax = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const pt = interpolate(f, [pointAt, pointAt + 8], [0, 1], { ...clamp, easing: ease.back });
  const lo = interpolate(f, [lowAt, lowAt + 10], [0, 1], { ...clamp, easing: ease.out });
  const hi = interpolate(f, [highAt, highAt + 10], [0, 1], { ...clamp, easing: ease.out });
  const l = X(13) - (X(13) - X(4)) * lo, r = X(13) + (X(23) - X(13)) * hi;
  const num = (v: string, cx: number, o: number, big: boolean) => <text x={cx} y={y - 70} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={big ? 110 : 80}
    fill={C.lime} stroke={C.limeOutline} strokeWidth={5} paintOrder="stroke" opacity={o}>{v}</text>;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g opacity={ax}>
        <line x1={x} y1={y} x2={x + w} y2={y} stroke="rgba(255,255,255,.4)" strokeWidth={4} />
        {[0, 10, 20, 30].map((v) => <g key={v}><line x1={X(v)} y1={y - 14} x2={X(v)} y2={y + 14} stroke="rgba(255,255,255,.5)" strokeWidth={3} />
          <text x={X(v)} y={y + 70} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={44} fill="rgba(255,255,255,.7)">{v} %</text></g>)}
      </g>
      {(lo > 0 || hi > 0) && <rect x={l} y={y - 22} width={r - l} height={44} rx={22} fill="rgba(91,208,138,.35)" stroke={ND.open} strokeWidth={4} />}
      {lo > 0 && <line x1={l} y1={y - 46} x2={l} y2={y + 46} stroke={ND.open} strokeWidth={8} strokeLinecap="round" />}
      {hi > 0 && <line x1={r} y1={y - 46} x2={r} y2={y + 46} stroke={ND.open} strokeWidth={8} strokeLinecap="round" />}
      <circle cx={X(13)} cy={y} r={26 * pt} fill="#fff" stroke={ND.ink} strokeWidth={4} />
      {num("13 %", X(13), pt * (1 - 0.6 * Math.max(lo, hi)), false)}
      {num("4 %", X(4), lo, true)}
      {num("23 %", X(23), hi, true)}
    </svg>
  );
};

/** SP11: two desks; person icons; salary bars (heights 0–1) grow on barsAt, the green one settles lower on shrinkAt. */
export const Desks: React.FC<{ at: number; barsAt: number; shrinkAt: number; green?: number }> = ({ at, barsAt, shrinkAt, green = 0.74 }) => {
  const f = useCurrentFrame();
  const k = (d: number) => interpolate(f, [at + d, at + d + 12], [0, 1], { ...clamp, easing: ease.out });
  const gb = interpolate(f, [barsAt, barsAt + 16], [0, 1], { ...clamp, easing: ease.out });
  const sh = interpolate(f, [shrinkAt, shrinkAt + 14], [1, green], { ...clamp, easing: ease.inOut });
  const desk = (cx: number, color: string, label: string, d: number, bar: number) => (
    <g opacity={k(d)} transform={`translate(0, ${(1 - k(d)) * 30})`}>
      {/* pay bar on a small plinth, labelled */}
      <rect x={cx - 110} y={580 - 380 * bar * gb} width={220} height={380 * bar * gb} rx={12} fill={color} opacity={0.9 * Math.min(1, gb * 3)} />
      <rect x={cx - 150} y={580} width={300} height={8} rx={4} fill="rgba(255,255,255,.55)" opacity={Math.min(1, gb * 3)} />
      <text x={cx} y={632} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={38} fill="rgba(255,255,255,.75)" opacity={Math.min(1, gb * 3)}>зарплата</text>
      {/* person: head + shoulders (faceless) */}
      <circle cx={cx} cy={706} r={40} fill={color} />
      <path d={`M ${cx - 90} 812 C ${cx - 90} 744, ${cx + 90} 744, ${cx + 90} 812 Z`} fill={color} />
      {/* desk */}
      <rect x={cx - 240} y={800} width={480} height={26} rx={8} fill="#C9CFD8" />
      <rect x={cx - 220} y={826} width={18} height={110} fill="#8E97A3" /><rect x={cx + 202} y={826} width={18} height={110} fill="#8E97A3" />
      <rect x={cx - 150} y={730} width={150} height={70} rx={6} fill="#2A3340" stroke="rgba(255,255,255,.3)" strokeWidth={3} />
      <text x={cx} y={1000} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={52} fill={color} style={{ letterSpacing: 2 }}>{label}</text>
    </g>
  );
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={240} y1={560} x2={1680} y2={560} stroke="rgba(255,255,255,.0)" />
      {desk(620, ND.open, "БЕЗ ДИПЛОМА", 0, sh)}
      {desk(1300, ND.grad, "С ДИПЛОМОМ", 6, 1)}
    </svg>
  );
};

/** Our own drawn subscribe button (no platform UI): rounded crimson pill «ПОДПИСАТЬСЯ», pops on `at`, pressed on `press`. */
export const SubButton: React.FC<{ x: number; y: number; at: number; press: number; text?: string; done?: string }> = ({ x, y, at, press, text = "ПОДПИСАТЬСЯ", done = "ВЫ С НАМИ" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const p = interpolate(f, [press, press + 3, press + 8], [1, 0.9, 1], clamp);
  const dn = f >= press + 3;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${(0.6 + 0.4 * k) * p})`, opacity: Math.min(1, k * 1.5),
      background: dn ? ND.ink2 : ND.line, border: dn ? `3px solid ${ND.open}` : "3px solid rgba(255,255,255,.2)", borderRadius: 60, padding: "30px 70px",
      boxShadow: `0 20px 50px rgba(0,0,0,.55), 0 0 40px ${dn ? ND.openGlow : "rgba(224,70,90,.35)"}`, fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: dn ? ND.open : "#fff",
      letterSpacing: 3, whiteSpace: "nowrap" }}>{dn ? done : text}</div>
  );
};

/** Paper note: a small paper card with a kicker and a big number in ink; optional red strike on `strikeAt`. */
export const PaperNote: React.FC<{ x: number; y: number; at: number; kicker: string; big: string; strikeAt?: number; rot?: number; w?: number; color?: string; bigAt?: number }> = ({
  x, y, at, kicker, big, strikeAt, bigAt, rot = -2, w = 640, color = ND.ink,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const st = strikeAt !== undefined ? interpolate(f, [strikeAt, strikeAt + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const bk = bigAt !== undefined ? interpolate(f, [bigAt, bigAt + 8], [0, 1], { ...clamp, easing: ease.back }) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(${rot}deg)`,
      background: `linear-gradient(170deg, ${ND.paper}, ${ND.paperShade})`, borderRadius: 14, padding: "34px 48px 40px", boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: ND.inkDim }}>{kicker}</div>
      <div style={{ position: "relative", display: "inline-block", fontFamily: FONT.head, fontWeight: 900, fontSize: 120, color, lineHeight: 1.05, marginTop: 10, whiteSpace: "nowrap",
        opacity: Math.min(1, bk * 1.5), transform: `scale(${0.8 + 0.2 * bk})`, transformOrigin: "0 100%" }}>
        {big}
        {st > 0 && <div style={{ position: "absolute", left: -12, top: "48%", height: 18, borderRadius: 9, width: `calc(${st * 100}% + 24px)`, background: ND.line, transform: "rotate(-4deg)", transformOrigin: "0 50%" }} />}
      </div>
    </div>
  );
};
