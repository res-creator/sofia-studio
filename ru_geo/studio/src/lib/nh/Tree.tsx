// nh SIGNATURE 1: the family tree (2D, no 3D).
//   FamilyTree  — nodes (pills) + orthogonal edges that GROW; a node can be `cut` (crimson ✕, the edge turns dashed crimson, the node dims)
//                 or `gone` (fades to a ghost outline: «уберите из картины всех родных»). One node is `you` (ВЫ, white ring).
//   JP_TREE     — preset: Japan, ГК Японии ст. 887/889/890: супруг всегда; дети → родители → братья и сёстры → (их дети) племянники; двоюродные ✕.
//   QueueLadder — the law as a ladder of «очереди» (rows grow one by one; `cutAfter` draws the crimson line «дальше — казна»).
//   JP_QUEUES / RU_QUEUES — presets (Japan 3 + супруг; Russia 7 очередей, ст. 1142–1145 ГК РФ; 7-я = пасынки, падчерицы, отчим, мачеха).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { NH, clamp, ease } from "./theme";

export type TreeNode = { id: string; label: string; x: number; y: number; at: number; color?: string; cut?: number; gone?: number; you?: boolean; sub?: string; size?: number };
export type TreeEdge = { a: string; b: string; at: number; color?: string; cut?: number; dashed?: boolean };

const Pill: React.FC<{ n: TreeNode }> = ({ n }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [n.at, n.at + 9], [0, 1], { ...clamp, easing: ease.back });
  const c = n.cut !== undefined ? interpolate(f, [n.cut, n.cut + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const g = n.gone !== undefined ? interpolate(f, [n.gone, n.gone + 10], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const col = n.color ?? NH.kin; const size = n.size ?? 44;
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: n.x, top: n.y, transform: `translate(-50%,-50%) scale(${(0.7 + 0.3 * k) * (1 - 0.08 * g)})`, opacity: Math.min(1, k * 1.4) * (1 - 0.75 * g),
      background: n.you ? "rgba(255,255,255,.12)" : NH.nodeBg, border: `${n.you ? 5 : 3}px ${g > 0.5 ? "dashed" : "solid"} ${c > 0.3 ? NH.cutDim : n.you ? "#fff" : col}`,
      borderRadius: size * 0.9, padding: `${size * 0.32}px ${size * 0.7}px`, whiteSpace: "nowrap", textAlign: "center",
      boxShadow: `0 12px 30px rgba(0,0,0,.5), 0 0 ${26 * (1 - c) * (1 - g)}px ${n.you ? "rgba(255,255,255,.35)" : col + "55"}` }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: Math.max(38, size), color: c > 0.3 ? "rgba(255,255,255,.5)" : "#fff", letterSpacing: 1.5, lineHeight: 1.05 }}>{n.label}</div>
      {n.sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: col, marginTop: 4 }}>{n.sub}</div>}
      {c > 0 && <svg width={size * 2.2} height={size * 2.2} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", overflow: "visible" }}>
        <path d={`M ${size * 0.2} ${size * 0.2} L ${size * 2} ${size * 2} M ${size * 2} ${size * 0.2} L ${size * 0.2} ${size * 2}`} stroke={NH.cut} strokeWidth={size * 0.22}
          strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - c} style={{ filter: "drop-shadow(0 4px 10px rgba(0,0,0,.6))" }} /></svg>}
    </div>
  );
};

export const FamilyTree: React.FC<{ nodes: TreeNode[]; edges: TreeEdge[]; width?: number }> = ({ nodes, edges, width = 6 }) => {
  const f = useCurrentFrame();
  const N = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {edges.map((e, i) => {
          const A = N[e.a], B = N[e.b]; if (!A || !B) return null;
          const k = interpolate(f, [e.at, e.at + 12], [0, 1], { ...clamp, easing: ease.out });
          const c = e.cut !== undefined ? interpolate(f, [e.cut, e.cut + 8], [0, 1], clamp) : 0;
          const gone = Math.max(A.gone !== undefined ? interpolate(f, [A.gone, A.gone + 10], [0, 1], clamp) : 0, B.gone !== undefined ? interpolate(f, [B.gone, B.gone + 10], [0, 1], clamp) : 0);
          const my = (A.y + B.y) / 2;
          const d = A.y === B.y ? `M ${A.x} ${A.y} L ${B.x} ${B.y}` : `M ${A.x} ${A.y} L ${A.x} ${my} L ${B.x} ${my} L ${B.x} ${B.y}`;
          return <path key={i} d={d} fill="none" stroke={c > 0.3 ? NH.cut : e.color ?? "rgba(255,255,255,.55)"} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray={c > 0.3 || e.dashed ? "0.02 0.025" : 1} strokeDashoffset={c > 0.3 || e.dashed ? 0 : 1 - k} opacity={(e.dashed || c > 0.3 ? k : 1) * (1 - 0.8 * gone)} />;
        })}
      </svg>
      {nodes.map((n) => <Pill key={n.id} n={n} />)}
    </div>
  );
};

