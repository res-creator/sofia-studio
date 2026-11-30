// fb SIGNATURE: the 2D friendship network. People = warm glowing nodes, friendships = threads that FORM, DISSOLVE, or exist only as
// «ghosts» (a friendship an observer sees that isn't there yet). One SVG, deterministic, cheap to render (no WebGL).
//
//   const net = makeNet({ seed: 7, clusters: DORMS, k: 3 });            // nodes + candidate edges, reproducible
//   <NetGraph nodes={net.nodes} edges={edgesFrom(net, …)} at={0} />      // on FB.ink bg (NetBg) or over footage
//   <NetGraph nodes={…} track={TRACK} nodeTrack={[3, 7, …]} … />        // nodes pinned to real walkers (tools/fb/crowdtrack.py)
//
// Edge kinds (colour = meaning, see theme.ts):
//   mutual   warm white solid thread, draws a→b in `draw` frames at `at`
//   ghost    cyan dashed thread with flowing dashes; with `solidAt` it turns into a green `made` thread (+ glow pulse) = «сбылось»
//   made     green solid (a new friendship)
//   broken   mutual until `breakAt`, then turns coral, snaps in the middle, both halves retract to their nodes and fade
//   oneway   amber thread with ONE arrowhead at b and a pulse running a→b (I call you a friend; you don't)
//   both     mutual with arrowheads at both ends (взаимно)
// Optional per edge: `width`, `opacity`, `out` (fade out frame), `dim` (draw at 35% — background web).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { AbsoluteFill } from "remotion";
import { FONT } from "../theme";
import { FB, clamp, ease, rng } from "./theme";

export type NetNode = { x: number; y: number; r?: number; at?: number; label?: string; color?: string; hot?: number; out?: number; group?: number };
export type EdgeKind = "mutual" | "ghost" | "made" | "broken" | "oneway" | "both";
export type NetEdge = { a: number; b: number; kind: EdgeKind; at: number; draw?: number; solidAt?: number; breakAt?: number; out?: number; width?: number; opacity?: number; dim?: boolean };
export type Track = { fps: number; n: number; frames: number; pts: [number, number][][] };

