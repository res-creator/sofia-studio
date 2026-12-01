// nd: plain line icons (our own SVG, no emoji, no brands) + chips. Same mechanics as lib/nh/Icons (copied, own icon set).
//   Icon     — diploma | door | doorOpen | resume | dollar | ruble | calc | wrench | hammer | steth | helmet | bolt | law | clock | chart | person | check | cross
//   IconChip — icon in a dark rounded plate + label; pops in at `at`; `gone` dims it with a crimson ✕; `fly` moves it to [x,y].
//   IconRow  — n chips in a row (one per narrated word).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { ND, clamp, ease } from "./theme";

export type NdIcon = "diploma" | "door" | "doorOpen" | "resume" | "dollar" | "ruble" | "calc" | "wrench" | "hammer" | "steth" | "helmet" | "bolt" | "law"
  | "clock" | "chart" | "person" | "check" | "cross";
const P: Record<NdIcon, string[]> = {
  diploma: ["M 14 26 L 78 26 L 78 74 L 14 74 Z", "M 24 40 L 62 40", "M 24 52 L 54 52", "M 70 66 a 9 9 0 1 0 0.1 0", "M 66 74 L 64 90 L 70 85 L 76 90 L 74 74"],
  door: ["M 26 88 L 26 12 L 74 12 L 74 88", "M 16 88 L 84 88", "M 62 52 L 64 52"],
  doorOpen: ["M 26 88 L 26 12 L 74 12 L 74 88", "M 16 88 L 84 88", "M 26 12 L 50 20 L 50 94 L 26 88"],
  resume: ["M 24 12 L 64 12 L 78 26 L 78 90 L 24 90 Z", "M 64 12 L 64 26 L 78 26", "M 40 36 a 7 7 0 1 0 0.1 0", "M 32 58 C 34 48, 54 48, 56 58", "M 34 70 L 68 70", "M 34 80 L 60 80"],
  dollar: ["M 68 28 C 62 18, 34 18, 34 34 C 34 50, 68 46, 68 64 C 68 80, 38 82, 30 70", "M 50 10 L 50 90"],
  ruble: ["M 38 86 L 38 18 L 58 18 C 76 18, 76 52, 58 52 L 30 52", "M 30 68 L 62 68"],
  calc: ["M 26 10 L 74 10 L 74 90 L 26 90 Z", "M 34 20 L 66 20 L 66 36 L 34 36 Z", "M 36 50 L 40 50", "M 48 50 L 52 50", "M 60 50 L 64 50", "M 36 64 L 40 64", "M 48 64 L 52 64", "M 60 64 L 64 64", "M 36 78 L 40 78", "M 48 78 L 64 78"],
  wrench: ["M 22 80 L 56 46", "M 56 46 C 50 30, 64 16, 80 22 L 70 32 L 74 40 L 82 42 L 90 32 C 94 50, 76 60, 62 52", "M 22 80 L 30 88"],
  hammer: ["M 30 88 L 58 40", "M 46 26 L 78 44 L 72 54 L 40 36 Z"],
  steth: ["M 30 14 L 30 40 C 30 58, 60 58, 60 40 L 60 14", "M 45 56 L 45 70 C 45 86, 74 86, 74 70 L 74 62", "M 74 54 a 8 8 0 1 0 0.1 0"],
  helmet: ["M 14 70 L 86 70", "M 20 70 C 20 34, 80 34, 80 70", "M 42 40 L 44 22 L 56 22 L 58 40"],
  bolt: ["M 56 10 L 28 54 L 50 54 L 42 90 L 72 42 L 50 42 Z"],
  law: ["M 50 14 L 50 86", "M 22 30 L 78 30", "M 22 30 L 12 56 C 16 64, 28 64, 32 56 Z", "M 78 30 L 68 56 C 72 64, 84 64, 88 56 Z", "M 34 86 L 66 86"],
  clock: ["M 50 12 a 38 38 0 1 0 0.1 0", "M 50 28 L 50 50 L 66 60"],
  chart: ["M 14 86 L 86 86", "M 14 86 L 14 14", "M 22 34 L 40 50 L 56 44 L 82 72"],
  person: ["M 50 30 a 12 12 0 1 0 0.1 0", "M 26 88 C 26 60, 74 60, 74 88"],
  check: ["M 20 52 L 42 74 L 82 28"],
  cross: ["M 24 24 L 76 76", "M 76 24 L 24 76"],
};
export const Icon: React.FC<{ name: NdIcon; size?: number; color?: string; draw?: number; width?: number }> = ({ name, size = 120, color = "#fff", draw = 1, width = 6 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", display: "block" }}>
    {P[name].map((d, i) => <path key={i} d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, draw * P[name].length - i))} />)}
  </svg>
);

export const IconChip: React.FC<{ name: NdIcon; label?: string; x: number; y: number; at: number; size?: number; color?: string; gone?: number;
  fly?: { at: number; to: [number, number]; scale?: number }; anchor?: "center" | "left" }> = ({ name, label, x, y, at, size = 150, color = ND.open, gone, fly, anchor = "center" }) => {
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
      <div style={{ position: "relative", width: box, height: box, borderRadius: box * 0.24, background: ND.plate, border: `2px solid ${ND.plateEdge}`,
        boxShadow: `0 18px 40px rgba(0,0,0,.5), 0 0 ${30 * (1 - g)}px ${color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={name} size={size * 0.8} color={g > 0.5 ? ND.ghost : color} draw={d} />
        {g > 0 && <svg width={box} height={box} style={{ position: "absolute", inset: 0 }}>
          <path d={`M ${box * 0.2} ${box * 0.2} L ${box * 0.8} ${box * 0.8} M ${box * 0.8} ${box * 0.2} L ${box * 0.2} ${box * 0.8}`} stroke={ND.line} strokeWidth={12} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} fill="none" /></svg>}
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, size * 0.3), color: "#fff", letterSpacing: 2, whiteSpace: "nowrap",
        textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: d }}>{label}</div>}
    </div>
  );
};

export const IconRow: React.FC<{ y: number; at: number[]; names: NdIcon[]; labels?: string[]; colors?: string[]; size?: number; cx?: number; gap?: number;
  gone?: (number | undefined)[] }> = ({ y, at, names, labels = [], colors = [], size = 130, cx = 960, gap = 330, gone = [] }) => (
  <>{names.map((n, i) => <IconChip key={i} name={n} label={labels[i]} x={cx + (i - (names.length - 1) / 2) * gap} y={y} at={at[i] ?? at[0]} size={size}
    color={colors[i] ?? ND.open} gone={gone[i]} />)}</>
);
