// bt type kit. Re-exports the ws pieces (read-only import: BigNumber, ClockPlate, Tag, Leader, rollInt, thin — digits ROLL in clean
// columns, no split-flap, every held frame is a valid number) and adds:
//   RubleRoll — a ruble/kopeck sum that rolls digit-by-digit (fixed width, always exact at rest) with a small caption.
//   Strike    — a crimson marker stroke drawn across a word/plate (for «ничего не покупали», «не греет»).
//   Kicker    — small caps line ≥ 38 px for section labels.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../theme";
import { BT, clamp } from "./theme";
export { BigNumber, ClockPlate, Tag, Leader, rollInt, thin } from "../ws/Type";
import { ClockPlate } from "../ws/Type";

/** Rolling sum on the silver plate, e.g. <RubleRoll from="0 000 ₽" to="2 100 ₽" .../> (same length strings). */
export const RubleRoll: React.FC<{ from: string; to: string; at: number; roll: [number, number]; x: number; y: number; size?: number; caption?: string }> = (p) => (
  <ClockPlate {...p} accent="#1B2430" />
);

export const Strike: React.FC<{ x: number; y: number; w: number; at: number; dur?: number; rot?: number; thick?: number; color?: string }> = ({
  x, y, w, at, dur = 8, rot = -4, thick = 20, color = BT.bad,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out });
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w * k, height: thick, borderRadius: thick / 2, background: color,
    boxShadow: "0 6px 18px rgba(0,0,0,.45)", transform: `rotate(${rot}deg)`, transformOrigin: "0 50%" }} />;
};

export const Kicker: React.FC<{ text: string; x: number; y: number; at: number; size?: number; color?: string; anchor?: "left" | "center" | "right" }> = ({
  text, x, y, at, size = 44, color = "#fff", anchor = "left",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${tx})`, fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, size),
    letterSpacing: 4, color, textShadow: "0 3px 14px rgba(0,0,0,.85)", whiteSpace: "nowrap", clipPath: `inset(-30% ${(1 - k) * 100}% -30% -2%)` }}>{text}</div>;
};
export { C };
