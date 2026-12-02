// cl (copy of lib/io/Icons.tsx + cashless icons): plain line icons (our own SVG, no emoji, no brands, no real app glyphs) + chips. Same mechanics as lib/pn/Icons (copied, own set).
//   Icon     — wifi | phone | card | terminal | bank | atm | cash | taxi | car | bag | courier | satellite | map | pin | plane | ticket |
//              hospital | pen | laptop | cloud | server | bed | school | chalk | radio | battery | tv | antenna | landline | router | cable |
//              island | wave | clock | moon | sun | lock | bubble | qr | check | cross | person | globe | wallet | bell | bulb |
//              + cl: receipt | envelope | calc | coin | basket | shop | shield | extinguisher | fuel | pill | piggy | eye | van | candle | id | percent
//   IconChip — icon in a dark rounded plate + label; pops in at `at`; `gone` dims it with a red ✕ (no connection); `ok` adds a green ✓.
//   IconRow  — n chips in a row (one per narrated word).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { CL, clamp, ease } from "./theme";

export type ClIcon = "wifi" | "phone" | "card" | "terminal" | "bank" | "atm" | "cash" | "taxi" | "car" | "bag" | "courier" | "satellite" | "map" | "pin"
  | "plane" | "ticket" | "hospital" | "pen" | "laptop" | "cloud" | "server" | "bed" | "school" | "chalk" | "radio" | "battery" | "tv" | "antenna"
  | "landline" | "router" | "cable" | "island" | "wave" | "clock" | "moon" | "sun" | "lock" | "bubble" | "qr" | "check" | "cross" | "person" | "globe"
  | "wallet" | "bell" | "bulb"
  | "receipt" | "envelope" | "calc" | "coin" | "basket" | "shop" | "shield" | "extinguisher" | "fuel" | "pill" | "piggy" | "eye" | "van" | "candle" | "id" | "percent";
