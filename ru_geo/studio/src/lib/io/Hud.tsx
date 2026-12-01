// io SIGNATURE 1: THE DAY CLOCK + THE WALLET — one HUD for the whole film, top-right corner, continuous across cuts.
//   DayClock  — digital «HH:MM» (digits appear whole, no flap) over a thin 24-hour ring that fills 00:00 → 24:00; spins fast in the music
//               pauses (00:00 → 07:00, 11:00 → 14:00) and jumps on every chapter card. Minutes come from dayMinutes(filmFrame) (clock.ts).
//   Wallet    — gold chip «500 ₽» (the viewer's stake). Reacts to film-frame events in clock.ts WALLET: shake (taxi), glow (ATM), shrink
//               (batteries), glow (finale). Never shows a price.
//   IoHud     — mount ONCE per chapter, over <ChapterEdit> (see chapters/io_c0/index.tsx): <IoHud filmFrom={FILM_FROM} hide={[[a,b],…]} />.
//               `hide` = LOCAL frame ranges where the HUD fades out (chapter card, title, full-screen UI that needs the corner).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { IO, clamp, ease } from "./theme";
import { Icon } from "./Icons";
import { dayMinutes, hudOn, walletFx } from "./clock";

const hhmm = (m: number) => { const t = Math.max(0, Math.min(1440, Math.floor(m))); return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };

export const DayClock: React.FC<{ minutes: number; x: number; y: number; size?: number; spin?: number }> = ({ minutes, x, y, size = 1, spin = 0 }) => {
  const r = 46, L = 2 * Math.PI * r, p = Math.max(0, Math.min(1, minutes / 1440));
  const night = minutes < 360 || minutes >= 1260;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-100%,0) scale(${size})`, transformOrigin: "100% 0", display: "flex", alignItems: "center", gap: 22,
      background: IO.plate, border: `2px solid ${IO.plateEdge}`, borderRadius: 30, padding: "16px 30px 16px 20px", boxShadow: `0 18px 40px rgba(0,0,0,.5), 0 0 ${24 * spin}px ${IO.net}66` }}>
      <svg width={104} height={104} viewBox="-52 -52 104 104">
        <circle r={r} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth={8} />
        <circle r={r} fill="none" stroke={IO.net} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${L * p} ${L}`} transform="rotate(-90)" />
        <g transform={`rotate(${p * 360})`}><circle cx={0} cy={-r} r={7} fill="#fff" /></g>
        <g transform="translate(-20,-20) scale(0.4)"><Icon name={night ? "moon" : "sun"} size={100} color={night ? "#9FB0FF" : IO.cash} width={7} /></g>
      </svg>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 84, lineHeight: 1, color: "#fff", letterSpacing: 1, fontVariantNumeric: "tabular-nums",
        textShadow: "0 4px 18px rgba(0,0,0,.6)" }}>{hhmm(minutes)}</div>
    </div>
  );
};

export const Wallet: React.FC<{ x: number; y: number; shake?: number; glow?: number; shrink?: number; pop?: number }> = ({ x, y, shake = 0, glow = 0, shrink = 0, pop = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(calc(-100% + ${Math.sin(shake * 40) * 14 * shake}px),0) scale(${(0.7 + 0.3 * pop) * (1 - 0.1 * shrink) * (1 + 0.08 * glow)})`,
    transformOrigin: "100% 0", opacity: Math.min(1, pop * 1.5), display: "flex", alignItems: "center", gap: 16, background: IO.plate,
    border: `2px solid ${glow > 0.05 ? IO.cash : IO.plateEdge}`, borderRadius: 24, padding: "12px 26px 12px 18px",
    boxShadow: `0 14px 34px rgba(0,0,0,.5), 0 0 ${46 * glow}px ${IO.cash}` }}>
    <Icon name="wallet" size={62} color={IO.cash} width={7} />
    <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 62, lineHeight: 1, color: IO.cash, WebkitTextStroke: `2px ${C.limeOutline}`, paintOrder: "stroke fill",
      whiteSpace: "nowrap" }}>500 ₽</div>
    {shrink > 0.02 && <div style={{ display: "flex", alignItems: "center", gap: 6, opacity: shrink, fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: "#fff" }}>
      −<Icon name="battery" size={56} color="#fff" width={7} /></div>}
  </div>
);

/** The film-wide HUD (clock + wallet). Mount once per chapter over the edit. */
export const IoHud: React.FC<{ filmFrom: number; hide?: [number, number][] }> = ({ filmFrom, hide = [] }) => {
  const f = useCurrentFrame(); const F = filmFrom + f;
  let vis = hudOn(F);
  hide.forEach(([a, b]) => { vis = Math.min(vis, 1 - interpolate(f, [a - 4, a, b, b + 6], [0, 1, 1, 0], clamp)); });
  if (vis <= 0.01) return null;
  const m = dayMinutes(F), spin = Math.min(1, Math.abs(dayMinutes(F + 1) - m) / 6);
  const w = walletFx(F);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: vis, pointerEvents: "none" }}>
      <DayClock minutes={m} x={1840} y={80} size={0.82} spin={spin} />
      {w.pop > 0 && <Wallet x={1840} y={220} {...w} />}
    </div>
  );
};
export { hhmm };
