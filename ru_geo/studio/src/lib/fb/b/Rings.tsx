// fb Builder B kit — SP9 «КОЛЬЦА ДАНБАРА» and the «круг меняется» ring (2D, SVG, deterministic, no WebGL).
//   <Rings cx cy radii={[..4]} counts={[5,15,50,150]} ringAt={[..]} labels={["5","15","50","150"]} />  rings draw, then fill with dots
//   <SwapRing cx cy r n={10} swaps={[{i, at}]} />  «ВЫ» in the centre + n people; on a swap the old thread snaps coral and the person
//   fades, a NEW person steps in next to the old place with a green thread (the count never drops = «людей не становилось меньше»).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { FB, clamp, ease, rng } from "../theme";

export const Rings: React.FC<{
  cx: number; cy: number; radii: number[]; counts: number[]; ringAt: number[]; fillAt?: number[]; labels?: string[]; labelSize?: number;
  you?: boolean; youAt?: number; family?: { ring: number; every: number; at: number }; scale?: number; dotR?: number; spin?: number; labelAngle?: number;
}> = ({ cx, cy, radii, counts, ringAt, fillAt, labels, labelSize = 58, you = true, youAt = -20, family, scale = 1, dotR = 7, spin = 0.06, labelAngle = -38 }) => {
  const f = useCurrentFrame();
  const R = rng(41);
  const yk = interpolate(f, [youAt, youAt + 10], [0, 1], { ...clamp, easing: ease.back });
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs><radialGradient id="rgNode"><stop offset="0%" stopColor="#fff" /><stop offset="55%" stopColor={FB.node} /><stop offset="100%" stopColor={FB.nodeGlow} /></radialGradient></defs>
      <g transform={`translate(${cx},${cy}) scale(${scale})`}>
        {radii.map((r, k) => {
          const a = ringAt[k], fa = fillAt?.[k] ?? a + 4;
          const draw = interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: ease.out });
          if (draw <= 0) return null;
          const C2 = 2 * Math.PI * r, n = counts[k], rot = (f * spin * (k % 2 ? -1 : 1)) / (1 + k * 0.6);
          const pulse = interpolate(f, [fa, fa + 6, fa + 26], [0, 1, 0], clamp);
          return (
            <g key={k}>
              <circle r={r} fill="none" stroke={FB.mutual} strokeOpacity={0.28 + 0.4 * pulse} strokeWidth={2 + 3 * pulse} strokeDasharray={`${C2 * draw} ${C2}`} transform="rotate(-90)" />
              {Array.from({ length: n }, (_, i) => {
                const ang = (i / n) * Math.PI * 2 + rot * 0.02 + (R() - 0.5) * (0.6 / n) - Math.PI / 2;
                const jr = r + (R() - 0.5) * Math.min(18, r * 0.05);
                const t = interpolate(f, [fa + (i / n) * 16, fa + (i / n) * 16 + 7], [0, 1], { ...clamp, easing: ease.back });
                if (t <= 0) return null;
                const fam = family && family.ring === k && i % family.every === 0;
                const famK = fam ? interpolate(f, [family!.at + (i / n) * 10, family!.at + (i / n) * 10 + 8], [0, 1], clamp) : 0;
                const rr = dotR * (k === 0 ? 1.5 : k === 1 ? 1.2 : k === 2 ? 1 : 0.8) * t * (1 + 0.6 * famK);
                return <g key={i}>
                  <circle cx={Math.cos(ang) * jr} cy={Math.sin(ang) * jr} r={rr * 2.4} fill={famK > 0.5 ? FB.warm : FB.nodeGlow} opacity={0.14} />
                  <circle cx={Math.cos(ang) * jr} cy={Math.sin(ang) * jr} r={rr} fill={famK > 0.5 ? FB.warm : "url(#rgNode)"} stroke={famK > 0.5 ? "#fff" : "none"} strokeWidth={famK * 2} />
                </g>;
              })}
              {labels?.[k] && (() => {
                const la = (labelAngle * Math.PI) / 180; const lk = interpolate(f, [fa, fa + 8], [0, 1], { ...clamp, easing: ease.back });
                return <text x={Math.cos(la) * r + 14} y={Math.sin(la) * r - 10} fontFamily={FONT.head} fontWeight={900} fontSize={labelSize / scale} fill={C.lime}
                  opacity={lk} style={{ paintOrder: "stroke", stroke: C.limeOutline, strokeWidth: (labelSize / scale) * 0.12 } as React.CSSProperties}>{labels[k]}</text>;
              })()}
            </g>
          );
        })}
        {you && yk > 0 && <g transform={`scale(${yk})`}>
          <circle r={34} fill={FB.you} opacity={0.18} /><circle r={17} fill={FB.you} stroke="rgba(0,0,0,.4)" strokeWidth={2} />
          <text y={-34} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={50 / scale} fill="#fff"
            style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.75)", strokeWidth: 8 } as React.CSSProperties}>ВЫ</text>
        </g>}
      </g>
    </svg>
  );
};