/** Deep ink background with a faint warm bloom and slow drift (the network world). */
export const NetBg: React.FC<{ glow?: [number, number]; tint?: string }> = ({ glow = [50, 45], tint = FB.ink2 }) => {
  const f = useCurrentFrame();
  const gx = glow[0] + Math.sin(f / 90) * 3, gy = glow[1] + Math.cos(f / 110) * 3;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at ${gx}% ${gy}%, ${tint} 0%, ${FB.ink1} 45%, ${FB.ink0} 80%, ${FB.inkEdge} 100%)` }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 35% 30% at 50% 50%, rgba(255,201,138,0.06), rgba(0,0,0,0) 70%)" }} />
    </AbsoluteFill>
  );
};

/** Clustered layout (dorms / friend groups) + k-nearest-neighbour candidate edges (gives triangles = «общие друзья»). */
export function makeNet(o: { seed: number; clusters: [number, number, number, number, number][]; k?: number; minDist?: number; maxLen?: number }) {
  const R = rng(o.seed), nodes: NetNode[] = [];
  o.clusters.forEach(([cx, cy, rx, ry, n], g) => {
    let tries = 0;
    while (nodes.filter((p) => p.group === g).length < n && tries++ < n * 60) {
      const a = R() * Math.PI * 2, d = Math.sqrt(R());
      const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
      if (nodes.every((p) => Math.hypot(p.x - x, p.y - y) > (o.minDist ?? 34))) nodes.push({ x, y, group: g, r: 6 + R() * 4 });
    }
  });
  const k = o.k ?? 3, seen = new Set<string>(), pairs: [number, number][] = [];
  nodes.forEach((p, i) => {
    nodes.map((q, j) => [j, Math.hypot(p.x - q.x, p.y - q.y)] as [number, number]).filter(([j, d]) => j !== i && d < (o.maxLen ?? 400))
      .sort((u, v) => u[1] - v[1]).slice(0, k).forEach(([j]) => { const key = i < j ? `${i}-${j}` : `${j}-${i}`; if (!seen.has(key)) { seen.add(key); pairs.push([Math.min(i, j), Math.max(i, j)]); } });
  });
  return { nodes, pairs, rand: R };
}

const pos = (n: NetNode, i: number, f: number, track?: Track, nodeTrack?: number[], off?: [number, number]): [number, number] => {
  if (track && nodeTrack && nodeTrack[i] !== undefined && nodeTrack[i] >= 0) {
    const fr = Math.max(0, Math.min(track.frames - 1, Math.round(f)));
    const p = track.pts[fr][nodeTrack[i]]; return [p[0] + (off?.[0] ?? 0), p[1] + (off?.[1] ?? 0)];
  }
  return [n.x, n.y];
};

export const NetGraph: React.FC<{
  nodes: NetNode[]; edges: NetEdge[]; track?: Track; nodeTrack?: number[]; trackOffset?: [number, number]; nodeAt?: number; nodeStagger?: number;
  nodeScale?: number; showNodes?: boolean; labelSize?: number; style?: React.CSSProperties;
}> = ({ nodes, edges, track, nodeTrack, trackOffset, nodeAt = -100, nodeStagger = 0, nodeScale = 1, showNodes = true, labelSize = 40, style }) => {
  const f = useCurrentFrame();
  const P = nodes.map((n, i) => pos(n, i, f, track, nodeTrack, trackOffset));
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", ...style }}>
      <defs>
        <filter id="fbGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <radialGradient id="fbNode"><stop offset="0%" stopColor="#fff" /><stop offset="55%" stopColor={FB.node} /><stop offset="100%" stopColor={FB.nodeGlow} /></radialGradient>
      </defs>
      {edges.map((e, i) => <Edge key={i} e={e} A={P[e.a]} B={P[e.b]} f={f} />)}
      {showNodes && nodes.map((n, i) => {
        const at = n.at ?? nodeAt + i * nodeStagger;
        const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
        const o = n.out !== undefined ? interpolate(f, [n.out, n.out + 10], [1, 0], clamp) : 1;
        if (k <= 0 || o <= 0) return null;
        const r = (n.r ?? 8) * nodeScale * k * (1 + 0.25 * (n.hot ?? 0) * (0.5 + 0.5 * Math.sin(f / 5)));
        const [x, y] = P[i];
        return (
          <g key={`n${i}`} opacity={o}>
            <circle cx={x} cy={y} r={r * 2.6} fill={n.color ?? FB.nodeGlow} opacity={0.16} />
            <circle cx={x} cy={y} r={r} fill={n.color ? n.color : "url(#fbNode)"} stroke="rgba(0,0,0,.35)" strokeWidth={1.5} />
            {n.label && <text x={x} y={y - r - 18} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={labelSize} fill="#fff"
              style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.75)", strokeWidth: 8 } as React.CSSProperties} opacity={k}>{n.label}</text>}
          </g>
        );
      })}
    </svg>
  );
};

const Edge: React.FC<{ e: NetEdge; A: [number, number]; B: [number, number]; f: number }> = ({ e, A, B, f }) => {
  const draw = e.draw ?? 10;
  const k = interpolate(f, [e.at, e.at + draw], [0, 1], { ...clamp, easing: ease.out });
  if (k <= 0) return null;
  let op = (e.opacity ?? 1) * (e.dim ? 0.35 : 1) * (e.out !== undefined ? interpolate(f, [e.out, e.out + 10], [1, 0], clamp) : 1);
  if (op <= 0) return null;
  const w = e.width ?? 4;
  const [ax, ay] = A, [bx, by] = B, L = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / L, uy = (by - ay) / L;
  const mx = ax + (bx - ax) * k, my = ay + (by - ay) * k;
  const line = (x1: number, y1: number, x2: number, y2: number, color: string, extra: React.SVGProps<SVGLineElement> = {}) =>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" {...extra} />;
  const head = (x: number, y: number, dx: number, dy: number, color: string) => {
    const s = 10 + w * 3, px = -dy, py = dx;
    return <polygon points={`${x},${y} ${x - dx * s + px * s * 0.55},${y - dy * s + py * s * 0.55} ${x - dx * s - px * s * 0.55},${y - dy * s - py * s * 0.55}`} fill={color} />;
  };
  if (e.kind === "ghost") {
    const s = e.solidAt !== undefined ? interpolate(f, [e.solidAt, e.solidAt + 8], [0, 1], clamp) : 0;
    const pulse = e.solidAt !== undefined ? interpolate(f, [e.solidAt, e.solidAt + 6, e.solidAt + 24], [0, 1, 0], clamp) : 0;
    return (
      <g opacity={op}>
        {s < 1 && line(ax, ay, mx, my, FB.ghost, { strokeDasharray: `${w * 3} ${w * 3.2}`, strokeDashoffset: -f * 1.6, opacity: 1 - s })}
        {s > 0 && line(ax, ay, bx, by, FB.made, { opacity: s, strokeWidth: w * (1 + 0.6 * pulse) })}
        {pulse > 0 && line(ax, ay, bx, by, FB.made, { opacity: 0.45 * pulse, strokeWidth: w * 6, filter: "url(#fbGlow)" })}
      </g>
    );
  }
  if (e.kind === "broken" && e.breakAt !== undefined && f >= e.breakAt) {
    const t = interpolate(f, [e.breakAt, e.breakAt + 16], [0, 1], { ...clamp, easing: ease.in });
    const col = interpolate(f, [e.breakAt - 4, e.breakAt], [0, 1], clamp) > 0.5 ? FB.broken : FB.mutual;
    op *= 1 - t * 0.9; const h = 0.5 * (1 - t), gap = 0.04 + 0.1 * t;
    return <g opacity={op}>{line(ax, ay, ax + (bx - ax) * Math.max(0, h - gap / 2), ay + (by - ay) * Math.max(0, h - gap / 2), col)}
      {line(bx, by, bx - (bx - ax) * Math.max(0, h - gap / 2), by - (by - ay) * Math.max(0, h - gap / 2), col)}</g>;
  }
  if (e.kind === "broken") {
    const warn = e.breakAt !== undefined ? interpolate(f, [e.breakAt - 10, e.breakAt], [0, 1], clamp) : 0;
    return <g opacity={op}>{line(ax, ay, mx, my, warn > 0.4 ? FB.broken : FB.mutual)}</g>;
  }
  if (e.kind === "oneway") {
    const r = 18; const tx = mx - ux * r, ty = my - uy * r; const p = ((f - e.at) % 36) / 36;
    return <g opacity={op}>{line(ax, ay, tx, ty, FB.oneway)}{k > 0.95 && head(bx - ux * r, by - uy * r, ux, uy, FB.oneway)}
      {k >= 1 && <circle cx={ax + (bx - ax) * p} cy={ay + (by - ay) * p} r={w * 1.6} fill="#fff" opacity={0.85} />}</g>;
  }
  if (e.kind === "both") {
    const r = 18;
    return <g opacity={op}>{line(ax + ux * r, ay + uy * r, mx - ux * r * k, my - uy * r * k, FB.mutual)}{k > 0.95 && head(bx - ux * r, by - uy * r, ux, uy, FB.mutual)}
      {k > 0.95 && head(ax + ux * r, ay + uy * r, -ux, -uy, FB.mutual)}</g>;
  }
  return <g opacity={op}>{line(ax, ay, mx, my, e.kind === "made" ? FB.made : FB.mutual)}</g>;
};

/** Helper: turn makeNet pairs into timed edges. `kindOf(i)` decides each edge's fate (e.g. every 3rd → broken). */
export function edgesFrom(pairs: [number, number][], o: { at: number; stagger?: number; kindOf?: (i: number) => Partial<NetEdge> | null }): NetEdge[] {
  return pairs.map(([a, b], i) => {
    const extra = o.kindOf ? o.kindOf(i) : {};
    if (extra === null) return null;
    return { a, b, kind: "mutual" as EdgeKind, at: o.at + i * (o.stagger ?? 0), width: 3, ...extra };
  }).filter(Boolean) as NetEdge[];
}
