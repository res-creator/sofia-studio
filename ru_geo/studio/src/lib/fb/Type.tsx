// fb type kit. Re-exports the ws pieces (read-only import: BigNumber, ClockPlate, Tag, Leader, rollInt, thin — digits ROLL in clean
// columns, no split-flap, every held frame is a valid number) and adds (own copies, so bt files stay untouched):
//   Kicker  — caps line (≥ 38 px; use 64+ for main words) wiping in left→right.
//   Strike  — a coral marker stroke drawn across a word («не гадание»).
//   Caption — the big readable on-screen sentence (≥ 65 px, max ~2 lines, dark soft shadow, optional lime word via `hl`).
//   Counter — a rolling integer with a caption under it (uses rollInt; always exact at rest).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../theme";
import { FB, clamp } from "./theme";
export { BigNumber, ClockPlate, Tag, Leader, rollInt, thin } from "../ws/Type";
import { rollInt, thin } from "../ws/Type";

export const Kicker: React.FC<{ text: string; x: number; y: number; at: number; size?: number; color?: string; anchor?: "left" | "center" | "right"; out?: number }> = ({
  text, x, y, at, size = 44, color = "#fff", anchor = "left", out,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const o = out !== undefined ? interpolate(f, [out, out + 8], [1, 0], clamp) : 1;
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${tx})`, fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, size),
    letterSpacing: 3, color, opacity: o, textShadow: "0 3px 16px rgba(0,0,0,.9)", whiteSpace: "nowrap", clipPath: `inset(-30% ${(1 - k) * 100}% -30% -2%)` }}>{text}</div>;
};

export const Strike: React.FC<{ x: number; y: number; w: number; at: number; dur?: number; rot?: number; thick?: number; color?: string }> = ({
  x, y, w, at, dur = 8, rot = -3, thick = 18, color = FB.broken,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out });
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w * k, height: thick, borderRadius: thick / 2, background: color,
    boxShadow: "0 6px 18px rgba(0,0,0,.45)", transform: `rotate(${rot}deg)`, transformOrigin: "0 50%" }} />;
};

/** Big on-screen sentence. `hl` = a substring painted lime-free warm accent (FB.you) — never lime (lime = numbers). */
export const Caption: React.FC<{ text: string; x: number; y: number; at: number; size?: number; width?: number; anchor?: "left" | "center" | "right"; hl?: string; hlColor?: string; out?: number }> = ({
  text, x, y, at, size = 72, width = 1400, anchor = "left", hl, hlColor = FB.you, out,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const o = out !== undefined ? interpolate(f, [out, out + 8], [1, 0], clamp) : 1;
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  const parts = hl && text.includes(hl) ? [text.slice(0, text.indexOf(hl)), hl, text.slice(text.indexOf(hl) + hl.length)] : [text];
  return (
    <div style={{ position: "absolute", left: x, top: y, width, transform: `translateX(${tx}) translateY(${(1 - k) * 18}px)`, opacity: k * o,
      textAlign: anchor === "center" ? "center" : anchor, fontFamily: FONT.head, fontWeight: 900, fontSize: Math.max(65, size), lineHeight: 1.06,
      color: "#fff", letterSpacing: 0.5, textShadow: "0 6px 28px rgba(0,0,0,.85), 0 2px 6px rgba(0,0,0,.6)" }}>
      {parts.length === 3 ? <>{parts[0]}<span style={{ color: hlColor }}>{parts[1]}</span>{parts[2]}</> : text}
    </div>
  );
};

/** Rolling integer (lime, outlined like BigNumber) + caption. Clean at rest. */
export const Counter: React.FC<{ to: number; from?: number; a: number; b: number; x: number; y: number; size?: number; prefix?: string; suffix?: string; label?: string; labelSize?: number; anchor?: "left" | "center" | "right" }> = ({
  to, from = 0, a, b, x, y, size = 170, prefix = "", suffix = "", label, labelSize = 42, anchor = "left",
}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [a - 4, a], [0, 1], clamp);
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  const lw = interpolate(f, [a + 4, a + 14], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${tx})`, opacity: o, textAlign: anchor }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1, color: C.lime, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap",
        WebkitTextStroke: `${size * 0.05}px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: "0 10px 30px rgba(0,0,0,.55)" }}>{prefix}{thin(rollInt(f, a, b, to, from))}{suffix}</div>
      {label && <div style={{ marginTop: size * 0.1, fontFamily: FONT.head, fontWeight: 700, fontSize: Math.max(38, labelSize), color: "#fff", whiteSpace: "nowrap",
        textShadow: "0 3px 14px rgba(0,0,0,.85)", clipPath: `inset(-20% ${(1 - lw) * 100}% -20% -2%)` }}>{label}</div>}
    </div>
  );
};
export { C };
