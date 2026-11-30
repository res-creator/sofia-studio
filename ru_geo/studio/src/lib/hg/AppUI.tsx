// Our own app/phone UI (no real app, no logos): phone frame, order card with a live status row, chat bubbles, SMS-code modal.
// Russian text (the viewer's language), clean system-UI look: white cards, 1 accent green, Golos for body, Montserrat for numbers.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { HG, clamp } from "./theme";

/** Phone body (dark bezel, glass glare) containing any screen content. */
export const PhoneFrame: React.FC<{ x: number; y: number; w?: number; rot?: number; tilt?: [number, number]; children: React.ReactNode; glare?: number }> = ({
  x, y, w = 560, rot = 0, tilt = [0, 0], children, glare = 0.5,
}) => {
  const h = w * 2.05;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `perspective(2200px) rotateX(${tilt[0]}deg) rotateY(${tilt[1]}deg) rotate(${rot}deg)`,
      filter: "drop-shadow(0 40px 60px rgba(0,0,0,.5))" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.13, background: "linear-gradient(135deg,#3a3f47,#0c0e11 40%,#20242a)", boxShadow: "inset 0 0 0 2px rgba(255,255,255,.18)" }} />
      <div style={{ position: "absolute", inset: w * 0.035, borderRadius: w * 0.1, overflow: "hidden", background: "#F2F4F7" }}>
        {children}
        <div style={{ position: "absolute", left: "50%", top: w * 0.025, width: w * 0.28, height: w * 0.06, borderRadius: w * 0.03, background: "#0b0d10", transform: "translateX(-50%)" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(120deg, rgba(255,255,255,${0.22 * glare}) 0%, rgba(255,255,255,0) 38%)`, pointerEvents: "none" }} />
      </div>
    </div>
  );
};

/** A status chip that spins («ищем…») and then flips to a green check («найден»). */
const Status: React.FC<{ f: number; at: number; wait: string; done: string; size: number }> = ({ f, at, wait, done, size }) => {
  const d = f >= at; const pop = interpolate(f, [at, at + 6], [0.6, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.35, fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: d ? HG.uiAccent : HG.uiDim }}>
      {d ? (
        <svg width={size * 1.1} height={size * 1.1} viewBox="0 0 24 24" style={{ transform: `scale(${pop})` }}><circle cx="12" cy="12" r="11" fill={HG.uiAccent} /><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" /></svg>
      ) : (
        <svg width={size * 1.1} height={size * 1.1} viewBox="0 0 24 24" style={{ transform: `rotate(${f * 18}deg)` }}><circle cx="12" cy="12" r="9" stroke={HG.uiLine} strokeWidth="3" fill="none" /><path d="M12 3a9 9 0 0 1 9 9" stroke={HG.uiBlue} strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
      )}
      {d ? done : wait}
    </div>
  );
};

/** Order screen: header, service rows, live status row. Rows can appear one by one (`rowAt`). */
export const OrderScreen: React.FC<{ w: number; title: string; rows: [string, string][]; status?: { at: number; wait: string; done: string }; rowAt?: number[]; footer?: React.ReactNode }> = ({
  w, title, rows, status, rowAt = [], footer,
}) => {
  const f = useCurrentFrame();
  const s = w / 520;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F2F4F7" }}>
      <div style={{ height: 150 * s, background: "linear-gradient(180deg,#1E2A38,#2C3B4E)", padding: `${70 * s}px ${34 * s}px 0`, boxSizing: "border-box" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 36 * s, color: "#fff" }}>{title}</div>
      </div>
      <div style={{ margin: `${24 * s}px ${22 * s}px`, background: "#fff", borderRadius: 22 * s, padding: `${10 * s}px ${26 * s}px`, boxShadow: "0 6px 18px rgba(20,30,50,.08)" }}>
        {rows.map(([k, v], i) => {
          const a = interpolate(f, [rowAt[i] ?? -10, (rowAt[i] ?? -10) + 6], [0, 1], { ...clamp, easing: ease.out });
          return (
            <div key={i} style={{ padding: `${20 * s}px 0`, borderBottom: i < rows.length - 1 ? `2px solid ${HG.uiLine}` : undefined, opacity: a, transform: `translateY(${(1 - a) * 14}px)` }}>
              <div style={{ fontFamily: FONT.small, fontSize: 26 * s, color: HG.uiDim, fontWeight: 600 }}>{k}</div>
              <div style={{ fontFamily: FONT.head, fontSize: 38 * s, color: HG.uiInk, fontWeight: 800, marginTop: 4 * s }}>{v}</div>
            </div>
          );
        })}
      </div>
      {status && <div style={{ margin: `0 ${22 * s}px`, background: "#fff", borderRadius: 22 * s, padding: `${26 * s}px`, boxShadow: "0 6px 18px rgba(20,30,50,.08)" }}>
        <Status f={f} at={status.at} wait={status.wait} done={status.done} size={36 * s} />
      </div>}
      {footer}
    </div>
  );
};

/** Messenger bubble (outgoing = right, green-ish), types in, double tick. */
export const ChatBubble: React.FC<{ x: number; y: number; w?: number; text: string; at: number; time?: string; out?: boolean; size?: number }> = ({
  x, y, w = 760, text, at, time = "07:42", out = true, size = 46,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  const typed = Math.round(interpolate(f, [at + 4, at + 4 + text.length * 0.7], [0, text.length], clamp));
  const tick = interpolate(f, [at + 6 + text.length * 0.7, at + 12 + text.length * 0.7], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: out ? "100% 100%" : "0 100%", opacity: Math.min(1, p * 2),
      filter: "drop-shadow(0 18px 30px rgba(0,0,0,.4))" }}>
      <div style={{ background: out ? "#DCF8C6" : "#fff", borderRadius: 28, borderBottomRightRadius: out ? 6 : 28, borderBottomLeftRadius: out ? 28 : 6, padding: "26px 34px 18px",
        fontFamily: FONT.small, fontWeight: 600, fontSize: size, lineHeight: 1.18, color: HG.uiInk }}>
        <span>{text.slice(0, typed)}</span><span style={{ opacity: 0 }}>{text.slice(typed)}</span>
        <div style={{ textAlign: "right", fontSize: size * 0.62, color: "#5E8A5A", marginTop: 6, fontWeight: 600 }}>
          {time} <span style={{ color: tick > 0.5 ? "#34B7F1" : "#9AA5A0", opacity: Math.max(0.3, tick) }}>✓✓</span>
        </div>
      </div>
    </div>
  );
};
