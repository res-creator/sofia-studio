// cl SIGNATURE 3: THE RECEIPT («ЧЕК»).
//   Receipt    — a paper till receipt that PRINTS line by line (paper grows from the top edge); lines {l, r?, at, color?, bold?}; `total` row
//                {l, r, at} under a dashed rule; zig-zag torn bottom. Text ≥ 38 px. Used for: the cold-open basket, «Подписка: 0 ₽», the
//                «наш расчёт» rows (c4 7 дней, c5 17 000 ₽), the final verdict (c8).
//   ChequeHud  — THE FILM-WIDE RUNNING «ЧЕК» (top-right corner, one HUD for the whole film, data in cheque.ts): a small receipt plate
//                «ВАШ ЧЕК» with two tallies, «+ N» (OK green: what безнал gives you) and «− M» (OFF red: what it can cost you). On every event
//                of CHEQUE a slip prints out under the plate for ~2.5 s with the line text («− НЕТ НАЛИЧНЫХ», «+ УДОБНО» …), then the tally ticks.
//                Mount ONCE per chapter over <ChapterEdit> (see chapters/cl_c0/index.tsx): <ChequeHud filmFrom={FILM_FROM} hide={HUD_HIDE} />.
//                Keep all text out of the corner x 1440–1840, y 70–420 or hide the HUD for that shot.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { CL, clamp, ease } from "./theme";
import { CHEQUE, HUD_FROM, SLIP } from "./cheque";

export type RLine = { l: string; r?: string; at: number; color?: string; bold?: boolean };
export const Receipt: React.FC<{ x: number; y: number; at?: number; w?: number; title?: string; lines: RLine[]; total?: { l: string; r: string; at: number; color?: string };
  size?: number; rot?: number }> = ({ x, y, at = -100, w = 560, title = "ЧЕК", lines, total, size = 40, rot = -2 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const lh = size * 1.5;
  const shown = lines.filter((L) => f >= L.at).length + (total && f >= total.at ? 1.6 : 0);
  const hAll = 120 + lines.length * lh + (total ? lh * 1.6 : 0) + 40;
  const hNow = Math.min(hAll, 120 + shown * lh + 40 + (lines.length ? 0 : 0));
  const row = (L: { l: string; r?: string; color?: string; bold?: boolean }, i: number, a: number, big = false) => {
    const o = interpolate(f, [a, a + 6], [0, 1], clamp);
    return <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 24, height: big ? lh * 1.3 : lh, alignItems: "center", opacity: o,
      fontFamily: FONT.head, fontWeight: big || L.bold ? 900 : 700, fontSize: big ? size * 1.25 : size, color: L.color ?? CL.ink, whiteSpace: "nowrap" }}>
      <span>{L.l}</span>{L.r && <span style={{ fontVariantNumeric: "tabular-nums" }}>{L.r}</span>}</div>;
  };
  const zig = Array.from({ length: Math.ceil(w / 28) + 1 }, (_, i) => `${i * 28} 0 ${i * 28 + 14} 14`).join(" ");
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(-50%,0) rotate(${rot}deg)`, opacity: k }}>
      <div style={{ position: "relative", width: w, height: hNow, overflow: "hidden", background: `linear-gradient(180deg, ${CL.paper}, #ECE7DB)`, padding: "34px 40px 0",
        boxSizing: "border-box", boxShadow: "0 30px 60px rgba(0,0,0,.45)" }}>
        <div style={{ textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: size * 1.1, color: CL.ink, letterSpacing: 6, height: 70 }}>{title}</div>
        {lines.map((L, i) => row(L, i, L.at))}
        {total && <div style={{ borderTop: `4px dashed ${CL.inkDim}`, marginTop: 10 }}>{row(total, 99, total.at, true)}</div>}
      </div>
      <svg width={w} height={14} style={{ display: "block" }}><polygon points={`0 0 ${zig} ${w} 0`} fill="#ECE7DB" /></svg>
    </div>
  );
};

/** The film-wide running «ЧЕК» HUD (tallies + printed slips). Events in cheque.ts (film frames). */
export const ChequeHud: React.FC<{ filmFrom: number; hide?: [number, number][] }> = ({ filmFrom, hide = [] }) => {
  const f = useCurrentFrame(); const F = filmFrom + f;
  let vis = interpolate(F, [HUD_FROM, HUD_FROM + 8], [0, 1], clamp);
  hide.forEach(([a, b]) => { vis = Math.min(vis, 1 - interpolate(f, [a - 4, a, b, b + 6], [0, 1, 1, 0], clamp)); });
  if (vis <= 0.01) return null;
  const tick = 12; // the tally ticks 12 frames after the slip starts printing
  const plus = CHEQUE.filter((e) => e.s === "+" && F >= e.F + tick).length;
  const minus = CHEQUE.filter((e) => e.s === "-" && F >= e.F + tick).length;
  const bump = (s: "+" | "-") => Math.max(0, ...CHEQUE.filter((e) => e.s === s).map((e) => interpolate(F, [e.F + tick, e.F + tick + 4, e.F + tick + 16], [0, 1, 0], clamp)));
  const cur = CHEQUE.filter((e) => F >= e.F && F < e.F + SLIP).slice(-1)[0];
  const sl = cur ? interpolate(F, [cur.F, cur.F + 10, cur.F + SLIP - 10, cur.F + SLIP], [0, 1, 1, 0], { ...clamp, easing: ease.out }) : 0;
  const tally = (s: "+" | "-", n: number) => <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: FONT.head, fontWeight: 900, fontSize: 56, lineHeight: 1,
    color: s === "+" ? "#1E8A4C" : "#C4283E", transform: `scale(${1 + 0.25 * bump(s)})`, fontVariantNumeric: "tabular-nums" }}>{s === "+" ? "+" : "−"}{n}</div>;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: vis, pointerEvents: "none" }}>
      <div style={{ position: "absolute", right: 80, top: 80, width: 330, transform: "rotate(1.5deg)", transformOrigin: "100% 0" }}>
        {cur && <div style={{ position: "absolute", left: -30, right: 0, top: 150 - 30 + 90 * sl, opacity: Math.min(1, sl * 2), background: CL.paper, padding: "14px 20px 16px",
          boxShadow: "0 16px 30px rgba(0,0,0,.45)", fontFamily: FONT.head, fontWeight: 900, fontSize: 38, lineHeight: 1.1, color: cur.s === "+" ? "#1E8A4C" : "#C4283E",
          whiteSpace: "pre-line", textAlign: "center" }}>{(cur.s === "+" ? "+ " : "− ") + cur.t}</div>}
        <div style={{ position: "relative", background: `linear-gradient(180deg, ${CL.paper}, #E6E0D2)`, padding: "16px 24px 18px", boxShadow: "0 18px 40px rgba(0,0,0,.5)",
          border: "2px solid rgba(0,0,0,.08)" }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 38, letterSpacing: 5, color: CL.ink, textAlign: "center" }}>ВАШ ЧЕК</div>
          <div style={{ borderTop: `3px dashed ${CL.inkDim}`, margin: "10px 0 12px" }} />
          <div style={{ display: "flex", justifyContent: "space-around" }}>{tally("+", plus)}{tally("-", minus)}</div>
        </div>
      </div>
    </div>
  );
};
