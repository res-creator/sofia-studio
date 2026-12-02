// cl SIGNATURE 2: CASH — generic drawn banknotes and coins. NO real currency designs: no portraits, no emblems, no real serials, no
// security features; a tinted paper rectangle with a frame, a fine diagonal pattern, a plain rosette and a big value + a Russian unit word
// («КРОН», «РУПИЙ», «₽», «€»). Safe to show sharp (cannot read as counterfeit imagery).
//   Banknote  — one note at (x, y) centre; `kind` krona|rupee|ruble|euro|neutral picks the tint; `value`, `unit`; `at` drops it in; `rot`; `w`;
//               `dim` (0..1) greys it out («перестали быть платёжным средством»); `strikeAt` draws a red ✕ across it.
//   NoteFan   — n notes fanned (a «пачка»); `count` how many are visible (animate it for «вдвое меньше» / «вдвое больше»).
//   Coin      — a gold coin with a value.
//   Envelope  — an open paper envelope with notes peeking out; `fill` 0..1 = how full (the 7-day reserve empties: fill = 1 − day/7).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { CL, clamp, ease } from "./theme";

export type NoteKind = "krona" | "rupee" | "ruble" | "euro" | "neutral";
const TINT: Record<NoteKind, string[]> = { krona: CL.noteKrona, rupee: CL.noteRupee, ruble: CL.noteRuble, euro: CL.noteEuro, neutral: CL.noteNeutral };

export const NoteFace: React.FC<{ w?: number; kind?: NoteKind; value?: string; unit?: string; dim?: number }> = ({ w = 520, kind = "neutral", value = "1000", unit = "", dim = 0 }) => {
  const h = Math.round(w * 0.48), [a, b] = TINT[kind], s = w / 520;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 10 * s, overflow: "hidden", filter: dim ? `grayscale(${dim}) brightness(${1 - 0.35 * dim})` : undefined,
      background: `linear-gradient(120deg, ${a} 0%, ${b} 100%)`, boxShadow: "0 18px 40px rgba(0,0,0,.45)" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(35deg, rgba(0,0,0,.06) 0 ${2 * s}px, rgba(0,0,0,0) ${2 * s}px ${9 * s}px)` }} />
      <div style={{ position: "absolute", left: 26 * s, top: 26 * s, right: 26 * s, bottom: 26 * s, border: `${3 * s}px solid rgba(0,0,0,.22)`, borderRadius: 6 * s }} />
      <div style={{ position: "absolute", left: 50 * s, top: h / 2 - 85 * s, width: 170 * s, height: 170 * s, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,.55) 0%, rgba(255,255,255,.12) 60%, rgba(255,255,255,0) 72%)" }} />
      <svg width={180 * s} height={180 * s} viewBox="-50 -50 100 100" style={{ position: "absolute", left: 245 * s, top: h / 2 - 90 * s, opacity: 0.35 }}>
        {[44, 36, 28, 20, 12].map((r, i) => <circle key={i} r={r} fill="none" stroke="rgba(0,0,0,.6)" strokeWidth={1.4} strokeDasharray={i % 2 ? "3 3" : undefined} />)}
      </svg>
      <div style={{ position: "absolute", right: 46 * s, top: 34 * s, fontFamily: FONT.head, fontWeight: 900, fontSize: 82 * s, lineHeight: 1, color: "rgba(20,24,30,.78)", letterSpacing: -1 }}>{value}</div>
      {unit && <div style={{ position: "absolute", right: 46 * s, bottom: 38 * s, fontFamily: FONT.head, fontWeight: 800, fontSize: 40 * s, lineHeight: 1, color: "rgba(20,24,30,.7)", letterSpacing: 3 }}>{unit}</div>}
    </div>
  );
};

export const Banknote: React.FC<{ x: number; y: number; at?: number; w?: number; kind?: NoteKind; value?: string; unit?: string; rot?: number; dim?: number; strikeAt?: number }> = ({
  x, y, at = -100, w = 520, kind = "neutral", value = "1000", unit = "", rot = -6, dim = 0, strikeAt }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const st = strikeAt !== undefined ? interpolate(f, [strikeAt, strikeAt + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const h = w * 0.48;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - k) * -80}px) rotate(${rot + (1 - k) * 8}deg)`, opacity: Math.min(1, k * 1.5) }}>
      <NoteFace w={w} kind={kind} value={value} unit={unit} dim={Math.max(dim, st * 0.8)} />
      {st > 0 && <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${w * 0.1} ${h * 0.1} L ${w * 0.9} ${h * 0.9} M ${w * 0.9} ${h * 0.1} L ${w * 0.1} ${h * 0.9}`} stroke={CL.off} strokeWidth={w / 30} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - st} fill="none" /></svg>}
    </div>
  );
};

export const NoteFan: React.FC<{ x: number; y: number; at?: number; n?: number; count?: number; w?: number; kind?: NoteKind; value?: string; unit?: string; spread?: number }> = ({
  x, y, at = -100, n = 6, count, w = 440, kind = "neutral", value = "1000", unit = "", spread = 9 }) => {
  const f = useCurrentFrame();
  const vis = count ?? n;
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      {Array.from({ length: n }, (_, i) => {
        const k = interpolate(f, [at + i * 2, at + i * 2 + 10], [0, 1], { ...clamp, easing: ease.back });
        const on = interpolate(vis - i, [0, 1], [0, 1], clamp);
        const r = (i - (n - 1) / 2) * spread;
        return <div key={i} style={{ position: "absolute", left: 0, top: 0, transformOrigin: "50% 140%", opacity: Math.min(1, k * 1.5) * on,
          transform: `translate(-50%,-50%) rotate(${r * k}deg) translateY(${(1 - on) * -40}px)` }}><NoteFace w={w} kind={kind} value={value} unit={unit} /></div>;
      })}
    </div>
  );
};

export const Coin: React.FC<{ x: number; y: number; at?: number; d?: number; value?: string }> = ({ x, y, at = -100, d = 160, value = "1" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: d, height: d, borderRadius: "50%", transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5),
      background: `radial-gradient(circle at 35% 30%, #FFE7A3, ${CL.cash} 45%, ${CL.cashDeep} 100%)`, boxShadow: "0 14px 30px rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: d * 0.09, borderRadius: "50%", border: `${Math.max(2, d / 40)}px solid rgba(120,80,10,.45)` }} />
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: d * 0.42, color: "rgba(90,60,6,.75)" }}>{value}</div>
    </div>
  );
};

