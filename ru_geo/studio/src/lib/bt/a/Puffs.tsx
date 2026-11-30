// Builder A additions to the breath-puff family (lib/bt/Breath3D.tsx and lib/bt/Objects.tsx stay untouched):
//   PuffList3D — 3D puffs from an EXPLICIT list of exhales (birth time, origin, direction, size), so a breath can stop (Миша holds
//                his breath: no births in that window) and come back as one big burst. Same soft-sprite shader as BreathPuffs.
//   breaths()  — helper: births every `period` s between t0..t1 (optionally speeding up/slowing down).
//   Wisps2D    — director's note after c0: 2D puffs over crowds read as snow specks. These are fewer, LARGER, softer, warm-white
//                wisps (blurred, elongated, drifting) for compositing on footage.
import React, { useMemo } from "react";
import * as THREE from "three";
import { random, useCurrentFrame } from "remotion";

export type Birth = { t0: number; pos: [number, number, number]; dir: [number, number, number]; size?: number; life?: number; w?: number };
const V = `attribute float aSize; attribute float aA; varying float vA; uniform float uScale;
void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position,1.); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`;
const F = `varying float vA; uniform vec3 uCol;
void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.0, r); a = a * a; gl_FragColor = vec4(uCol, a * vA); }`;

/** Exhale births every `period` seconds in [t0, t1). `accel` < 1 shortens the period over time (harder breathing). */
export const breaths = (t0: number, t1: number, period: number, pos: [number, number, number], dir: [number, number, number], o: { size?: number; life?: number; accel?: number } = {}) => {
  const out: Birth[] = []; let t = t0, p = period;
  while (t < t1) { out.push({ t0: t, pos, dir, size: o.size, life: o.life }); t += p; p = Math.max(0.2, p * (o.accel ?? 1)); }
  return out;
};

export const PuffList3D: React.FC<{ t: number; births: Birth[]; n?: number; color?: string; scale?: number; opacity?: number; spread?: number; maxLive?: number }> = ({
  t, births, n = 18, color = "#E9F6F7", scale = 720, opacity = 0.6, spread = 0.18, maxLive = 8,
}) => {
  const count = maxLive * n;
  const { geo, mat, seeds } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(new Float32Array(count), 1));
    g.setAttribute("aA", new THREE.Float32BufferAttribute(new Float32Array(count), 1));
    const m = new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: F, transparent: true, depthWrite: false,
      uniforms: { uScale: { value: scale }, uCol: { value: new THREE.Color(color) } } });
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return { geo: g, mat: m, seeds: Array.from({ length: count * 4 }, rnd) };
  }, [count]);
  mat.uniforms.uScale.value = scale; mat.uniforms.uCol.value.set(color);
  const P = geo.getAttribute("position") as THREE.BufferAttribute, S = geo.getAttribute("aSize") as THREE.BufferAttribute, A = geo.getAttribute("aA") as THREE.BufferAttribute;
  const live = births.filter((b) => t >= b.t0 && t - b.t0 <= (b.life ?? 2.2)).slice(-maxLive);
  for (let slot = 0, k = 0; slot < maxLive; slot++) {
    const b = live[slot];
    for (let j = 0; j < n; j++, k++) {
      if (!b) { P.setXYZ(k, 0, -999, 0); A.setX(k, 0); S.setX(k, 0); continue; }
      const life = b.life ?? 2.2, age = t - b.t0, u = age / life, sz = b.size ?? 1;
      const seedBase = Math.floor(b.t0 * 97) * n + j;
      const r0 = seeds[(seedBase * 4) % seeds.length], r1 = seeds[(seedBase * 4 + 1) % seeds.length], r2 = seeds[(seedBase * 4 + 2) % seeds.length], r3 = seeds[(seedBase * 4 + 3) % seeds.length];
      const go = 1 - Math.pow(1 - Math.min(1, age / (life * 0.6)), 2), sp = spread * sz;
      P.setXYZ(k, b.pos[0] + b.dir[0] * go * (0.7 + 0.6 * r3) + (r0 - 0.5) * sp * (0.3 + u), b.pos[1] + b.dir[1] * go * (0.7 + 0.6 * r3) + (r1 - 0.5) * sp * (0.3 + u) + u * 0.12 * sz,
        b.pos[2] + b.dir[2] * go * (0.7 + 0.6 * r3) + (r2 - 0.5) * sp * (0.3 + u));
      S.setX(k, sz * (0.25 + 1.1 * Math.sqrt(u)) * (0.6 + 0.8 * r1));
      A.setX(k, opacity * (b.w ?? 1) * Math.min(1, age / 0.12) * Math.pow(1 - u, 1.6));
    }
  }
  P.needsUpdate = S.needsUpdate = A.needsUpdate = true;
  return <points geometry={geo} material={mat} frustumCulled={false} />;
};

/** Soft warm-white breath wisps on footage: few, large, blurred, stretched along the drift. rate = wisps/s per point. */
export const Wisps2D: React.FC<{ points: [number, number][]; rate?: number; dir?: [number, number]; size?: number; life?: number; opacity?: number; seed?: string; color?: string; blur?: number }> = ({
  points, rate = 0.4, dir = [0, -160], size = 150, life = 3.0, opacity = 0.32, seed = "w", color = "255,247,236", blur = 10,
}) => {
  const f = useCurrentFrame(); const t = f / 30;
  const els: React.ReactNode[] = [];
  points.forEach(([x, y], i) => {
    const per = 1 / rate, ph = random(`${seed}${i}`) * per;
    for (let p = 0; p < Math.ceil(life / per) + 1; p++) {
      const birth = (Math.floor((t + ph) / per) - p) * per - ph, age = t - birth;
      if (age < 0 || age > life) continue;
      const u = age / life, go = 1 - Math.pow(1 - u, 2);
      const sway = Math.sin(birth * 3.1 + u * 2.4) * size * 0.25 * u;
      const r = size * (0.35 + 0.9 * Math.sqrt(u)) * (0.8 + 0.4 * random(`${seed}r${i}${p}`));
      const a = opacity * Math.min(1, age / 0.35) * Math.pow(1 - u, 1.3);
      const ang = Math.atan2(dir[1], dir[0]) * 180 / Math.PI;
      els.push(<div key={`${i}-${p}`} style={{ position: "absolute", left: x + dir[0] * go + sway - r * 1.3, top: y + dir[1] * go - r * 0.7, width: r * 2.6, height: r * 1.4,
        transform: `rotate(${ang + 90 + (random(`${seed}a${i}${p}`) - 0.5) * 40}deg)`, filter: `blur(${blur + 8 * u}px)`, borderRadius: "50%",
        background: `radial-gradient(ellipse at 50% 55%, rgba(${color},${a}) 0%, rgba(${color},${a * 0.55}) 35%, rgba(${color},0) 72%)` }} />);
    }
  });
  return <div style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "screen" }}>{els}</div>;
};
