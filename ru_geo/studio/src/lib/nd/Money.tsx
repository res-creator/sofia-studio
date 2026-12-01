// nd: dollar → ruble tags (2D). One rate for the whole film: CBR 82,2732 ₽/$ (28.11.2026).
//   UsdRubTag — dark plate: the dollar amount (lime) appears whole; on `convertAt` an arrow + the ruble line (gold) slide in under it, with a kicker
//               and a footnote «курс ЦБ РФ на 28.11.2026 · наш расчёт». (copy of lib/nh/Money YenRubTag with dollar defaults)
//   Bars, PriceTag, Stamp — read-only re-export from lib/as/Money.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { ND, CBR, clamp, ease } from "./theme";
export { PriceTag, Stamp, Bars } from "../as/Money";

export const UsdRubTag: React.FC<{ x: number; y: number; at: number; usd: string; rub?: string; convertAt?: number; kicker?: string; note?: string; size?: number;
  anchor?: "left" | "center"; usdLabel?: string }> = ({
  x, y, at, usd, rub, convertAt, kicker = "по курсу на конец ноября", note = `курс ЦБ РФ на ${CBR.date} · наш расчёт`, size = 130, anchor = "left", usdLabel,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const c = convertAt !== undefined ? interpolate(f, [convertAt, convertAt + 12], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const num = (s: string, col: string, sz: number) => <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: sz, lineHeight: 1, color: col, whiteSpace: "nowrap",
    WebkitTextStroke: `${sz * 0.045}px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: "0 10px 30px rgba(0,0,0,.55)", letterSpacing: -1 }}>{s}</div>;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${anchor === "center" ? "-50%" : "0"}) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 1.5),
      transformOrigin: "0 0", background: ND.plate, border: `2px solid ${ND.plateEdge}`, borderRadius: 28, padding: "34px 52px 36px", boxShadow: "0 24px 60px rgba(0,0,0,.55)" }}>
      {num(usd, C.lime, size)}
      {usdLabel && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 42, color: "#fff", marginTop: 14, whiteSpace: "nowrap" }}>{usdLabel}</div>}
      {rub && c > 0 && <div style={{ overflow: "hidden", maxHeight: 400 * c, opacity: c }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: "rgba(255,255,255,.85)", margin: "22px 0 8px", whiteSpace: "nowrap" }}>↓ {kicker}</div>
        {num(rub, ND.rub, size * 0.92)}
        <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 38, color: "rgba(255,255,255,.62)", marginTop: 14, whiteSpace: "nowrap" }}>{note}</div>
      </div>}
    </div>
  );
};
