// fb Builder B kit — small 2D pieces for chapters 4–6 (all our own drawings: no app UI, no logos, no real icons of any network).
//   QHead      — «ВОПРОС 1 · ОБЩИЕ ДРУЗЬЯ» header for the self-check questions (lime outlined number + white title)
//   TickBox    — a big paper box that gets the red tick (same tick as SelfCheckCard) + optional caption
//   PauseIcon  — a soft pulsing «pause» disc (ours)
//   Heart / Sticker / Bubble — our flat icons for «лайки / стикеры / надо как-нибудь встретиться»
//   Calendar   — a month grid card WITHOUT month/year (no implied dates), one day circled
//   Bands      — the score bands 0–1 · 2 · 3–4 of the self-check (rows slide in one by one; `active` row lit)
//   Stamp      — a rotated rubber-stamp label («НАША АДАПТАЦИЯ», «НЕ ПРОВЕРЯЛИ»)
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { FB, clamp, ease } from "../theme";

const sh = "0 4px 18px rgba(0,0,0,.85)";

export const QHead: React.FC<{ n: string; title: string; at: number; x?: number; y?: number }> = ({ n, title, at, x = 110, y = 96 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 28, opacity: k, transform: `translateX(${(1 - k) * -30}px)` }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", letterSpacing: 3, textShadow: sh }}>ВОПРОС</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 120, lineHeight: 1, color: C.lime, WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill" }}>{n}</div>
      <div style={{ width: 8, height: 80, borderRadius: 4, background: "rgba(255,255,255,.5)" }} />
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 68, color: "#fff", letterSpacing: 1, textShadow: sh, whiteSpace: "nowrap",
        clipPath: `inset(-30% ${(1 - interpolate(f, [at + 4, at + 16], [0, 1], { ...clamp, easing: ease.out })) * 100}% -30% -2%)` }}>{title}</div>
    </div>
  );
};

export const TickBox: React.FC<{ x: number; y: number; at: number; tick?: number; size?: number; label?: string; labelAt?: number; dark?: boolean }> = ({ x, y, at, tick, size = 150, label, labelAt, dark }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const t = tick !== undefined ? interpolate(f, [tick, tick + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const pulse = tick !== undefined ? interpolate(f, [tick + 4, tick + 10, tick + 26], [0, 1, 0], clamp) : 0;
  const lk = interpolate(f, [labelAt ?? at + 6, (labelAt ?? at + 6) + 10], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${(0.7 + 0.3 * k) * (1 + 0.08 * pulse)})`, opacity: k, display: "flex", alignItems: "center", gap: 34 }}>
      <svg width={size} height={size} style={{ flex: "none", filter: "drop-shadow(0 16px 30px rgba(0,0,0,.5))" }}>
        <rect x={5} y={5} width={size - 10} height={size - 10} rx={size * 0.14} fill={dark ? "rgba(255,255,255,.12)" : FB.paper} stroke={dark ? "#fff" : FB.ink} strokeWidth={7} />
        {t > 0 && <path d={`M ${size * 0.2} ${size * 0.52} L ${size * 0.42} ${size * 0.74} L ${size * 0.84} ${size * 0.22}`} fill="none" stroke={FB.tick} strokeWidth={size * 0.13}
          strokeLinecap="round" strokeLinejoin="round" strokeDasharray={size * 1.2} strokeDashoffset={size * 1.2 * (1 - t)} />}
      </svg>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", whiteSpace: "nowrap", textShadow: sh, opacity: lk,
        clipPath: `inset(-30% ${(1 - lk) * 100}% -30% -2%)` }}>{label}</div>}
    </div>
  );
};

export const PauseIcon: React.FC<{ x: number; y: number; at: number; size?: number }> = ({ x, y, at, size = 220 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const p = 0.5 + 0.5 * Math.sin((f - at) / 7);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k * (1 + 0.05 * p)})` }}>
      <svg width={size} height={size} style={{ overflow: "visible" }}>
        <circle cx={size / 2} cy={size / 2} r={size * 0.5 + 18 * p} fill="none" stroke="#fff" strokeOpacity={0.25 * (1 - p)} strokeWidth={4} />
        <circle cx={size / 2} cy={size / 2} r={size / 2} fill="rgba(6,12,22,.72)" stroke="#fff" strokeWidth={6} />
        <rect x={size * 0.33} y={size * 0.28} width={size * 0.11} height={size * 0.44} rx={8} fill="#fff" />
        <rect x={size * 0.56} y={size * 0.28} width={size * 0.11} height={size * 0.44} rx={8} fill="#fff" />
      </svg>
    </div>
  );
};

