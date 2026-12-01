// pn: plain line icons (our own SVG, no emoji, no brands) + chips. Same mechanics as lib/nd/Icons (copied, own icon set).
//   Icon     — plane | moon | bed | metro | ship | desk | work | hospital | station | baby | cake | globe | clock | sun | person | check | cross | phone | pin
//   IconChip — icon in a dark rounded plate + label; pops in at `at`; `gone` dims it with a rose ✕; `fly` moves it to [x,y].
//   IconRow  — n chips in a row (one per narrated word).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { PN, clamp, ease } from "./theme";

export type PnIcon = "plane" | "moon" | "bed" | "metro" | "ship" | "desk" | "work" | "hospital" | "station" | "baby" | "cake" | "globe" | "clock"
  | "sun" | "person" | "check" | "cross" | "phone" | "pin";
const P: Record<PnIcon, string[]> = {
  plane: ["M 50 10 C 56 10, 56 22, 56 30 L 56 42 L 88 60 L 88 68 L 56 58 L 56 76 L 66 84 L 66 90 L 50 86 L 34 90 L 34 84 L 44 76 L 44 58 L 12 68 L 12 60 L 44 42 L 44 30 C 44 22, 44 10, 50 10 Z"],
  moon: ["M 62 14 C 34 16, 22 46, 34 68 C 46 88, 74 90, 88 72 C 62 76, 44 56, 50 36 C 52 26, 56 18, 62 14 Z"],
  bed: ["M 10 78 L 10 30", "M 10 62 L 90 62 L 90 78", "M 10 52 L 36 52 L 36 62", "M 22 44 a 8 8 0 1 0 0.1 0", "M 40 52 L 82 52 C 88 52, 90 56, 90 62"],
  metro: ["M 24 16 L 76 16 C 84 16, 86 22, 86 30 L 86 70 C 86 76, 80 80, 74 80 L 26 80 C 20 80, 14 76, 14 70 L 14 30 C 14 22, 16 16, 24 16 Z", "M 14 50 L 86 50", "M 30 64 a 4 4 0 1 0 0.1 0", "M 70 64 a 4 4 0 1 0 0.1 0", "M 30 80 L 20 92", "M 70 80 L 80 92", "M 50 16 L 50 50"],
  ship: ["M 8 66 L 92 66 L 80 84 L 18 84 Z", "M 20 66 L 20 50 L 80 50 L 80 66", "M 32 50 L 32 38 L 68 38 L 68 50", "M 42 38 L 42 26 L 54 26 L 54 38"],
  desk: ["M 12 46 L 88 46", "M 20 46 L 20 86", "M 80 46 L 80 86", "M 30 46 L 34 30 L 66 30 L 70 46", "M 40 22 L 60 22"],
  work: ["M 12 34 L 88 34 L 88 82 L 12 82 Z", "M 36 34 L 36 22 L 64 22 L 64 34", "M 12 54 L 88 54", "M 46 50 L 54 50 L 54 60 L 46 60 Z"],
  hospital: ["M 14 86 L 14 22 L 86 22 L 86 86", "M 6 86 L 94 86", "M 50 32 L 50 62", "M 35 47 L 65 47", "M 40 86 L 40 72 L 60 72 L 60 86"],
  station: ["M 40 42 L 60 42 L 60 58 L 40 58 Z", "M 6 34 L 34 34 L 34 66 L 6 66 Z", "M 66 34 L 94 34 L 94 66 L 66 66 Z", "M 34 50 L 40 50", "M 60 50 L 66 50", "M 50 42 L 50 26", "M 44 26 L 56 26", "M 15 34 L 15 66", "M 25 34 L 25 66", "M 75 34 L 75 66", "M 85 34 L 85 66"],
  baby: ["M 50 22 a 14 14 0 1 0 0.1 0", "M 30 86 C 28 60, 38 50, 50 50 C 62 50, 72 60, 70 86 Z", "M 44 36 L 44 37", "M 56 36 L 56 37"],
  cake: ["M 16 52 L 84 52 L 84 86 L 16 86 Z", "M 16 66 C 26 74, 34 58, 44 66 C 54 74, 62 58, 72 66 C 78 70, 82 68, 84 64", "M 34 52 L 34 34", "M 50 52 L 50 34", "M 66 52 L 66 34", "M 34 24 L 34 27", "M 50 24 L 50 27", "M 66 24 L 66 27"],
  globe: ["M 50 10 a 40 40 0 1 0 0.1 0", "M 10 50 L 90 50", "M 50 10 C 30 30, 30 70, 50 90", "M 50 10 C 70 30, 70 70, 50 90", "M 16 30 L 84 30", "M 16 70 L 84 70"],
  clock: ["M 50 12 a 38 38 0 1 0 0.1 0", "M 50 28 L 50 50 L 66 60"],
  sun: ["M 50 32 a 18 18 0 1 0 0.1 0", "M 50 6 L 50 18", "M 50 82 L 50 94", "M 6 50 L 18 50", "M 82 50 L 94 50", "M 19 19 L 27 27", "M 73 73 L 81 81", "M 19 81 L 27 73", "M 73 27 L 81 19"],
  person: ["M 50 30 a 12 12 0 1 0 0.1 0", "M 26 88 C 26 60, 74 60, 74 88"],
  check: ["M 20 52 L 42 74 L 82 28"],
  cross: ["M 24 24 L 76 76", "M 76 24 L 24 76"],
  phone: ["M 30 8 L 70 8 C 74 8, 76 10, 76 14 L 76 86 C 76 90, 74 92, 70 92 L 30 92 C 26 92, 24 90, 24 86 L 24 14 C 24 10, 26 8, 30 8 Z", "M 44 82 L 56 82"],
  pin: ["M 50 90 C 50 90, 20 58, 20 40 C 20 22, 34 10, 50 10 C 66 10, 80 22, 80 40 C 80 58, 50 90, 50 90 Z", "M 50 30 a 10 10 0 1 0 0.1 0"],
};
export const Icon: React.FC<{ name: PnIcon; size?: number; color?: string; draw?: number; width?: number }> = ({ name, size = 120, color = "#fff", draw = 1, width = 6 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", display: "block" }}>
    {P[name].map((d, i) => <path key={i} d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, draw * P[name].length - i))} />)}
  </svg>
);