const P: Record<ClIcon, string[]> = {
  wifi: ["M 10 40 C 34 16, 66 16, 90 40", "M 24 54 C 40 38, 60 38, 76 54", "M 38 68 C 46 60, 54 60, 62 68", "M 50 80 a 4 4 0 1 0 0.1 0"],
  phone: ["M 32 8 L 68 8 C 72 8, 74 10, 74 14 L 74 86 C 74 90, 72 92, 68 92 L 32 92 C 28 92, 26 90, 26 86 L 26 14 C 26 10, 28 8, 32 8 Z", "M 44 82 L 56 82"],
  card: ["M 10 26 L 90 26 L 90 76 L 10 76 Z", "M 10 40 L 90 40", "M 20 62 L 42 62", "M 64 58 L 80 58 L 80 68 L 64 68 Z"],
  terminal: ["M 28 8 L 72 8 L 72 92 L 28 92 Z", "M 36 18 L 64 18 L 64 42 L 36 42 Z", "M 38 54 L 42 54", "M 48 54 L 52 54", "M 58 54 L 62 54", "M 38 66 L 42 66", "M 48 66 L 52 66", "M 58 66 L 62 66", "M 38 78 L 62 78"],
  bank: ["M 8 38 L 50 12 L 92 38 Z", "M 12 86 L 88 86", "M 20 44 L 20 78", "M 40 44 L 40 78", "M 60 44 L 60 78", "M 80 44 L 80 78"],
  atm: ["M 14 10 L 86 10 L 86 90 L 14 90 Z", "M 26 22 L 74 22 L 74 50 L 26 50 Z", "M 30 66 L 70 66", "M 36 66 L 36 80 L 64 80 L 64 66"],
  cash: ["M 8 28 L 92 28 L 92 72 L 8 72 Z", "M 50 38 a 12 12 0 1 0 0.1 0", "M 18 38 L 18 38.1", "M 82 62 L 82 62.1"],
  taxi: ["M 12 62 L 20 40 C 22 34, 26 32, 32 32 L 68 32 C 74 32, 78 34, 80 40 L 88 62 L 88 76 L 12 76 Z", "M 12 62 L 88 62", "M 26 76 L 26 84", "M 74 76 L 74 84", "M 40 32 L 42 22 L 58 22 L 60 32"],
  car: ["M 12 62 L 20 40 C 22 34, 26 32, 32 32 L 68 32 C 74 32, 78 34, 80 40 L 88 62 L 88 76 L 12 76 Z", "M 12 62 L 88 62", "M 26 76 L 26 84", "M 74 76 L 74 84"],
  bag: ["M 16 34 L 84 34 L 84 88 L 16 88 Z", "M 34 34 C 34 14, 66 14, 66 34", "M 16 52 L 84 52"],
  courier: ["M 26 74 a 12 12 0 1 0 0.1 0", "M 76 74 a 12 12 0 1 0 0.1 0", "M 26 74 L 44 46 L 64 46 L 76 74", "M 44 46 L 52 74", "M 58 46 L 54 30 L 46 30", "M 60 20 L 82 20 L 82 42 L 60 42 Z"],
  satellite: ["M 40 40 L 60 40 L 60 60 L 40 60 Z", "M 8 30 L 32 30 L 32 70 L 8 70 Z", "M 68 30 L 92 30 L 92 70 L 68 70 Z", "M 32 50 L 40 50", "M 60 50 L 68 50", "M 50 40 L 50 26", "M 42 20 C 46 16, 54 16, 58 20"],
  map: ["M 8 20 L 36 12 L 64 22 L 92 14 L 92 80 L 64 88 L 36 78 L 8 86 Z", "M 36 12 L 36 78", "M 64 22 L 64 88"],
  pin: ["M 50 90 C 50 90, 20 58, 20 40 C 20 22, 34 10, 50 10 C 66 10, 80 22, 80 40 C 80 58, 50 90, 50 90 Z", "M 50 30 a 10 10 0 1 0 0.1 0"],
  plane: ["M 50 10 C 56 10, 56 22, 56 30 L 56 42 L 88 60 L 88 68 L 56 58 L 56 76 L 66 84 L 66 90 L 50 86 L 34 90 L 34 84 L 44 76 L 44 58 L 12 68 L 12 60 L 44 42 L 44 30 C 44 22, 44 10, 50 10 Z"],
  ticket: ["M 8 30 L 92 30 L 92 44 C 86 44, 86 56, 92 56 L 92 70 L 8 70 L 8 56 C 14 56, 14 44, 8 44 Z", "M 66 30 L 66 70", "M 20 44 L 52 44", "M 20 56 L 44 56"],
  hospital: ["M 14 86 L 14 22 L 86 22 L 86 86", "M 6 86 L 94 86", "M 50 32 L 50 62", "M 35 47 L 65 47", "M 40 86 L 40 72 L 60 72 L 60 86"],
  pen: ["M 70 12 L 88 30 L 36 82 L 14 88 L 20 66 Z", "M 62 20 L 80 38", "M 20 66 L 36 82"],
  laptop: ["M 20 22 L 80 22 L 80 64 L 20 64 Z", "M 8 74 L 92 74 L 86 82 L 14 82 Z"],
  cloud: ["M 28 74 C 12 74, 10 52, 26 48 C 26 30, 48 24, 58 38 C 66 28, 84 34, 82 50 C 94 52, 94 74, 78 74 Z"],
  server: ["M 16 12 L 84 12 L 84 36 L 16 36 Z", "M 16 40 L 84 40 L 84 64 L 16 64 Z", "M 16 68 L 84 68 L 84 92 L 16 92 Z", "M 26 24 L 27 24", "M 26 52 L 27 52", "M 26 80 L 27 80", "M 50 24 L 74 24", "M 50 52 L 74 52", "M 50 80 L 74 80"],
  bed: ["M 10 78 L 10 30", "M 10 62 L 90 62 L 90 78", "M 10 52 L 36 52 L 36 62", "M 22 44 a 8 8 0 1 0 0.1 0", "M 40 52 L 82 52 C 88 52, 90 56, 90 62"],
  school: ["M 10 40 L 50 18 L 90 40", "M 18 40 L 18 86 L 82 86 L 82 40", "M 42 86 L 42 64 L 58 64 L 58 86", "M 50 28 a 4 4 0 1 0 0.1 0"],
  chalk: ["M 8 16 L 92 16 L 92 72 L 8 72 Z", "M 20 34 L 48 34", "M 20 48 L 62 48", "M 66 84 L 82 84", "M 30 72 L 24 88", "M 70 72 L 76 88"],
  radio: ["M 10 38 L 90 38 L 90 86 L 10 86 Z", "M 30 62 a 14 14 0 1 0 0.1 0", "M 58 52 L 80 52", "M 58 64 L 80 64", "M 58 76 L 72 76", "M 24 38 L 70 12"],
  battery: ["M 14 30 L 80 30 L 80 70 L 14 70 Z", "M 80 42 L 88 42 L 88 58 L 80 58", "M 24 40 L 24 60", "M 36 40 L 36 60", "M 48 40 L 48 60"],
  tv: ["M 10 22 L 90 22 L 90 76 L 10 76 Z", "M 34 88 L 66 88", "M 50 76 L 50 88"],
  antenna: ["M 50 40 L 30 92", "M 50 40 L 70 92", "M 38 68 L 62 68", "M 50 40 L 50 30", "M 34 22 C 42 14, 58 14, 66 22", "M 24 12 C 38 0, 62 0, 76 12"],
  landline: ["M 14 40 C 14 22, 86 22, 86 40 L 72 44 L 70 34 L 30 34 L 28 44 Z", "M 26 50 L 74 50 L 82 84 L 18 84 Z", "M 50 60 a 8 8 0 1 0 0.1 0"],
  router: ["M 10 56 L 90 56 L 90 76 L 10 76 Z", "M 24 56 L 16 22", "M 76 56 L 84 22", "M 26 66 L 27 66", "M 38 66 L 39 66", "M 50 66 L 51 66"],
  cable: ["M 6 50 C 26 20, 40 80, 60 50 C 74 30, 84 40, 94 50", "M 6 50 L 6 50.1"],
  island: ["M 6 76 C 20 70, 30 70, 44 76 C 58 82, 70 82, 94 76", "M 28 72 C 40 58, 62 58, 74 72", "M 52 62 L 48 24", "M 48 24 C 38 20, 30 26, 26 32", "M 48 24 C 58 18, 68 22, 72 28"],
  wave: ["M 6 50 C 18 36, 30 36, 42 50 C 54 64, 66 64, 78 50 C 84 44, 90 42, 94 44", "M 6 72 C 18 58, 30 58, 42 72 C 54 86, 66 86, 78 72"],
  clock: ["M 50 12 a 38 38 0 1 0 0.1 0", "M 50 28 L 50 50 L 66 60"],
  moon: ["M 62 14 C 34 16, 22 46, 34 68 C 46 88, 74 90, 88 72 C 62 76, 44 56, 50 36 C 52 26, 56 18, 62 14 Z"],
  sun: ["M 50 32 a 18 18 0 1 0 0.1 0", "M 50 6 L 50 18", "M 50 82 L 50 94", "M 6 50 L 18 50", "M 82 50 L 94 50", "M 19 19 L 27 27", "M 73 73 L 81 81", "M 19 81 L 27 73", "M 73 27 L 81 19"],
  lock: ["M 22 46 L 78 46 L 78 88 L 22 88 Z", "M 32 46 L 32 32 C 32 10, 68 10, 68 32 L 68 46", "M 50 62 L 50 72"],
  bubble: ["M 12 18 L 88 18 L 88 66 L 44 66 L 24 84 L 28 66 L 12 66 Z", "M 28 36 L 72 36", "M 28 50 L 58 50"],
  qr: ["M 10 10 L 40 10 L 40 40 L 10 40 Z", "M 60 10 L 90 10 L 90 40 L 60 40 Z", "M 10 60 L 40 60 L 40 90 L 10 90 Z", "M 60 60 L 70 60", "M 80 60 L 90 60 L 90 70", "M 60 76 L 60 90 L 74 90", "M 82 82 L 90 90", "M 22 22 L 28 22 L 28 28 L 22 28 Z", "M 72 22 L 78 22 L 78 28 L 72 28 Z", "M 22 72 L 28 72 L 28 78 L 22 78 Z"],
  check: ["M 20 52 L 42 74 L 82 28"],
  cross: ["M 24 24 L 76 76", "M 76 24 L 24 76"],
  person: ["M 50 30 a 12 12 0 1 0 0.1 0", "M 26 88 C 26 60, 74 60, 74 88"],
  globe: ["M 50 10 a 40 40 0 1 0 0.1 0", "M 10 50 L 90 50", "M 50 10 C 30 30, 30 70, 50 90", "M 50 10 C 70 30, 70 70, 50 90", "M 16 30 L 84 30", "M 16 70 L 84 70"],
  wallet: ["M 12 28 L 80 28 L 80 84 L 12 84 Z", "M 12 28 L 66 14 L 70 28", "M 60 48 L 90 48 L 90 66 L 60 66 Z", "M 70 57 L 71 57"],
  bulb: ["M 50 10 C 30 10, 20 26, 24 42 C 27 54, 38 60, 38 70 L 62 70 C 62 60, 73 54, 76 42 C 80 26, 70 10, 50 10 Z", "M 40 80 L 60 80", "M 43 90 L 57 90"],
  bell: ["M 50 14 C 30 14, 26 34, 26 50 L 26 66 L 16 76 L 84 76 L 74 66 L 74 50 C 74 34, 70 14, 50 14 Z", "M 42 84 C 44 92, 56 92, 58 84"],
  receipt: ["M 22 8 L 78 8 L 78 92 L 71 86 L 64 92 L 57 86 L 50 92 L 43 86 L 36 92 L 29 86 L 22 92 Z", "M 32 26 L 68 26", "M 32 40 L 60 40", "M 32 54 L 64 54", "M 32 72 L 68 72"],
  envelope: ["M 10 26 L 90 26 L 90 80 L 10 80 Z", "M 10 26 L 50 56 L 90 26", "M 28 26 L 28 14 L 72 14 L 72 26"],
  calc: ["M 22 8 L 78 8 L 78 92 L 22 92 Z", "M 32 18 L 68 18 L 68 36 L 32 36 Z", "M 34 50 L 38 50", "M 48 50 L 52 50", "M 62 50 L 66 50", "M 34 64 L 38 64", "M 48 64 L 52 64", "M 62 64 L 66 64", "M 34 78 L 38 78", "M 48 78 L 52 78", "M 62 78 L 66 78"],
  coin: ["M 50 14 a 36 36 0 1 0 0.1 0", "M 50 28 a 22 22 0 1 0 0.1 0"],
  basket: ["M 8 38 L 92 38 L 82 86 L 18 86 Z", "M 30 38 L 44 12", "M 70 38 L 56 12", "M 36 52 L 38 74", "M 50 52 L 50 74", "M 64 52 L 62 74"],
  shop: ["M 10 36 L 18 12 L 82 12 L 90 36 Z", "M 10 36 C 10 46, 30 46, 30 36 C 30 46, 50 46, 50 36 C 50 46, 70 46, 70 36 C 70 46, 90 46, 90 36", "M 16 46 L 16 88 L 84 88 L 84 46", "M 40 88 L 40 62 L 60 62 L 60 88"],
  shield: ["M 50 8 L 84 20 L 84 46 C 84 68, 68 84, 50 92 C 32 84, 16 68, 16 46 L 16 20 Z", "M 34 50 L 46 62 L 68 38"],
  extinguisher: ["M 34 30 L 66 30 L 66 90 L 34 90 Z", "M 42 30 L 42 18 L 58 18 L 58 30", "M 50 18 L 50 10 L 72 10", "M 72 10 L 86 22", "M 34 46 L 66 46"],
  fuel: ["M 16 14 L 56 14 L 56 90 L 16 90 Z", "M 24 24 L 48 24 L 48 44 L 24 44 Z", "M 56 34 L 72 34 L 76 40 L 76 74 C 76 82, 86 82, 86 74 L 86 30 L 76 20", "M 10 90 L 62 90"],
  pill: ["M 30 70 L 62 38 C 70 30, 82 30, 88 38 C 94 46, 92 56, 84 62 L 52 94 C 44 100, 32 100, 26 92 C 20 84, 22 76, 30 70 Z", "M 46 54 L 68 76", "M 20 12 L 20 40", "M 6 26 L 34 26"],
  piggy: ["M 18 52 C 18 30, 40 22, 58 24 C 76 26, 86 38, 86 52 C 86 66, 76 74, 70 76 L 70 88 L 60 88 L 58 78 L 40 78 L 38 88 L 28 88 L 28 74 C 22 70, 18 62, 18 52 Z", "M 42 24 L 60 24", "M 70 44 L 71 44", "M 86 52 L 94 50"],
  eye: ["M 6 50 C 24 22, 76 22, 94 50 C 76 78, 24 78, 6 50 Z", "M 50 36 a 14 14 0 1 0 0.1 0"],
  van: ["M 6 30 L 62 30 L 62 74 L 6 74 Z", "M 62 44 L 80 44 L 92 58 L 92 74 L 62 74", "M 22 74 a 9 9 0 1 0 0.1 0", "M 76 74 a 9 9 0 1 0 0.1 0", "M 20 44 L 46 44 L 46 60 L 20 60 Z"],
  candle: ["M 38 44 L 62 44 L 62 92 L 38 92 Z", "M 50 44 L 50 36", "M 50 34 C 42 26, 48 16, 50 8 C 54 18, 58 26, 50 34 Z"],
  id: ["M 8 22 L 92 22 L 92 80 L 8 80 Z", "M 32 42 a 10 10 0 1 0 0.1 0", "M 18 72 C 18 58, 46 58, 46 72", "M 56 40 L 82 40", "M 56 54 L 82 54", "M 56 66 L 74 66"],
  percent: ["M 78 18 L 22 82", "M 30 18 a 10 10 0 1 0 0.1 0", "M 70 62 a 10 10 0 1 0 0.1 0"],
};
export const Icon: React.FC<{ name: ClIcon; size?: number; color?: string; draw?: number; width?: number }> = ({ name, size = 120, color = "#fff", draw = 1, width = 6 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible", display: "block" }}>
    {P[name].map((d, i) => <path key={i} d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, Math.min(1, draw * P[name].length - i))} />)}
  </svg>
);

