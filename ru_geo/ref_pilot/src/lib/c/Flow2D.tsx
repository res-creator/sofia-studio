import { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { C } from "../theme";

/**
 * Top view of wind around a tower section (ru storyboard 3.03 / 3.12): uniform flow + potential-flow detour around the
 * obstacle + a von Kármán street of point vortices shed alternately from the two edges every `period` frames.
 * Streak particles are re-simulated from their birth every frame (deterministic, no state between frames).
 * Drawn into one canvas: teal streaks, vortex "whirl" glyphs (top = crimson, bottom = teal; or random colours for the
 * "confused" mode), a flash on the edge at each shedding. Obstacles themselves are drawn by the caller (SVG) on top.
 */
export type Obstacle = { x: number; y: number; r: number; period: number; phase: number; strength?: number; colors?: [string, string]; small?: boolean };

const hexA = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

export const FlowField: React.FC<{ obstacles: Obstacle[]; U?: number; particles?: number; life?: number; seed?: string; y0?: number; y1?: number; showVortices?: boolean }> = ({
  obstacles, U = 9, particles = 420, life = 150, seed = "fl", y0 = 60, y1 = 1020, showVortices = true,
}) => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current!; const g = cv.getContext("2d")!;
    g.clearRect(0, 0, 1920, 1080);
    // vortices alive at time t: born every period/2 alternating sign, convected at 0.75 U
    type Vx = { x: number; y: number; G: number; age: number; col: string; sign: number; small: boolean };
    const vortAt = (t: number): Vx[] => {
      const out: Vx[] = [];
      obstacles.forEach((o, oi) => {
        const half = o.period / 2; const k0 = Math.floor((t - o.phase - 260) / half), k1 = Math.floor((t - o.phase) / half);
        for (let k = Math.max(k0, -40); k <= k1; k++) {
          const born = o.phase + k * half; const age = t - born; if (age < 0) continue;
          const sign = k % 2 === 0 ? -1 : 1; // -1 = top (clockwise)
          const wob = (random(`${seed}${oi}${k}`) - 0.5) * (o.small ? o.r * 0.9 : 0.12 * o.r);
          const x = o.x + o.r * 1.25 + age * U * 0.72;
          const y = o.y + sign * o.r * 0.42 * (1 + Math.min(1, age / 40) * 0.35) + wob;
          if (x > 2100) continue;
          const G = (o.strength ?? 1) * 2.4 * U * o.r * Math.min(1, age / 8) * -sign * (o.small ? 0.45 : 1);
          const cols = o.colors ?? [C.crimson, C.teal];
          const col = o.small ? [C.crimson, C.teal, C.lime, "#C23CC8", "#E8C030"][Math.floor(random(`${seed}c${oi}${k}`) * 5)] : sign < 0 ? cols[0] : cols[1];
          out.push({ x, y, G, age, col, sign, small: !!o.small });
        }
      });
      return out;
    };
    const vel = (x: number, y: number, vs: Vx[]) => {
      let u = U, v = 0;
      for (const o of obstacles) {
        const dx = x - o.x, dy = y - o.y, r2 = dx * dx + dy * dy, R2 = o.r * o.r * 1.15;
        if (r2 < 1) continue;
        const r4 = r2 * r2;
        u -= U * R2 * (dx * dx - dy * dy) / r4; v -= U * R2 * 2 * dx * dy / r4;
      }
      for (const w of vs) {
        const dx = x - w.x, dy = y - w.y, rc = w.small ? 22 : 40, d2 = dx * dx + dy * dy + rc * rc;
        const k = w.G / (2 * Math.PI * d2);
        u += -dy * k; v += dx * k;
      }
      return [u, v];
    };
    // streaks
    const N = particles; const step = 1;
    const vcache: Record<number, Vx[]> = {};
    const vAt = (t: number) => (vcache[t] ??= vortAt(t));
    g.lineCap = "round"; g.lineJoin = "round";
    for (let i = 0; i < N; i++) {
      const lane = random(`${seed}y${i}`);
      const py = y0 + (y1 - y0) * lane;
      const off = Math.floor(random(`${seed}b${i}`) * life);
      // particle i is re-born every `life` frames, staggered
      const born = f - ((f + off) % life);
      let x = -40 - random(`${seed}x${i}`) * 200, y = py;
      const trail: [number, number][] = [];
      for (let t = born; t <= f; t += step) {
        const [u, v] = vel(x, y, vAt(Math.max(0, Math.round(t))));
        x += u * step; y += v * step;
        // inside an obstacle → push out radially
        for (const o of obstacles) { const dx = x - o.x, dy = y - o.y, d = Math.hypot(dx, dy); if (d < o.r * 1.02) { x = o.x + dx / d * o.r * 1.02; y = o.y + dy / d * o.r * 1.02; } }
        if (f - t < 16) trail.push([x, y]);
      }
      if (trail.length < 2 || x > 1990) continue;
      const a = 0.25 + 0.55 * random(`${seed}a${i}`);
      g.strokeStyle = hexA(C.tealBright, a); g.lineWidth = 1.2 + random(`${seed}w${i}`) * 1.4;
      g.beginPath(); trail.forEach(([px, pyy], k) => (k ? g.lineTo(px, pyy) : g.moveTo(px, pyy))); g.stroke();
    }
    if (!showVortices) return;
    // vortex glyphs: rotating spiral of 3 arms + soft core glow; fade with age
    for (const w of vAt(f)) {
      const R = (w.small ? 26 : 56) * (0.6 + Math.min(1, w.age / 25) * 0.6);
      const alpha = Math.max(0, 1 - w.age / 150) * Math.min(1, w.age / 5);
      if (alpha <= 0.01) continue;
      const rot = (w.sign < 0 ? 1 : -1) * w.age * 0.16;
      const grd = g.createRadialGradient(w.x, w.y, 0, w.x, w.y, R * 1.3);
      grd.addColorStop(0, hexA(w.col, 0.45 * alpha)); grd.addColorStop(1, hexA(w.col, 0));
      g.fillStyle = grd; g.beginPath(); g.arc(w.x, w.y, R * 1.3, 0, Math.PI * 2); g.fill();
      g.strokeStyle = hexA(w.col, 0.95 * alpha); g.lineWidth = w.small ? 3 : 5;
      for (let arm = 0; arm < 3; arm++) {
        g.beginPath();
        for (let s = 0; s <= 24; s++) {
          const q = s / 24; const ang = rot + arm * (Math.PI * 2 / 3) + (w.sign < 0 ? 1 : -1) * q * 3.4; const rr = R * (0.15 + 0.85 * q);
          const px = w.x + Math.cos(ang) * rr, py = w.y + Math.sin(ang) * rr * 0.92;
          s ? g.lineTo(px, py) : g.moveTo(px, py);
        }
        g.stroke();
      }
    }
    // shedding flashes on the edge
    obstacles.forEach((o) => {
      const half = o.period / 2; const k = Math.floor((f - o.phase) / half); const age = f - o.phase - k * half;
      if (age < 0 || age > 8 || o.small) return;
      const sign = k % 2 === 0 ? -1 : 1; const a = 1 - age / 8;
      const ex = o.x + o.r * 0.95, ey = o.y + sign * o.r * 0.95;
      const cols = o.colors ?? [C.crimson, C.teal]; const col = sign < 0 ? cols[0] : cols[1];
      const grd = g.createRadialGradient(ex, ey, 0, ex, ey, 70); grd.addColorStop(0, hexA("#ffffff", 0.9 * a)); grd.addColorStop(0.3, hexA(col, 0.6 * a)); grd.addColorStop(1, hexA(col, 0));
      g.fillStyle = grd; g.beginPath(); g.arc(ex, ey, 70, 0, Math.PI * 2); g.fill();
    });
  }, [f, obstacles, U, particles, life, seed, y0, y1, showVortices]);
  return <canvas ref={ref} width={1920} height={1080} style={{ position: "absolute", inset: 0 }} />;
};