export const IconChip: React.FC<{ name: PnIcon; label?: string; x: number; y: number; at: number; size?: number; color?: string; gone?: number;
  fly?: { at: number; to: [number, number]; scale?: number }; anchor?: "center" | "left" }> = ({ name, label, x, y, at, size = 150, color = PN.work, gone, fly, anchor = "center" }) => {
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
      <div style={{ position: "relative", width: box, height: box, borderRadius: box * 0.24, background: PN.plate, border: `2px solid ${PN.plateEdge}`,
        boxShadow: `0 18px 40px rgba(0,0,0,.5), 0 0 ${30 * (1 - g)}px ${color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={name} size={size * 0.8} color={g > 0.5 ? PN.ghost : color} draw={d} />
        {g > 0 && <svg width={box} height={box} style={{ position: "absolute", inset: 0 }}>
          <path d={`M ${box * 0.2} ${box * 0.2} L ${box * 0.8} ${box * 0.8} M ${box * 0.8} ${box * 0.2} L ${box * 0.2} ${box * 0.8}`} stroke={PN.care} strokeWidth={12} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} fill="none" /></svg>}
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, size * 0.3), color: "#fff", letterSpacing: 2, whiteSpace: "nowrap",
        textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: d }}>{label}</div>}
    </div>
  );
};

export const IconRow: React.FC<{ y: number; at: number[]; names: PnIcon[]; labels?: string[]; colors?: string[]; size?: number; cx?: number; gap?: number;
  gone?: (number | undefined)[] }> = ({ y, at, names, labels = [], colors = [], size = 130, cx = 960, gap = 330, gone = [] }) => (
  <>{names.map((n, i) => <IconChip key={i} name={n} label={labels[i]} x={cx + (i - (names.length - 1) / 2) * gap} y={y} at={at[i] ?? at[0]} size={size}
    color={colors[i] ?? PN.work} gone={gone[i]} />)}</>
);