export const Envelope: React.FC<{ x: number; y: number; at?: number; w?: number; fill?: number; kind?: NoteKind; value?: string; unit?: string; label?: string; rot?: number }> = ({
  x, y, at = -100, w = 640, fill = 1, kind = "krona", value = "500", unit = "", label, rot = -3 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const h = w * 0.62, n = 4;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 1.5) }}>
      {Array.from({ length: n }, (_, i) => {
        const on = interpolate(fill * n - i, [0, 1], [0, 1], clamp);
        return <div key={i} style={{ position: "absolute", left: w * 0.1 + i * 10, top: -h * 0.34 * on + h * 0.06 + i * 6, opacity: on, transform: `rotate(${(i - 1.5) * 3}deg)` }}>
          <NoteFace w={w * 0.8} kind={kind} value={value} unit={unit} /></div>;
      })}
      <div style={{ position: "absolute", inset: 0, borderRadius: 12, background: `linear-gradient(170deg, ${CL.paper}, ${CL.paperShade})`, boxShadow: "0 30px 70px rgba(0,0,0,.55)" }} />
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M 0 ${h} L ${w / 2} ${h * 0.45} L ${w} ${h}`} fill="none" stroke="rgba(0,0,0,.12)" strokeWidth={4} />
        <path d={`M 0 0 L ${w / 2} ${h * 0.5} L ${w} 0`} fill="none" stroke="rgba(0,0,0,.08)" strokeWidth={3} />
      </svg>
      {label && <div style={{ position: "absolute", left: 0, right: 0, bottom: h * 0.12, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, w * 0.07),
        color: CL.marker, transform: "rotate(-2deg)" }}>{label}</div>}
    </div>
  );
};