/** «ВЫ» + n people on a ring; swaps replace one person (old thread snaps coral, the new one forms green). Count stays n. */
export const SwapRing: React.FC<{ cx: number; cy: number; r: number; n: number; swaps: { i: number; at: number }[]; at?: number; nodeR?: number; youLabel?: boolean; drift?: number }> = ({
  cx, cy, r, n, swaps, at = -30, nodeR = 15, youLabel = true, drift = 0.002,
}) => {
  const f = useCurrentFrame();
  const rot = f * drift;
  const node = (x: number, y: number, k: number, col?: string, key?: string) => k <= 0 ? null : <g key={key}>
    <circle cx={x} cy={y} r={nodeR * 2.5 * k} fill={col ?? FB.nodeGlow} opacity={0.15} />
    <circle cx={x} cy={y} r={nodeR * k} fill={col ?? "url(#srNode)"} stroke="rgba(0,0,0,.35)" strokeWidth={1.5} /></g>;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs><radialGradient id="srNode"><stop offset="0%" stopColor="#fff" /><stop offset="55%" stopColor={FB.node} /><stop offset="100%" stopColor={FB.nodeGlow} /></radialGradient></defs>
      {Array.from({ length: n }, (_, i) => {
        const sw = swaps.filter((s) => s.i === i).sort((a, b) => a.at - b.at);
        // generation g of slot i: angle shifts a little each time a new person steps in
        let gen = 0; sw.forEach((s) => { if (f >= s.at) gen++; });
        const items: React.ReactNode[] = [];
        for (let g = Math.max(0, gen - 1); g <= gen; g++) {
          const born = g === 0 ? at + i * 2 : sw[g - 1].at + 8, dies = sw[g]?.at;
          const ang = (i / n) * Math.PI * 2 - Math.PI / 2 + rot + (g % 2 ? 0.13 : 0) - (g % 3 === 2 ? 0.1 : 0);
          const rr = r * (g % 2 ? 0.9 : 1);
          const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
          const kin = interpolate(f, [born, born + 9], [0, 1], { ...clamp, easing: ease.back });
          const kout = dies !== undefined ? interpolate(f, [dies, dies + 14], [1, 0], clamp) : 1;
          const k = kin * kout; if (k <= 0) continue;
          const dying = dies !== undefined && f >= dies;
          const newbie = g > 0 && f < born + 30;
          const t = dying ? interpolate(f, [dies!, dies! + 14], [0, 1], clamp) : 0;
          const h = 0.5 - 0.45 * t;
          const draw = interpolate(f, [born + 2, born + 12], [0, 1], { ...clamp, easing: ease.out });
          items.push(<g key={`${i}-${g}`}>
            {dying ? <g opacity={1 - t}>
              <line x1={cx} y1={cy} x2={cx + (x - cx) * h} y2={cy + (y - cy) * h} stroke={FB.broken} strokeWidth={4} strokeLinecap="round" />
              <line x1={x} y1={y} x2={x - (x - cx) * h} y2={y - (y - cy) * h} stroke={FB.broken} strokeWidth={4} strokeLinecap="round" /></g>
              : <line x1={cx} y1={cy} x2={cx + (x - cx) * draw} y2={cy + (y - cy) * draw} stroke={newbie ? FB.made : FB.mutual} strokeOpacity={newbie ? 1 : 0.7} strokeWidth={newbie ? 5 : 3.5} strokeLinecap="round" />}
            {node(x, y, k, dying ? FB.nodeDim : undefined)}
          </g>);
        }
        return <g key={i}>{items}</g>;
      })}
      <circle cx={cx} cy={cy} r={40} fill={FB.you} opacity={0.18} /><circle cx={cx} cy={cy} r={20} fill={FB.you} stroke="rgba(0,0,0,.4)" strokeWidth={2} />
      {youLabel && <text x={cx} y={cy - 40} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={52} fill="#fff"
        style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.75)", strokeWidth: 8 } as React.CSSProperties}>ВЫ</text>}
    </svg>
  );
};
