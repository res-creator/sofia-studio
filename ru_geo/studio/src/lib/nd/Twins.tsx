// nd SIGNATURE 3: «ДВОЙНИК» — two identical FACELESS 2D figures (same height, same bag). Max 3 scenes in the whole film (SCRIPT TWIN 1–3;
// TWIN 1 and TWIN 2 are ch.2, TWIN 3 ch.3). Never a face, never a name tag implying a real person. Labels «ВЫ» / «ДВОЙНИК».
//   <TwinPair at ax bx y h youColor twinColor labels walk={{ at, dx }} stepAhead={{ at, dx }} doors={{ at, kinds: ["erased","plain"] }} />
// walk: both walk towards their doors (dx px, little bob); doors: two drawn doors behind them; the left door carries a tiny struck line (the
// erased requirement), the right one is plain. stepAhead: «ВЫ» quietly steps forward (TWIN 3).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { ND, clamp, ease } from "./theme";

export const Figure: React.FC<{ x: number; y: number; h: number; color?: string; bob?: number; bag?: boolean }> = ({ x, y, h, color = ND.twin, bob = 0, bag = true }) => (
  <g transform={`translate(${x},${y + bob})`}>
    <circle cx={0} cy={-h * 0.8} r={h * 0.12} fill={color} />
    <path d={`M ${-h * 0.2} 0 L ${-h * 0.19} ${-h * 0.42} C ${-h * 0.2} ${-h * 0.58}, ${-h * 0.12} ${-h * 0.64}, 0 ${-h * 0.64} C ${h * 0.12} ${-h * 0.64}, ${h * 0.2} ${-h * 0.58}, ${h * 0.19} ${-h * 0.42} L ${h * 0.2} 0 Z`} fill={color} />
    {bag && <path d={`M ${h * 0.2} ${-h * 0.36} L ${h * 0.34} ${-h * 0.36} L ${h * 0.34} ${-h * 0.18} L ${h * 0.2} ${-h * 0.18} Z M ${h * 0.24} ${-h * 0.36} C ${h * 0.24} ${-h * 0.44}, ${h * 0.3} ${-h * 0.44}, ${h * 0.3} ${-h * 0.36}`}
      fill="none" stroke={color} strokeWidth={h * 0.025} strokeLinejoin="round" />}
  </g>
);
const Door: React.FC<{ x: number; y: number; h: number; kind: "erased" | "plain"; open: number; color: string }> = ({ x, y, h, kind, open, color }) => {
  const w = h * 0.5;
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill="rgba(255,255,255,.05)" stroke={color} strokeWidth={5} rx={6} />
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={`rgba(255,240,200,${0.5 * open})`} rx={6} />
      <path d={`M ${x - w / 2} ${y - h} L ${x - w / 2 + w * (1 - 0.65 * open)} ${y - h + h * 0.04 * open} L ${x - w / 2 + w * (1 - 0.65 * open)} ${y - h * 0.04 * open} L ${x - w / 2} ${y} Z`}
        fill="#1A212B" stroke={color} strokeWidth={4} />
      <rect x={x - w * 0.32} y={y - h * 0.86} width={w * 0.64} height={h * 0.16} fill="rgba(245,243,238,.92)" rx={4} />
      {[0, 1, 2].map((i) => <rect key={i} x={x - w * 0.26} y={y - h * 0.83 + i * h * 0.045} width={w * (i === 1 ? 0.4 : 0.52)} height={h * 0.018} fill="rgba(22,26,32,.35)" />)}
      {kind === "erased" && <rect x={x - w * 0.29} y={y - h * 0.791} width={w * 0.58} height={h * 0.02} fill={ND.line} />}
    </g>
  );
};
export const TwinPair: React.FC<{ at: number; ax?: number; bx?: number; y?: number; h?: number; youColor?: string; twinColor?: string; labels?: [string, string]; labelAt?: number;
  walk?: { at: number; dur?: number; dx: number }; stepAhead?: { at: number; dx: number }; doors?: { at: number; xs?: [number, number]; h?: number; openAt?: number };
  children?: React.ReactNode }> = ({ at, ax = 700, bx = 1220, y = 900, h = 520, youColor = ND.open, twinColor = ND.twin, labels = ["ВЫ", "ДВОЙНИК"], labelAt, walk, stepAhead, doors, children }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const wp = walk ? interpolate(f, [walk.at, walk.at + (walk.dur ?? 60)], [0, 1], { ...clamp, easing: ease.inOut }) : 0;
  const bob = walk && wp > 0 && wp < 1 ? -Math.abs(Math.sin(f * 0.45)) * h * 0.02 : 0;
  const sa = stepAhead ? interpolate(f, [stepAhead.at, stepAhead.at + 18], [0, 1], { ...clamp, easing: ease.inOut }) : 0;
  const la = interpolate(f, [labelAt ?? at + 6, (labelAt ?? at + 6) + 8], [0, 1], clamp);
  const xa = ax + (walk ? -walk.dx * wp : 0), xb = bx + (walk ? walk.dx * wp : 0);
  const dh = doors?.h ?? h * 1.15; const dxs = doors?.xs ?? [ax - 280, bx + 280];
  const dk = doors ? interpolate(f, [doors.at, doors.at + 10], [0, 1], clamp) : 0;
  const op = doors?.openAt !== undefined ? interpolate(f, [doors.openAt, doors.openAt + 14], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const lab = (t: string, x: number, c: string) => <div style={{ position: "absolute", left: x, top: y - h * 1.08, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900,
    fontSize: 56, color: c, letterSpacing: 3, opacity: la, textShadow: "0 3px 14px rgba(0,0,0,.85)", whiteSpace: "nowrap" }}>{t}</div>;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: k }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {doors && <g opacity={dk}><Door x={dxs[0]} y={y} h={dh} kind="erased" open={op} color={ND.open} /><Door x={dxs[1]} y={y} h={dh} kind="plain" open={op} color={ND.twin} /></g>}
        <ellipse cx={(xa + xb) / 2} cy={y + 8} rx={(xb - xa) / 2 + h * 0.35} ry={22} fill="rgba(0,0,0,.35)" />
        <Figure x={xa + (stepAhead?.dx ?? 0) * sa} y={y + sa * 30} h={h * (1 + 0.06 * sa)} color={youColor} bob={bob} />
        <Figure x={xb} y={y} h={h} color={twinColor} bob={bob} />
      </svg>
      {labels[0] && lab(labels[0], xa + (stepAhead?.dx ?? 0) * sa, youColor)}{labels[1] && lab(labels[1], xb, twinColor)}
      {children}
    </div>
  );
};
