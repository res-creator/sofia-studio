// nh SIGNATURE 4: plain line icons (our own SVG, no emoji, no brands) + chips.
//   Icon      — key | flat | cat | grave | yen | ruble | doc | court | bank (казна) | phone | tree | heart. Drawn as strokes (draw-on via `draw` 0..1).
//   IconChip  — icon in a dark rounded plate + label under it; pops in at `at`; `gone` (frame) dims it and draws a crimson ✕; `fly` moves it to [x,y].
//   Inventory — the film's motif: «ключи · деньги · кот · могила» in a row (one chip per narrated word).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { NH, clamp, ease } from "./theme";

export type IconName = "key" | "flat" | "cat" | "grave" | "yen" | "ruble" | "doc" | "court" | "bank" | "phone" | "tree" | "heart";
const P: Record<IconName, string[]> = {
  key: ["M 30 50 a 16 16 0 1 0 0.1 0", "M 46 50 L 86 50", "M 74 50 L 74 62", "M 84 50 L 84 60"],
  flat: ["M 18 86 L 18 44 L 50 18 L 82 44 L 82 86 Z", "M 42 86 L 42 62 L 58 62 L 58 86", "M 28 50 L 38 50 L 38 58 L 28 58 Z", "M 62 50 L 72 50 L 72 58 L 62 58 Z"],
  cat: ["M 26 84 C 22 60, 28 46, 36 40 L 32 18 L 46 32 C 50 31, 54 31, 58 32 L 72 18 L 68 40 C 76 46, 80 60, 76 84 Z", "M 42 52 L 44 54", "M 60 52 L 62 54",
        "M 76 80 C 90 78, 92 64, 84 58"],
  grave: ["M 30 86 L 30 34 C 30 22, 70 22, 70 34 L 70 86", "M 20 86 L 80 86", "M 42 46 L 58 46", "M 42 58 L 58 58"],
  yen: ["M 28 18 L 50 52 L 72 18", "M 50 52 L 50 86", "M 34 58 L 66 58", "M 34 70 L 66 70"],
  ruble: ["M 38 86 L 38 18 L 58 18 C 76 18, 76 52, 58 52 L 30 52", "M 30 68 L 62 68"],
  doc: ["M 26 14 L 62 14 L 76 28 L 76 88 L 26 88 Z", "M 62 14 L 62 28 L 76 28", "M 36 44 L 66 44", "M 36 56 L 66 56", "M 36 68 L 56 68"],
  court: ["M 16 36 L 50 16 L 84 36 Z", "M 24 40 L 24 76", "M 42 40 L 42 76", "M 58 40 L 58 76", "M 76 40 L 76 76", "M 14 84 L 86 84"],
  bank: ["M 14 34 L 50 14 L 86 34 L 14 34", "M 22 40 L 22 74", "M 38 40 L 38 74", "M 62 40 L 62 74", "M 78 40 L 78 74", "M 12 82 L 88 82", "M 46 52 L 54 52 L 54 62 L 46 62 Z"],
  phone: ["M 32 12 L 68 12 L 68 88 L 32 88 Z", "M 44 78 L 56 78", "M 44 20 L 56 20"],
  tree: ["M 50 88 L 50 52", "M 50 62 L 30 44", "M 50 58 L 72 40", "M 50 30 a 22 18 0 1 0 0.1 0"],
  heart: ["M 50 84 C 18 62, 14 40, 28 28 C 38 20, 48 26, 50 34 C 52 26, 62 20, 72 28 C 86 40, 82 62, 50 84 Z"],
};
export const Icon: React.FC<{ name: IconName; size?: number; color?: string; draw?: number; width?: number }> = ({ name, size = 120, color = "#fff", draw = 1, width = 6 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", display: "block" }}>
    {P[name].map((d, i) => <path key={i} d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, draw * P[name].length - i))} />)}
  </svg>
);

export const IconChip: React.FC<{ name: IconName; label?: string; x: number; y: number; at: number; size?: number; color?: string; gone?: number;
  fly?: { at: number; to: [number, number]; scale?: number }; anchor?: "center" | "left" }> = ({ name, label, x, y, at, size = 150, color = NH.kin, gone, fly, anchor = "center" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const d = interpolate(f, [at + 2, at + 16], [0, 1], { ...clamp, easing: ease.out });
  const g = gone !== undefined ? interpolate(f, [gone, gone + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const fl = fly ? interpolate(f, [fly.at, fly.at + 18], [0, 1], { ...clamp, easing: ease.inOut }) : 0;
  const px = fly ? x + (fly.to[0] - x) * fl : x, py = fly ? y + (fly.to[1] - y) * fl : y;
  const sc = (0.6 + 0.4 * k) * (fly ? 1 + ((fly.scale ?? 0.5) - 1) * fl : 1);
  const box = size * 1.35;
  return (
    <div style={{ position: "absolute", left: px, top: py, transform: `translate(${anchor === "center" ? "-50%" : "0"},-50%) scale(${sc})`, opacity: Math.min(1, k * 1.5) * (1 - 0.55 * g),
      display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ position: "relative", width: box, height: box, borderRadius: box * 0.24, background: NH.plate, border: `2px solid ${NH.plateEdge}`,
        boxShadow: `0 18px 40px rgba(0,0,0,.5), 0 0 ${30 * (1 - g)}px ${color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={name} size={size * 0.8} color={g > 0.5 ? NH.ghost : color} draw={d} />
        {g > 0 && <svg width={box} height={box} style={{ position: "absolute", inset: 0 }}>
          <path d={`M ${box * 0.2} ${box * 0.2} L ${box * 0.8} ${box * 0.8} M ${box * 0.8} ${box * 0.2} L ${box * 0.2} ${box * 0.8}`} stroke={NH.cut} strokeWidth={12} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} fill="none" /></svg>}
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, size * 0.3), color: "#fff", letterSpacing: 2, whiteSpace: "nowrap",
        textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: d }}>{label}</div>}
    </div>
  );
};

export const Inventory: React.FC<{ y: number; at: number[]; size?: number; labels?: string[]; names?: IconName[]; cx?: number; gap?: number; gone?: (number | undefined)[];
  fly?: { at: number; to: [number, number] } }> = ({ y, at, size = 140, labels = ["КЛЮЧИ", "ДЕНЬГИ", "КОТ", "МОГИЛА"], names = ["key", "yen", "cat", "grave"], cx = 960, gap = 330, gone = [], fly }) => (
  <>{names.map((n, i) => {
    const x = cx + (i - (names.length - 1) / 2) * gap;
    return <IconChip key={n} name={n} label={labels[i]} x={x} y={y} at={at[i] ?? at[0]} size={size} gone={gone[i]}
      fly={fly ? { at: fly.at + i * 4, to: fly.to, scale: 0.35 } : undefined} />;
  })}</>
);
