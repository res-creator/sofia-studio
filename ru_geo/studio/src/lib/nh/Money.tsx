// nh SIGNATURE 3: yen → ruble tags and the treasury address (2D).
//   YenRubTag   — a dark plate: the yen amount (lime) appears whole; on `convertAt` an arrow + the ruble amount (gold) slide in under it, with the
//                 kicker «если пересчитать по курсу ЦБ…» and a small footnote «курс ЦБ РФ на 28.11.2026 · наш расчёт» (the film's single rate).
//   AddressCard — paper label «КОМУ:» + a name typed in letter by letter («КАЗНА»); optional crossed-out lines before it («НАСЛЕДНИКАМ»).
//   PriceTag, Stamp — read-only re-export from lib/as/Money (paper tag on a string; slammed outlined word).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { NH, CBR, clamp, ease } from "./theme";
export { PriceTag, Stamp } from "../as/Money";

export const YenRubTag: React.FC<{ x: number; y: number; at: number; yen: string; rub?: string; convertAt?: number; kicker?: string; note?: string; size?: number;
  anchor?: "left" | "center"; yenLabel?: string }> = ({
  x, y, at, yen, rub, convertAt, kicker = "если пересчитать по курсу ЦБ…", note = `курс ЦБ РФ на ${CBR.date} · наш расчёт`, size = 130, anchor = "left", yenLabel,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const c = convertAt !== undefined ? interpolate(f, [convertAt, convertAt + 12], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const num = (s: string, col: string, sz: number) => <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: sz, lineHeight: 1, color: col, whiteSpace: "nowrap",
    WebkitTextStroke: `${sz * 0.045}px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: "0 10px 30px rgba(0,0,0,.55)", letterSpacing: -1 }}>{s}</div>;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${anchor === "center" ? "-50%" : "0"}) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 1.5),
      transformOrigin: "0 0", background: NH.plate, border: `2px solid ${NH.plateEdge}`, borderRadius: 28, padding: "34px 52px 36px", boxShadow: "0 24px 60px rgba(0,0,0,.55)" }}>
      {num(yen, C.lime, size)}
      {yenLabel && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: "#fff", marginTop: 12, whiteSpace: "nowrap" }}>{yenLabel}</div>}
      {rub && c > 0 && <div style={{ overflow: "hidden", maxHeight: 400 * c, opacity: c }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: "rgba(255,255,255,.85)", margin: "22px 0 8px", whiteSpace: "nowrap" }}>↓ {kicker}</div>
        {num(rub, NH.rub, size * 0.92)}
        <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 38, color: "rgba(255,255,255,.62)", marginTop: 14, whiteSpace: "nowrap" }}>{note}</div>
      </div>}
    </div>
  );
};

export const AddressCard: React.FC<{ x: number; y: number; at: number; to: string; typeAt?: number; struck?: { text: string; at: number }[]; w?: number; rot?: number; size?: number }> = ({
  x, y, at, to, typeAt, struck = [], w = 820, rot = -2, size = 110,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const t0 = typeAt ?? at + 10; const chars = [...to];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 60}px) rotate(${rot}deg)`,
      background: `linear-gradient(170deg, ${NH.paper}, ${NH.paperShade})`, borderRadius: 14, padding: "36px 50px 40px", boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: NH.inkDim }}>КОМУ:</div>
      {struck.map((s, i) => {
        const a = interpolate(f, [s.at, s.at + 6], [0, 1], clamp);
        return <div key={i} style={{ position: "relative", fontFamily: FONT.head, fontWeight: 800, fontSize: 56, color: NH.inkDim, marginTop: 6, display: "inline-block", marginRight: 26 }}>
          {s.text}<div style={{ position: "absolute", left: -6, top: "52%", height: 9, borderRadius: 5, width: `${a * 106}%`, background: NH.tick }} /></div>;
      })}
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: NH.ink, lineHeight: 1.05, marginTop: 8, whiteSpace: "nowrap" }}>
        {chars.map((ch, i) => <span key={i} style={{ opacity: interpolate(f, [t0 + i * 2.5, t0 + i * 2.5 + 2], [0, 1], clamp) }}>{ch}</span>)}
      </div>
      <div style={{ height: 4, background: "rgba(28,26,23,.25)", marginTop: 10 }} />
    </div>
  );
};