export const IconChip: React.FC<{ name: ClIcon; label?: string; x: number; y: number; at: number; size?: number; color?: string; gone?: number; ok?: number;
  anchor?: "center" | "left" }> = ({ name, label, x, y, at, size = 150, color = CL.card, gone, ok, anchor = "center" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const d = interpolate(f, [at + 2, at + 16], [0, 1], { ...clamp, easing: ease.out });
  const g = gone !== undefined ? interpolate(f, [gone, gone + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const o = ok !== undefined ? interpolate(f, [ok, ok + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const box = size * 1.35;
  const mark = (p: string, c: string, v: number) => <svg width={box} height={box} style={{ position: "absolute", inset: 0 }}>
    <path d={p} stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - v} fill="none" /></svg>;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"},-50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5) * (1 - 0.45 * g),
      display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ position: "relative", width: box, height: box, borderRadius: box * 0.24, background: CL.plate, border: `2px solid ${o > 0.5 ? CL.ok : CL.plateEdge}`,
        boxShadow: `0 18px 40px rgba(0,0,0,.5), 0 0 ${30 * (1 - g)}px ${o > 0.5 ? CL.ok : color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={name} size={size * 0.8} color={g > 0.5 ? CL.ghost : color} draw={d} />
        {g > 0 && mark(`M ${box * 0.2} ${box * 0.2} L ${box * 0.8} ${box * 0.8} M ${box * 0.8} ${box * 0.2} L ${box * 0.2} ${box * 0.8}`, CL.off, g)}
        {o > 0 && mark(`M ${box * 0.62} ${box * 0.86} L ${box * 0.74} ${box * 0.98} L ${box * 0.98} ${box * 0.7}`, CL.ok, o)}
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, size * 0.3), color: "#fff", letterSpacing: 2, whiteSpace: "nowrap",
        textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: d }}>{label}</div>}
    </div>
  );
};

export const IconRow: React.FC<{ y: number; at: number[]; names: ClIcon[]; labels?: string[]; colors?: string[]; size?: number; cx?: number; gap?: number;
  gone?: (number | undefined)[]; ok?: (number | undefined)[] }> = ({ y, at, names, labels = [], colors = [], size = 130, cx = 960, gap = 330, gone = [], ok = [] }) => (
  <>{names.map((n, i) => <IconChip key={i} name={n} label={labels[i]} x={cx + (i - (names.length - 1) / 2) * gap} y={y} at={at[i] ?? at[0]} size={size}
    color={colors[i] ?? CL.card} gone={gone[i]} ok={ok[i]} />)}</>
);