const Pop: React.FC<{ x: number; y: number; at: number; children: React.ReactNode }> = ({ x, y, at, children }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, opacity: Math.min(1, k * 2) }}>{children}</div>;
};
export const Heart: React.FC<{ x: number; y: number; at: number; size?: number }> = ({ x, y, at, size = 200 }) => (
  <Pop x={x} y={y} at={at}><svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: "drop-shadow(0 14px 26px rgba(0,0,0,.5))" }}>
    <path d="M50 86 C 20 64, 6 46, 14 28 C 22 12, 42 14, 50 30 C 58 14, 78 12, 86 28 C 94 46, 80 64, 50 86 Z" fill="#FF6F8E" stroke="#fff" strokeWidth={4} /></svg></Pop>
);
export const Sticker: React.FC<{ x: number; y: number; at: number; size?: number }> = ({ x, y, at, size = 200 }) => (
  <Pop x={x} y={y} at={at}><svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: "drop-shadow(0 14px 26px rgba(0,0,0,.5))" }}>
    <path d="M14 10 H 86 Q 92 10 92 16 V 66 L 66 92 H 16 Q 10 92 10 86 V 16 Q 10 10 14 10 Z" fill="#FFD25A" stroke="#fff" strokeWidth={4} />
    <path d="M66 92 V 72 Q 66 66 72 66 H 92" fill="#E9B43A" stroke="#fff" strokeWidth={4} />
    <circle cx={36} cy={40} r={6} fill="#3A2A10" /><circle cx={64} cy={40} r={6} fill="#3A2A10" />
    <path d="M30 58 Q 50 76 70 58" fill="none" stroke="#3A2A10" strokeWidth={6} strokeLinecap="round" /></svg></Pop>
);
/** Our own message bubble (no messenger UI): rounded dark-blue bubble with a tail + text. */
export const Bubble: React.FC<{ x: number; y: number; at: number; text: string; size?: number; w?: number; tail?: "left" | "right"; color?: string }> = ({ x, y, at, text, size = 52, w = 760, tail = "left", color = "#2F6BD8" }) => (
  <Pop x={x} y={y} at={at}>
    <div style={{ position: "relative", width: w, padding: "30px 40px", borderRadius: 40, background: color, boxShadow: "0 20px 50px rgba(0,0,0,.5)", fontFamily: FONT.head, fontWeight: 800,
      fontSize: size, lineHeight: 1.12, color: "#fff", textAlign: "left" }}>
      {text}
      <div style={{ position: "absolute", bottom: -18, [tail]: 38, width: 46, height: 46, background: color, transform: "rotate(45deg)", borderRadius: 6 }} />
    </div>
  </Pop>
);

