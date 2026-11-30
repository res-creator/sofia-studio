// CO₂ BREATH PUFFS in 3D — the episode's signature particle: every exhale = a soft white-teal puff that leaves a point, drifts
// along `dir`, swells and fades. Fully frame-driven (no useFrame): pass the shot-local time `t` in seconds.
//   <BreathPuffs t={f / 30} emitters={[{ pos: [0, 1.6, 0], dir: [0, 0.2, 1], period: 1.2 }]} />   (inside a ThreeCanvas)
// Emitters can be hundreds (Earth: population centres) — each puff is `n` sprites. Colour: BT.breath (people) or BT.fossil.
import React, { useMemo } from "react";
import * as THREE from "three";

export type Emitter = { pos: [number, number, number]; dir: [number, number, number]; period?: number; phase?: number; spread?: number; size?: number; life?: number; weight?: number };
const V = `attribute float aSize; attribute float aA; varying float vA; uniform float uScale;
void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position,1.); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`;
const F = `varying float vA; uniform vec3 uCol;
void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.0, r); a = a * a; gl_FragColor = vec4(uCol, a * vA); }`;

export const BreathPuffs: React.FC<{ t: number; emitters: Emitter[]; n?: number; color?: string; scale?: number; opacity?: number; maxPuffs?: number; additive?: boolean }> = ({
  t, emitters, n = 14, color = "#DDF3F6", scale = 300, opacity = 0.5, maxPuffs = 4, additive = false,
}) => {
  const count = emitters.length * maxPuffs * n;
  const { geo, mat, seeds } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(new Float32Array(count), 1));
    g.setAttribute("aA", new THREE.Float32BufferAttribute(new Float32Array(count), 1));
    const m = new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: F, transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { uScale: { value: scale }, uCol: { value: new THREE.Color(color) } } });
    let s = 3; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const sd = Array.from({ length: count * 4 }, rnd);
    return { geo: g, mat: m, seeds: sd };
  }, [count, additive]);
  mat.uniforms.uScale.value = scale; mat.uniforms.uCol.value.set(color);
  const P = geo.getAttribute("position") as THREE.BufferAttribute, S = geo.getAttribute("aSize") as THREE.BufferAttribute, A = geo.getAttribute("aA") as THREE.BufferAttribute;
  let k = 0;
  emitters.forEach((e, ei) => {
    const per = e.period ?? 1.2, life = e.life ?? per * maxPuffs * 0.95, sp = e.spread ?? 0.25, sz = e.size ?? 1, w = e.weight ?? 1;
    const ph = e.phase ?? (seeds[ei * 7 % seeds.length] * per);
    const last = Math.floor((t + ph) / per);
    for (let p = 0; p < maxPuffs; p++) {
      const birth = (last - p) * per - ph, age = t - birth;
      for (let j = 0; j < n; j++, k++) {
        const r0 = seeds[(k * 4) % seeds.length], r1 = seeds[(k * 4 + 1) % seeds.length], r2 = seeds[(k * 4 + 2) % seeds.length], r3 = seeds[(k * 4 + 3) % seeds.length];
        if (age < 0 || age > life) { P.setXYZ(k, 0, -999, 0); A.setX(k, 0); S.setX(k, 0); continue; }
        const u = age / life, go = 1 - Math.pow(1 - Math.min(1, age / (life * 0.6)), 2); // decelerating travel
        const jx = (r0 - 0.5) * sp * (0.3 + u), jy = (r1 - 0.5) * sp * (0.3 + u), jz = (r2 - 0.5) * sp * (0.3 + u);
        P.setXYZ(k, e.pos[0] + e.dir[0] * go * (0.7 + 0.6 * r3) + jx, e.pos[1] + e.dir[1] * go * (0.7 + 0.6 * r3) + jy + u * 0.15 * sp, e.pos[2] + e.dir[2] * go * (0.7 + 0.6 * r3) + jz);
        S.setX(k, sz * (0.25 + 1.1 * Math.sqrt(u)) * (0.6 + 0.8 * r1));
        A.setX(k, opacity * w * Math.min(1, age / 0.12) * Math.pow(1 - u, 1.6));
      }
    }
  });
  P.needsUpdate = S.needsUpdate = A.needsUpdate = true;
  return <points geometry={geo} material={mat} frustumCulled={false} />;
};
