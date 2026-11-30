// COUNTRY BARS (fast 2D): horizontal ranked bars that grow one after another; one bar can be the «страна выдоха» (breath-teal, with
// a puff icon) and slides into its rank. Labels ≥ 40 px, no axis numbers unless `value` strings are given (≤ 2 numbers on screen!).
//   <CountryBars x={140} y={220} w={1100} at={0} rows={[{ name: "Китай", v: 1 }, …, { name: "СТРАНА ВЫДОХА", v: 0.17, breath: true }]} />
// Also <TwoBars> for a simple A vs B (e.g. выдох vs авиация) that sits INSIDE footage.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { BT, clamp } from "./theme";

export type BarRow = { name: string; v: number; breath?: boolean; color?: string; value?: string };
export const CountryBars: React.FC<{ x: number; y: number; w: number; at: number; rows: BarRow[]; every?: number; rowH?: number; insertAt?: number }> = ({
  x, y, w, at, rows, every = 6, rowH = 96, insertAt,
}) => {
  const f = useCurrentFrame();
  const lab = 360;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      {rows.map((r, i) => {
        const a = r.breath && insertAt !== undefined ? insertAt : at + i * every;
        const k = interpolate(f, [a, a + 12], [0, 1], { ...clamp, easing: ease.out });
        const col = r.color ?? (r.breath ? BT.breathTint : "rgba(255,255,255,0.78)");
        return (
          <div key={r.name} style={{ position: "absolute", top: i * rowH, left: 0, width: w, height: rowH - 18, opacity: Math.min(1, k * 2),
            transform: r.breath ? `translateX(${(1 - k) * 200}px)` : undefined }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: lab - 24, textAlign: "right", fontFamily: FONT.head, fontWeight: r.breath ? 900 : 700,
              fontSize: 42, lineHeight: `${rowH - 18}px`, color: r.breath ? BT.breath : "#fff", whiteSpace: "nowrap", textShadow: "0 3px 12px rgba(0,0,0,.8)" }}>{r.name}</div>
            <div style={{ position: "absolute", left: lab, top: 10, height: rowH - 38, width: (w - lab) * r.v * k, borderRadius: 10, background: col,
              boxShadow: r.breath ? `0 0 30px ${BT.breathTint}` : "0 8px 20px rgba(0,0,0,.4)" }} />
            {r.value && <div style={{ position: "absolute", left: lab + (w - lab) * r.v * k + 20, top: 0, fontFamily: FONT.head, fontWeight: 900, fontSize: 44,
              lineHeight: `${rowH - 18}px`, color: "#D7E012", opacity: k }}>{r.value}</div>}
          </div>
        );
      })}
    </div>
  );
};

export const TwoBars: React.FC<{ x: number; y: number; h: number; at: number; a: { name: string; v: number; color?: string }; b: { name: string; v: number; color?: string }; gap?: number; bw?: number }> = ({
  x, y, h, at, a, b, gap = 60, bw = 190,
}) => {
  const f = useCurrentFrame();
  const bar = (r: { name: string; v: number; color?: string }, i: number) => {
    const k = interpolate(f, [at + i * 8, at + i * 8 + 14], [0, 1], { ...clamp, easing: ease.out });
    return (
      <div key={r.name} style={{ position: "absolute", left: i * (bw + gap), bottom: 0, width: bw }}>
        <div style={{ height: h * r.v * k, borderRadius: "14px 14px 0 0", background: r.color ?? "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.45)" }} />
        <div style={{ position: "absolute", top: "100%", marginTop: 14, width: bw + 60, left: -30, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 40,
          color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.9)", opacity: k }}>{r.name}</div>
      </div>
    );
  };
  return <div style={{ position: "absolute", left: x, top: y, width: 2 * bw + gap, height: h }}>{bar(a, 0)}{bar(b, 1)}</div>;
};