export const Calendar: React.FC<{ x: number; y: number; at: number; circle: number; circleAt: number; w?: number; start?: number; days?: number }> = ({ x, y, at, circle, circleAt, w = 640, start = 2, days = 30 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const c = interpolate(f, [circleAt, circleAt + 14], [0, 1], { ...clamp, easing: ease.out });
  const cell = (w - 60) / 7; const head = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: 30, borderRadius: 22, opacity: k, transform: `translateY(${(1 - k) * 50}px) rotate(${2 * k}deg)`,
      background: `linear-gradient(170deg, ${FB.paper}, ${FB.paperShade})`, boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>
      <div style={{ display: "flex" }}>{head.map((h, i) => <div key={h} style={{ width: cell, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 38, color: i > 4 ? FB.tick : FB.inkDim }}>{h}</div>)}</div>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", marginTop: 10 }}>
        {Array.from({ length: start + days }, (_, i) => {
          const d = i - start + 1; const on = d === circle;
          return <div key={i} style={{ width: cell, height: cell * 0.78, display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
            fontFamily: FONT.head, fontWeight: on ? 900 : 700, fontSize: 40, color: d < 1 ? "transparent" : on ? FB.ink : "rgba(28,26,23,.55)" }}>
            {d >= 1 ? d : ""}
            {on && <svg width={cell * 1.25} height={cell * 1.05} style={{ position: "absolute", overflow: "visible" }}>
              <ellipse cx={cell * 0.625} cy={cell * 0.52} rx={cell * 0.56} ry={cell * 0.44} fill="none" stroke={FB.tick} strokeWidth={7} strokeLinecap="round"
                strokeDasharray={420} strokeDashoffset={420 * (1 - c)} transform={`rotate(-8 ${cell * 0.625} ${cell * 0.52})`} /></svg>}
          </div>;
        })}
      </div>
    </div>
  );
};

export const Bands: React.FC<{ x: number; y: number; rows: { score: string; text: string; at: number; color: string }[]; active?: number; activeAt?: number; w?: number }> = ({ x, y, rows, active, activeAt = 0, w = 1100 }) => {
  const f = useCurrentFrame();
  const ak = interpolate(f, [activeAt, activeAt + 10], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      {rows.map((r, i) => {
        const k = interpolate(f, [r.at, r.at + 10], [0, 1], { ...clamp, easing: ease.out });
        const dim = active !== undefined && active !== i ? 1 - 0.55 * ak : 1;
        const lit = active === i ? ak : 0;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 36, marginBottom: 26, opacity: k * dim, transform: `translateX(${(1 - k) * -60}px) scale(${1 + 0.03 * lit})`, transformOrigin: "0 50%",
            background: FB.plate, border: `2px solid ${lit ? r.color : FB.plateEdge}`, borderRadius: 26, padding: "18px 34px", boxShadow: lit ? `0 0 40px ${r.color}55` : "0 14px 40px rgba(0,0,0,.45)" }}>
            <div style={{ width: 210, flex: "none", fontFamily: FONT.head, fontWeight: 900, fontSize: 96, lineHeight: 1, color: C.lime, WebkitTextStroke: `5px ${C.limeOutline}`, paintOrder: "stroke fill" }}>{r.score}</div>
            <div style={{ width: 14, height: 70, borderRadius: 7, background: r.color, flex: "none" }} />
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: "#fff" }}>{r.text}</div>
          </div>
        );
      })}
    </div>
  );
};

export const Stamp: React.FC<{ text: string; x: number; y: number; at: number; color?: string; size?: number; rot?: number; anchor?: "left" | "center" }> = ({ text, x, y, at, color = FB.broken, size = 56, rot = -4, anchor = "left" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 7], [0, 1], { ...clamp, easing: ease.out });
  const s = 1.4 - 0.4 * k;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${anchor === "center" ? "-50%" : "0"}) rotate(${rot}deg) scale(${s})`, transformOrigin: "0 50%", opacity: k,
    border: `6px solid ${color}`, borderRadius: 14, padding: "8px 26px", fontFamily: FONT.head, fontWeight: 900, fontSize: size, letterSpacing: 3, color, whiteSpace: "nowrap",
    background: "rgba(6,12,22,.55)", textShadow: "0 2px 10px rgba(0,0,0,.6)" }}>{text}</div>;
};