/** Top view of a tower section as a satin "slab" (square or Y), with bevel shading, window-grid edge and a cast shadow. */
export const SectionTop: React.FC<{ x: number; y: number; r: number; kind: "square" | "y"; rot?: number; id: string; glow?: number }> = ({ x, y, r, kind, rot = 0, id, glow = 0 }) => {
  const path = kind === "square"
    ? `M${-r} ${-r}H${r}V${r}H${-r}Z`
    : (() => { // three wings at 120°
      const w = r * 0.42, L = r * 1.15, pts: string[] = [];
      for (let k = 0; k < 3; k++) {
        const a = -Math.PI / 2 + k * 2 * Math.PI / 3, c = Math.cos(a), s = Math.sin(a), nx = -s, ny = c;
        const ca = a - Math.PI / 3; const vr = w / 2 / Math.sin(Math.PI / 3);
        pts.push(`${k ? "L" : "M"}${(Math.cos(ca) * vr).toFixed(1)} ${(Math.sin(ca) * vr).toFixed(1)}`);
        pts.push(`L${(c * L - nx * w / 2).toFixed(1)} ${(s * L - ny * w / 2).toFixed(1)}`);
        pts.push(`A${w / 2} ${w / 2} 0 0 1 ${(c * L + nx * w / 2).toFixed(1)} ${(s * L + ny * w / 2).toFixed(1)}`);
      }
      return pts.join("") + "Z";
    })();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id={`sg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#dfe5eb" /><stop offset="1" stopColor="#a9b4bf" />
        </linearGradient>
        <filter id={`ss${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
        <pattern id={`sp${id}`} width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0V14" fill="none" stroke="#8fa0b2" strokeWidth="1.2" opacity="0.45" /></pattern>
      </defs>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <path d={path} fill="#000" opacity="0.6" filter={`url(#ss${id})`} transform="translate(16 22)" />
        {glow > 0 && <path d={path} fill="none" stroke={C.lime} strokeWidth={10} opacity={glow} style={{ filter: `drop-shadow(0 0 12px ${C.lime})` }} />}
        <path d={path} fill="#7d8894" transform="translate(5 7)" />
        <path d={path} fill={`url(#sg${id})`} stroke="#ffffff" strokeWidth="2.5" />
        <path d={path} fill={`url(#sp${id})`} transform="scale(0.8)" opacity="0.8" />
      </g>
    </svg>
  );
};
