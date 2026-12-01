// nd SIGNATURE 4: people as dots. A grid of N small person-dots (one dot = one hire); `lit` dots turn OPEN green on `litAt` (staggered).
// «1 из 700» = 700 dots, one lit (seeded position, with a ring); «+1 на 100» = 100 dots, one lit. `pulse` rings the lit ones.
// The grid fills in row by row from `at` (fill frames), so frame 0 of a shot can already show it (use at < 0).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ND, clamp, ease, rng } from "./theme";

export const DotGrid: React.FC<{ x: number; y: number; at: number; n: number; cols: number; cell?: number; r?: number; fill?: number; lit?: number[]; litAt?: number;
  litStagger?: number; color?: string; litColor?: string; dim?: number; dimAt?: number; seed?: number; ring?: boolean }> = ({
  x, y, at, n, cols, cell = 40, r, fill = 18, lit, litAt = 0, litStagger = 3, color = "rgba(200,208,220,.82)", litColor = ND.open, dim, dimAt, seed = 7, ring = true,
}) => {
  const f = useCurrentFrame();
  const rows = Math.ceil(n / cols); const rr = r ?? cell * 0.4;
  const R = rng(seed); const L = lit ?? [Math.floor(R() * n)];
  const dm = dimAt !== undefined ? interpolate(f, [dimAt, dimAt + 12], [1, dim ?? 0.35], clamp) : 1;
  return (
    <svg width={cols * cell} height={rows * cell} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const cx = (i % cols) * cell + cell / 2, cy = Math.floor(i / cols) * cell + cell / 2;
        const a = interpolate(f, [at + (Math.floor(i / cols) / rows) * fill, at + (Math.floor(i / cols) / rows) * fill + 6], [0, 1], clamp);
        const li = L.indexOf(i); const l = li >= 0 ? interpolate(f, [litAt + li * litStagger, litAt + li * litStagger + 8], [0, 1], { ...clamp, easing: ease.back }) : 0;
        return <g key={i} opacity={a}>
          <circle cx={cx} cy={cy - rr * 0.55} r={rr * 0.42} fill={l > 0.5 ? litColor : color} opacity={l > 0.5 ? 1 : dm} />
          <path d={`M ${cx - rr * 0.62} ${cy + rr * 0.75} C ${cx - rr * 0.62} ${cy}, ${cx + rr * 0.62} ${cy}, ${cx + rr * 0.62} ${cy + rr * 0.75} Z`} fill={l > 0.5 ? litColor : color} opacity={l > 0.5 ? 1 : dm} />
          {l > 0 && ring && <><circle cx={cx} cy={cy} r={rr * 2.6} fill={litColor} opacity={0.22 * l} /><circle cx={cx} cy={cy} r={rr * (1.6 + 2 * (1 - l))} fill="none" stroke={litColor} strokeWidth={5} opacity={l} /></>}
        </g>;
      })}
    </svg>
  );
};
