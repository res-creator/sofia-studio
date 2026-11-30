// Builder B kit (2D): chips, a hanging price tag, a paper page with rows that tick / get stamped, figure rows, frosted number plate.
// All text ≥ 36 px where it carries meaning; content in frame from frame 1 (callers pass negative `at` for «already there»).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../../theme";
import { HG, clamp } from "../theme";
import { Silhouette, type SilKind } from "../Silhouette";

const Icon: React.FC<{ kind: "good" | "bad" | "dot"; size: number; color: string }> = ({ kind, size, color }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: color, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(0,0,0,.3)" }}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24">
      {kind === "good" && <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.6" fill="none" strokeLinecap="round" />}
      {kind === "bad" && <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />}
      {kind === "dot" && <circle cx="12" cy="12" r="5" fill="#fff" />}
    </svg>
  </div>
);

/** Label chip that pops in: white card, coloured icon, heavy text, optional sub. */
export const Chip: React.FC<{ x: number; y: number; text: string; sub?: string; at: number; kind?: "good" | "bad" | "dot"; color?: string; size?: number; anchor?: "left" | "center" | "right"; dark?: boolean }> = ({
  x, y, text, sub, at, kind = "dot", color, size = 56, anchor = "left", dark = false,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  if (f < at) return null;
  const col = color ?? (kind === "good" ? HG.good : kind === "bad" ? HG.bad : C.lime);
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx}, -50%) scale(${0.7 + 0.3 * k})`, transformOrigin: anchor === "right" ? "100% 50%" : "0 50%", opacity: Math.min(1, k * 1.6),
      display: "flex", alignItems: "center", gap: size * 0.35, background: dark ? "rgba(14,18,24,.86)" : "#fff", borderRadius: size * 0.36, padding: `${size * 0.24}px ${size * 0.5}px ${size * 0.24}px ${size * 0.26}px`,
      boxShadow: "0 14px 34px rgba(0,0,0,.4)" }}>
      <Icon kind={kind} size={size * 1.05} color={col} />
      <div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1.02, color: dark ? "#fff" : HG.uiInk, whiteSpace: "nowrap" }}>{text}</div>
        {sub && <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: Math.max(36, size * 0.6), color: dark ? "rgba(255,255,255,.8)" : HG.uiDim, marginTop: 4, whiteSpace: "nowrap" }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Paper price tag hanging on a string from (x, y): drops in at `at` and swings to rest. */
export const PriceTag: React.FC<{ x: number; y: number; at: number; big: string; small?: string; top?: string; w?: number; color?: string; string?: number; rot?: number }> = ({
  x, y, at, big, small, top, w = 420, color = "#FFF8E6", string = 160, rot = 0,
}) => {
  const f = useCurrentFrame();
  const t = f - at;
  const drop = interpolate(t, [0, 9], [-1, 0], { ...clamp, easing: ease.out });
  const sw = t < 0 ? 0 : 14 * Math.exp(-t / 22) * Math.cos(t / 4.5) + 1.5 * Math.sin(f / 22);
  if (t < 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y + drop * 400, transformOrigin: "0 0", transform: `rotate(${sw + rot}deg)` }}>
      <div style={{ position: "absolute", left: -1.5, top: 0, width: 3, height: string, background: "rgba(255,255,255,.85)", boxShadow: "0 0 4px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: -w / 2, top: string, width: w, background: color, borderRadius: 18, padding: "54px 30px 30px", boxSizing: "border-box", textAlign: "center",
        boxShadow: "0 30px 50px rgba(0,0,0,.45), inset 0 -10px 20px rgba(120,90,40,.12)", clipPath: "polygon(22% 0, 78% 0, 100% 14%, 100% 100%, 0 100%, 0 14%)" }}>
        <div style={{ position: "absolute", left: "50%", top: 18, width: 22, height: 22, marginLeft: -11, borderRadius: 11, background: "#2a2a2a", boxShadow: "inset 0 2px 4px rgba(0,0,0,.6)" }} />
        {top && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: "#5a5246", letterSpacing: 2 }}>{top}</div>}
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.27, color: HG.ink, lineHeight: 1.05, whiteSpace: "nowrap" }}>{big}</div>
        {small && <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 40, color: "#3B3730", marginTop: 6 }}>{small}</div>}
      </div>
    </div>
  );
};

export type PageRow = { t: string; at?: number; mark?: "good" | "bad"; markAt?: number; stamp?: string; stampAt?: number };
/** A sheet of paper with a heading and rows: rows write in (`at`), get a teal tick or a crimson «НЕЛЬЗЯ» stamp landing ON the row. */
export const PaperPage: React.FC<{ x: number; y: number; w: number; head: string; kicker?: string; rows: PageRow[]; size?: number; rot?: number; gap?: number; headColor?: string }> = ({
  x, y, w, head, kicker, rows, size = 46, rot = 0, gap = 1.62, headColor = HG.ink,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `rotate(${rot}deg)`, background: "linear-gradient(175deg,#FBF8F1,#F1EBDD)", borderRadius: 6,
      padding: `${size * 1.1}px ${size * 1.2}px ${size * 1.2}px`, boxSizing: "border-box", boxShadow: "0 30px 60px rgba(0,0,0,.5), 0 2px 0 rgba(255,255,255,.6) inset" }}>
      {kicker && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(36, size * 0.8), letterSpacing: 3, color: "rgba(28,26,23,.55)" }}>{kicker}</div>}
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size * 1.45, color: headColor, lineHeight: 1.05, marginBottom: size * 0.5 }}>{head}</div>
      <div style={{ height: 4, background: HG.ink, opacity: 0.8, marginBottom: size * 0.4 }} />
      {rows.map((r, i) => {
        const a = interpolate(f, [r.at ?? -20, (r.at ?? -20) + 6], [0, 1], { ...clamp, easing: ease.out });
        const m = r.mark ? interpolate(f, [r.markAt ?? 1e9, (r.markAt ?? 1e9) + 6], [0, 1], { ...clamp, easing: ease.back }) : 0;
        const strike = r.mark === "bad" ? interpolate(f, [(r.markAt ?? 1e9) + 2, (r.markAt ?? 1e9) + 9], [0, 1], { ...clamp, easing: ease.out }) : 0;
        const col = r.mark === "good" ? HG.good : HG.bad;
        const sa = r.stampAt ?? 1e9;
        const sk = interpolate(f, [sa, sa + 4], [1.7, 1], { ...clamp, easing: ease.in });
        return (
          <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", gap: size * 0.4, height: size * gap, opacity: a, transform: `translateX(${(1 - a) * -20}px)` }}>
            <div style={{ width: size * 0.95, height: size * 0.95, flex: "none", borderRadius: size * 0.18, border: `3px solid rgba(28,26,23,.5)`, display: "flex", alignItems: "center", justifyContent: "center",
              background: m > 0 ? col : "transparent", transform: `scale(${m > 0 ? 0.6 + 0.4 * m : 1})` }}>
              {m > 0 && <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 24 24">{r.mark === "good" ? <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.6" fill="none" strokeLinecap="round" /> : <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />}</svg>}
            </div>
            <div style={{ position: "relative", fontFamily: FONT.small, fontWeight: 700, fontSize: size, color: HG.ink, whiteSpace: "nowrap" }}>
              {r.t}
              {strike > 0 && <div style={{ position: "absolute", left: -4, top: "54%", height: Math.max(4, size * 0.09), width: `${strike * 102}%`, background: col, borderRadius: 3, opacity: 0.9 }} />}
            </div>
            {r.stamp && f >= sa && (
              <div style={{ position: "absolute", right: size * 0.2, top: "50%", transform: `translateY(-50%) rotate(-6deg) scale(${sk})`, border: `${size * 0.08}px solid ${HG.stampInk}`, borderRadius: size * 0.14,
                padding: `${size * 0.04}px ${size * 0.3}px`, fontFamily: FONT.head, fontWeight: 900, fontSize: size * 0.82, color: HG.stampInk, letterSpacing: 2, opacity: 0.92, mixBlendMode: "multiply" }}>{r.stamp}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/** Row of silhouettes; `lit(i)` 0..1 brightens figure i to its tint, others stay grey; `gone(i)` 0..1 fades/lifts a figure away. */
export const FigureRow: React.FC<{ x: number; y: number; n: number; h: number; gapPx: number; kind?: (i: number) => SilKind; tint: string; lit?: (i: number) => number; gone?: (i: number) => number; dim?: string; enter?: number }> = ({
  x, y, n, h, gapPx, kind = () => "elder", tint, lit = () => 0, gone = () => 0, dim = "#8F98A3", enter = -30,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      {Array.from({ length: n }).map((_, i) => {
        const e = interpolate(f, [enter + i * 2, enter + i * 2 + 8], [0, 1], { ...clamp, easing: ease.back });
        const l = lit(i), g = gone(i);
        return (
          <div key={i} style={{ position: "absolute", left: i * gapPx, bottom: 0, opacity: Math.min(1, e * 2) * (1 - g), transform: `translateY(${(1 - e) * 60 - g * 80}px)` }}>
            <div style={{ position: "absolute", left: 0, top: 0, opacity: (1 - l) * 0.55 }}><Silhouette kind={kind(i)} tint={dim} height={h} shadow={false} /></div>
            <div style={{ position: "absolute", left: "50%", bottom: -h * 0.03, width: h * 0.36, height: h * 0.07, marginLeft: -h * 0.18, borderRadius: "50%", background: tint, opacity: l, filter: "blur(2px)" }} />
            <div style={{ opacity: l, filter: l > 0 ? `drop-shadow(0 0 ${h * 0.03}px ${tint}) drop-shadow(0 0 ${h * 0.012}px ${tint})` : undefined }}><Silhouette kind={kind(i)} tint={tint} height={h} shadow={false} /></div>
          </div>
        );
      })}
    </div>
  );
};

/** The frosted plate of the cold open (0.14): a number hidden under frosted glass; `clear` 0..1 removes the frost. */
export const FrostPlate: React.FC<{ x: number; y: number; w: number; h: number; text: string; clear: number; label?: string; size?: number }> = ({ x, y, w, h, text, clear, label, size = 260 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 40, overflow: "hidden", boxShadow: "0 40px 80px rgba(30,40,50,.28)", background: "rgba(255,255,255,.35)" }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", filter: `blur(${20 * (1 - clear)}px)`, paddingBottom: label ? 50 : 0 }}>
      <span style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: C.lime, WebkitTextStroke: `${size * 0.045}px ${C.limeOutline}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: "0 10px 30px rgba(0,0,0,.25)" }}>{text}</span>
    </div>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,.55), rgba(255,255,255,.25))", opacity: 1 - clear, boxShadow: "inset 0 0 0 3px rgba(255,255,255,.8)" }} />
    {label && <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "rgba(27,32,39,.78)", letterSpacing: 3 }}>{label}</div>}
  </div>
);
