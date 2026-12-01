// nh SIGNATURE 2: «путь наследства» — the road of an heirless estate to the treasury (Japan; c4 «ДОРОГА В КАЗНУ», teased in c0).
//   EstatePath — a horizontal rail with stations that light up in turn (labels alternate above/below so they never overlap); a traveller chip
//                (flat icon by default) slides along `progress` keys; optional month ticks between two stations with a rolling «N мес» counter.
//   Typical stations: ЗАЯВЛЕНИЕ В СУД → УПРАВЛЯЮЩИЙ → ОБЪЯВЛЕНИЕ ≥ 6 МЕС → ДОЛГИ, НАЛОГИ, ПОХОРОНЫ → 3 МЕС: «ОСОБО БЛИЗКИЙ» → КАЗНА.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { NH, clamp, ease, kf } from "./theme";
import { Icon, IconName } from "./Icons";
import { rollInt } from "./Type";

export type Station = { label: string; sub?: string; at: number; pos?: number; color?: string; icon?: IconName };
export const EstatePath: React.FC<{ y?: number; x0?: number; x1?: number; at: number; stations: Station[]; progress?: [number, number][]; traveller?: IconName;
  months?: { a: number; b: number; n: number; at: number; dur?: number }; size?: number }> = ({
  y = 560, x0 = 160, x1 = 1760, at, stations, progress, traveller = "flat", months, size = 40,
}) => {
  const f = useCurrentFrame();
  const rail = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: ease.out });
  const pos = (s: Station, i: number) => x0 + (x1 - x0) * (s.pos ?? (stations.length > 1 ? i / (stations.length - 1) : 0));
  const p = progress ? kf(f, progress, ease.inOut) : 0; const tx = x0 + (x1 - x0) * p;
  const mk = months ? interpolate(f, [months.at, months.at + (months.dur ?? 40)], [0, 1], { ...clamp, easing: ease.inOut }) : 0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <line x1={x0} y1={y} x2={x0 + (x1 - x0) * rail} y2={y} stroke="rgba(255,255,255,.35)" strokeWidth={8} strokeLinecap="round" />
        {progress && <line x1={x0} y1={y} x2={tx} y2={y} stroke={NH.kin} strokeWidth={8} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${NH.kinGlow})` }} />}
        {months && Array.from({ length: months.n + 1 }, (_, i) => {
          const xa = x0 + (x1 - x0) * months.a, xb = x0 + (x1 - x0) * months.b; const xx = xa + ((xb - xa) * i) / months.n;
          const on = interpolate(mk * months.n, [i - 0.5, i], [0, 1], clamp);
          return <line key={i} x1={xx} y1={y - 26} x2={xx} y2={y + 26} stroke={NH.kin} strokeWidth={5} opacity={on} />;
        })}
      </svg>
      {stations.map((s, i) => {
        const k = interpolate(f, [s.at, s.at + 10], [0, 1], { ...clamp, easing: ease.back });
        const x = pos(s, i); const up = i % 2 === 0; const col = s.color ?? NH.kin;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x, top: y, width: 44, height: 44, borderRadius: 22, transform: `translate(-50%,-50%) scale(${0.4 + 0.6 * k})`,
              background: k > 0.5 ? col : "rgba(255,255,255,.25)", border: "4px solid #fff", boxShadow: `0 0 ${24 * k}px ${col}` }} />
            <div style={{ position: "absolute", left: x, top: up ? y - 70 : y + 70, transform: `translate(-50%, ${up ? "-100%" : "0"})`, opacity: k, textAlign: "center",
              display: "flex", flexDirection: up ? "column-reverse" : "column", alignItems: "center", gap: 10 }}>
              {s.icon && <Icon name={s.icon} size={size * 2} color={col} draw={k} />}
              <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: Math.max(38, size), color: "#fff", whiteSpace: "nowrap", letterSpacing: 1, textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{s.label}</div>
              {s.sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: col, whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{s.sub}</div>}
            </div>
          </React.Fragment>
        );
      })}
      {/* editor pass (Dec 1 2026): counter sits right of the ОБЪЯВЛЕНИЕ sub-label («≥ 6 месяцев»), was centred on it */}
      {months && mk > 0 && (
        <div style={{ position: "absolute", left: x0 + (x1 - x0) * (months.a + (months.b - months.a) * 0.78), top: y - 330, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900,
          fontSize: 72, color: "#D7E012", WebkitTextStroke: "3px #1A1A1A", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>
          {rollInt(f, months.at, months.at + (months.dur ?? 40), months.n)}&nbsp;мес</div>
      )}
      {progress && (
        <div style={{ position: "absolute", left: tx, top: y, transform: "translate(-50%,-50%)", width: 110, height: 110, borderRadius: 30, background: NH.plate,
          border: `3px solid ${NH.kin}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 34px rgba(0,0,0,.6)", opacity: rail }}>
          <Icon name={traveller} size={78} color={NH.kin} />
        </div>
      )}
    </div>
  );
};
