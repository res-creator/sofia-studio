// cl: OUR signs (drawn, Russian only, no shop names, no logos).
//   HandSign   — a paper sheet taped up, text «написано от руки» in marker blue: each line writes on (left→right wipe) from `at`, letters jitter
//                a little. c2: «КАРТОЙ ОПЛАТИТЬ НЕЛЬЗЯ / ТОЛЬКО НАЛИЧНЫЕ». Also an envelope label, a calendar note.
//   RefuseSign — a printed door sticker: a crossed-out banknote + «НАЛИЧНЫЕ НЕ ПРИНИМАЕМ» (c1 «каждый третий … слышал отказ»).
//   QrStand    — an acrylic stand with a RANDOM non-scannable code pattern and «ОПЛАТА ПО КОДУ» (India c6, Russia c7). No app names.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { CL, clamp, ease, rng } from "./theme";
import { Icon } from "./Icons";

export const HandSign: React.FC<{ x: number; y: number; at?: number; lines: string[]; w?: number; size?: number; rot?: number; per?: number; color?: string }> = ({
  x, y, at = -100, lines, w = 900, size = 72, rot = -3, per = 14, color = CL.marker }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ position: "relative", background: `linear-gradient(175deg, #FBFAF6, ${CL.paperShade})`, padding: "70px 60px 64px", boxShadow: "0 30px 60px rgba(0,0,0,.5)" }}>
        {[[-20, -24, -8], [w - 150, -22, 6]].map(([l, t, r], i) => <div key={i} style={{ position: "absolute", left: l, top: t, width: 170, height: 54, transform: `rotate(${r}deg)`,
          background: "rgba(235,225,190,.75)", boxShadow: "0 2px 6px rgba(0,0,0,.15)" }} />)}
        {lines.map((L, i) => {
          const wipe = interpolate(f, [at + 6 + i * per, at + 6 + i * per + per], [0, 1], { ...clamp, easing: ease.out });
          const r = rng(i * 31 + 7);
          return <div key={i} style={{ fontFamily: FONT.head, fontWeight: 700, fontStyle: "italic", fontSize: size, lineHeight: 1.25, color, whiteSpace: "nowrap", textAlign: "center",
            clipPath: `inset(-20% ${100 - wipe * 100}% -20% 0)`, transform: `rotate(${(i % 2 ? 1 : -1) * 1.2}deg)` }}>
            {Array.from(L).map((ch, j) => <span key={j} style={{ display: "inline-block", transform: `translateY(${(r() - 0.5) * 6}px) rotate(${(r() - 0.5) * 6}deg)` }}>{ch === " " ? " " : ch}</span>)}
          </div>;
        })}
      </div>
    </div>
  );
};

export const RefuseSign: React.FC<{ x: number; y: number; at?: number; w?: number; text?: string; rot?: number }> = ({ x, y, at = -100, w = 620, text = "НАЛИЧНЫЕ\nНЕ ПРИНИМАЕМ", rot = 2 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.5),
      background: "#FAFAF7", borderRadius: 28, border: `10px solid ${CL.off}`, padding: "34px 30px 38px", boxShadow: "0 30px 60px rgba(0,0,0,.5)", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ position: "relative", width: 200, height: 200 }}>
        <Icon name="cash" size={200} color={CL.ink} width={6} />
        <svg width={200} height={200} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}><circle cx={50} cy={50} r={44} fill="none" stroke={CL.off} strokeWidth={8} />
          <path d="M 19 81 L 81 19" stroke={CL.off} strokeWidth={8} strokeLinecap="round" /></svg>
      </div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: Math.max(46, w * 0.085), color: CL.ink, textAlign: "center", lineHeight: 1.1, whiteSpace: "pre-line" }}>{text}</div>
    </div>
  );
};

export const QrStand: React.FC<{ x: number; y: number; at?: number; h?: number; seed?: number; label?: string; tilt?: number; ok?: number }> = ({ x, y, at = -100, h = 620, seed = 5, label = "ОПЛАТА ПО КОДУ", tilt = -3, ok }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const o = ok !== undefined ? interpolate(f, [ok, ok + 8], [0, 1], { ...clamp, easing: ease.back }) : 0;
  const r = rng(seed), N = 21, cell = 300 / N;
  const fin = (i: number, j: number) => [[0, 0], [0, N - 7], [N - 7, 0]].some(([a, b]) => i >= a && i < a + 7 && j >= b && j < b + 7);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 420, height: 620, transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${(h / 620) * (0.85 + 0.15 * k)})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 420, height: 560, borderRadius: 28, background: "linear-gradient(170deg, rgba(255,255,255,.96), #E8ECF2)", boxShadow: "0 30px 70px rgba(0,0,0,.55)" }} />
      <div style={{ position: "absolute", left: 110, top: 560, width: 200, height: 60, background: "linear-gradient(180deg, #C9CFD8, #8F97A4)", borderRadius: "0 0 18px 18px" }} />
      <svg width={300} height={300} style={{ position: "absolute", left: 60, top: 60 }}>
        {Array.from({ length: N * N }, (_, n) => { const i = Math.floor(n / N), j = n % N; const v = r();
          if (fin(i, j)) { const a = [[0, 0], [0, N - 7], [N - 7, 0]].find(([p, q]) => i >= p && i < p + 7 && j >= q && j < q + 7)!; const u = i - a[0], w = j - a[1];
            const on = u === 0 || u === 6 || w === 0 || w === 6 || (u >= 2 && u <= 4 && w >= 2 && w <= 4); return on ? <rect key={n} x={j * cell} y={i * cell} width={cell + 0.5} height={cell + 0.5} fill={CL.ink} /> : null; }
          return v > 0.52 ? <rect key={n} x={j * cell} y={i * cell} width={cell + 0.5} height={cell + 0.5} fill={CL.ink} /> : null; })}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: CL.ink }}>{label}</div>
      <div style={{ position: "absolute", left: 140, top: 470, width: 140, height: 14, borderRadius: 7, background: CL.cardDim }} />
      {o > 0 && <div style={{ position: "absolute", left: 210, top: 210, transform: `translate(-50%,-50%) scale(${o})`, width: 200, height: 200, borderRadius: 100, background: CL.ok,
        display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${CL.okDim}` }}><Icon name="check" size={130} color="#fff" width={12} /></div>}
    </div>
  );
};