/** Japan preset (positions for a full 1920×1080 frame; shift with dx/dy; pass frames to time it). Order of the narration (c2 «КТО ВАМ РОДНЯ»). */
export const JP_TREE = (t: { you: number; spouse: number; kids: number; parents: number; sibs: number; nephews: number; cousins?: number; cousinsCut?: number }, dx = 0, dy = 0) => {
  const nodes: TreeNode[] = [
    { id: "you", label: "ВЫ", x: 1060 + dx, y: 540 + dy, at: t.you, you: true, size: 52 },
    { id: "spouse", label: "СУПРУГ", sub: "всегда", x: 1500 + dx, y: 540 + dy, at: t.spouse },
    { id: "kids", label: "ДЕТИ", sub: "1", x: 1060 + dx, y: 830 + dy, at: t.kids },
    { id: "parents", label: "РОДИТЕЛИ", sub: "2", x: 1060 + dx, y: 250 + dy, at: t.parents },
    { id: "sibs", label: "БРАТЬЯ, СЁСТРЫ", sub: "3", x: 640 + dx, y: 540 + dy, at: t.sibs },
    { id: "nephews", label: "ПЛЕМЯННИКИ", x: 640 + dx, y: 830 + dy, at: t.nephews },
  ];
  const edges: TreeEdge[] = [
    { a: "you", b: "spouse", at: t.spouse - 6 }, { a: "you", b: "kids", at: t.kids - 6 }, { a: "parents", b: "you", at: t.parents - 6 },
    { a: "parents", b: "sibs", at: t.sibs - 6 }, { a: "sibs", b: "nephews", at: t.nephews - 6 },
  ];
  if (t.cousins !== undefined) {
    nodes.push({ id: "cousins", label: "ДВОЮРОДНЫЕ", x: 300 + dx, y: 250 + dy, at: t.cousins, cut: t.cousinsCut, color: NH.cut });
    edges.push({ a: "parents", b: "cousins", at: t.cousins - 6, cut: t.cousinsCut, dashed: true });
  }
  return { nodes, edges };
};

export type QueueRow = { n: string; label: string; at: number; color?: string };
export const QueueLadder: React.FC<{ x: number; y: number; at: number; rows: QueueRow[]; w?: number; rowH?: number; title?: string; titleColor?: string;
  cutAfter?: number; cutAt?: number; cutLabel?: string; size?: number }> = ({ x, y, at, rows, w = 760, rowH = 96, title, titleColor = "#fff", cutAfter, cutAt, cutLabel = "ДАЛЬШЕ: КАЗНА", size = 40 }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const c = cutAt !== undefined ? interpolate(f, [cutAt, cutAt + 10], [0, 1], { ...clamp, easing: ease.out }) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      {title && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: titleColor, letterSpacing: 2, opacity: t, marginBottom: 18, whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0,0,0,.8)" }}>{title}</div>}
      {rows.map((r, i) => {
        const k = interpolate(f, [r.at, r.at + 10], [0, 1], { ...clamp, easing: ease.out });
        const col = r.color ?? NH.kin;
        return (
          <div key={i} style={{ position: "relative", height: rowH - 12, marginBottom: 12, width: w * k, overflow: "hidden", borderRadius: 16, background: NH.nodeBg,
            border: `2px solid ${col}88`, display: "flex", alignItems: "center", opacity: Math.min(1, k * 2), boxShadow: "0 10px 26px rgba(0,0,0,.45)" }}>
            <div style={{ flex: "none", width: rowH - 12, height: "100%", background: col, display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: FONT.head, fontWeight: 900, fontSize: size * 1.1, color: NH.ink }}>{r.n}</div>
            <div style={{ paddingLeft: 24, fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#fff", whiteSpace: "nowrap" }}>{r.label}</div>
          </div>
        );
      })}
      {cutAfter !== undefined && c > 0 && (
        <div style={{ position: "absolute", left: -20, top: (title ? 100 : 0) + cutAfter * rowH - 4, width: (w + 40) * c, height: 0, borderTop: `8px dashed ${NH.cut}` }}>
          <div style={{ position: "absolute", left: 20, top: 14, fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: NH.cut, whiteSpace: "nowrap", opacity: c,
            textShadow: "0 3px 12px rgba(0,0,0,.8)" }}>{cutLabel}</div>
        </div>
      )}
    </div>
  );
};
/** Japan: spouse always + 3 lines (ГК Японии ст. 887, 889, 890). Times are the caller's. */
export const JP_QUEUES = (at: number[]): QueueRow[] => [
  { n: "+", label: "СУПРУГ (ВСЕГДА)", at: at[0], color: NH.jp },
  { n: "1", label: "ДЕТИ (И ВНУКИ)", at: at[1], color: NH.jp },
  { n: "2", label: "РОДИТЕЛИ", at: at[2], color: NH.jp },
  { n: "3", label: "БРАТЬЯ, СЁСТРЫ, ПЛЕМЯННИКИ", at: at[3], color: NH.jp },
];
/** Russia: 7 очередей (ст. 1142–1145 ГК РФ), short labels for the screen. */
export const RU_QUEUES = (at: number[]): QueueRow[] => [
  { n: "1", label: "ДЕТИ, СУПРУГ, РОДИТЕЛИ", at: at[0], color: NH.ru },
  { n: "2", label: "БРАТЬЯ, СЁСТРЫ, ДЕДЫ", at: at[1], color: NH.ru },
  { n: "3", label: "ДЯДИ, ТЁТИ (ДВОЮРОДНЫЕ)", at: at[2], color: NH.ru },
  { n: "4", label: "ПРАДЕДЫ", at: at[3], color: NH.ru },
  { n: "5", label: "ДВОЮРОДНЫЕ ДЕДЫ, ВНУКИ", at: at[4], color: NH.ru },
  { n: "6", label: "ДЕТИ ДВОЮРОДНЫХ…", at: at[5], color: NH.ru },
  { n: "7", label: "ОТЧИМ, МАЧЕХА, ПАСЫНКИ", at: at[6], color: NH.kin },
];
