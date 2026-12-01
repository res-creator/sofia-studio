// io SIGNATURE 4: «СПРОСИТЬ РАЗРЕШЕНИЯ» — a thin NET-cyan line from a thing near you to someone far away (terminal → банк, такси → водитель,
// кровать → облако, ноутбук → облако, сервер → мир). Packets run along it while it is alive; at `breakAt` it snaps: a red gap + ✕ in the
// middle, the far end dims. The finale reuses it three times (c7). Coordinates are frame px.
//   AskLink — from/to [x,y], icons at both ends (IconChip), labels; `at` (draws in), `breakAt` (snaps), `color`.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { IO, clamp, ease } from "./theme";
import { IconChip, IoIcon } from "./Icons";

export const AskLink: React.FC<{ from: [number, number]; to: [number, number]; a: IoIcon; b: IoIcon; la?: string; lb?: string; at: number; breakAt?: number;
  size?: number; curve?: number }> = ({ from, to, a, b, la, lb, at, breakAt, size = 120, curve = -80 }) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [at + 6, at + 22], [0, 1], { ...clamp, easing: ease.out });
  const br = breakAt !== undefined ? interpolate(f, [breakAt, breakAt + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const [x1, y1] = from, [x2, y2] = to, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + curve;
  const path = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  const pt = (t: number) => [(1 - t) ** 2 * x1 + 2 * (1 - t) * t * mx + t * t * x2, (1 - t) ** 2 * y1 + 2 * (1 - t) * t * my + t * t * y2];
  const cx = pt(0.5);
  const alive = d >= 1 && br < 0.5;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={path} fill="none" stroke={br > 0 ? IO.offDim : IO.net} strokeWidth={6} strokeLinecap="round" pathLength={1}
          strokeDasharray={br > 0 ? `${0.46 - 0.06 * br} ${0.08 + 0.12 * br} 1` : "1 1"} strokeDashoffset={br > 0 ? 0 : 1 - d} style={{ filter: br > 0 ? undefined : `drop-shadow(0 0 8px ${IO.net})` }} />
        {alive && [0, 0.33, 0.66].map((o, i) => { const t = ((f - at) / 26 + o) % 1; const [px, py] = pt(t);
          return <circle key={i} cx={px} cy={py} r={9} fill="#fff" style={{ filter: `drop-shadow(0 0 10px ${IO.net})` }} />; })}
        {br > 0 && <g transform={`translate(${cx[0]},${cx[1]}) scale(${br})`}><circle r={44} fill={IO.plate} stroke={IO.off} strokeWidth={5} />
          <path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke={IO.off} strokeWidth={9} strokeLinecap="round" /></g>}
      </svg>
      <IconChip name={a} label={la} x={x1} y={y1} at={at} size={size} color={IO.net} />
      <IconChip name={b} label={lb} x={x2} y={y2} at={at + 8} size={size} color={IO.net} gone={breakAt !== undefined ? breakAt + 4 : undefined} />
    </>
  );
};
