import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { NOISE } from "../micro/shaders";
import { spermGeometry, spermMaterial } from "../micro/MicroScene";

/**
 * The egg for «ВСТРЕЧА» / «ОКНО» (micro world, warm): real proportions (1 unit ≈ 10 µm → zona outer r ≈ 6 = 120 µm egg,
 * ~20× a sperm head). Layers:
 *   zona  : thick clear fibrous shell (fresnel + 3D fbm fibres), amber key, RIPPLE (impact point + time) and HARDEN (0..1,
 *           the shell turns brighter/denser = «оболочка тут же меняется»);
 *   ooplasm: granular warm interior with a soft glowing core;
 *   corona: ~700 instanced follicle cells in a loose cloud around the zona (slow breathing).
 * Everything is a ShaderMaterial (cheap under software GL); put inside a MicroStage front/back canvas.
 */
const ZONA_VERT = /* glsl */ `
uniform vec3 uRipDir; uniform float uRipT; varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vRip;
void main(){
  vec3 p = position; vec3 dir = normalize(p);
  float ang = acos(clamp(dot(dir, normalize(uRipDir)), -1., 1.));
  float front = uRipT * 1.25;                                   // wave front angle (rad) — crosses the shell in ~2.5 s
  float w = exp(-pow((ang - front) * 5.0, 2.)) * step(0.0, uRipT) * exp(-uRipT * 0.55);
  vRip = w;
  p += dir * w * 0.22;
  vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalize(normalMatrix * normal); vV = -mv.xyz; vP = position; gl_Position = projectionMatrix * mv;
}`;
const ZONA_FRAG = /* glsl */ `
uniform vec3 uRim; uniform vec3 uWarm; uniform vec3 uCore; uniform float uOpacity; uniform float uHard; uniform float uTime; uniform vec3 uHardCol;
varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vRip;
${NOISE}
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(vV);
  float fr = pow(1. - abs(dot(N, V)), 1.6);
  float fib = fbm(vP.xy * 1.3 + vP.z * 0.9 + uTime * 0.01) * 0.6 + fbm(vP.yz * 3.1 - vP.x) * 0.4;
  vec3 col = mix(uCore * (0.6 + 0.7 * fib), uRim, fr);
  float key = pow(max(dot(N, normalize(vec3(-0.5, 0.75, 0.45))), 0.), 1.8);
  col += uWarm * key * 0.55;
  col = mix(col, uHardCol * (0.8 + 0.4 * fib), uHard * (0.35 + 0.5 * fr));
  col += vec3(1., 0.95, 0.75) * vRip * 1.4;
  float a = (0.10 + 0.75 * fr + 0.12 * fib) * (1. + uHard * 0.6) + vRip * 0.6;
  gl_FragColor = vec4(col, clamp(a * uOpacity, 0., 1.));
}`;
const PLASM_FRAG = /* glsl */ `
uniform vec3 uWarm; uniform vec3 uCore; uniform float uOpacity; uniform float uTime; uniform float uGlow;
varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vRip;
${NOISE}
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(vV);
  float ndv = abs(dot(N, V)); float fr = pow(1. - ndv, 2.);
  float g = fbm(vP.xy * 2.4 + vP.z * 1.7 + uTime * 0.03); float g2 = fbm(vP.yz * 7. + vP.x * 3.);
  vec3 col = uCore * (0.55 + 0.8 * g) + uWarm * pow(ndv, 3.) * uGlow * (0.6 + 0.6 * g2);   // glowing heart seen through
  float lam = max(dot(N, normalize(vec3(-0.5, 0.75, 0.45))), 0.);
  col *= 0.55 + 0.75 * lam; col += uWarm * fr * 0.25;
  float a = (0.55 + 0.35 * g2) * uOpacity;
  gl_FragColor = vec4(col, clamp(a, 0., 1.));
}`;
const CORONA_VERT = /* glsl */ `
uniform float uTime; attribute float aSeed; varying vec3 vN; varying vec3 vV; varying float vSeed;
void main(){
  vec3 p = position * (1. + 0.06 * sin(uTime * 0.8 + aSeed * 20.));
  vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.); vec4 mv = viewMatrix * wp;
  vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = -mv.xyz; vSeed = aSeed; gl_Position = projectionMatrix * mv;
}`;
const CORONA_FRAG = /* glsl */ `
uniform vec3 uRim; uniform vec3 uCore; uniform vec3 uWarm; uniform float uOpacity; varying vec3 vN; varying vec3 vV; varying float vSeed;
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(vV); float fr = pow(1. - abs(dot(N, V)), 2.2);
  float lam = max(dot(N, normalize(vec3(-0.5, 0.75, 0.45))), 0.);
  vec3 col = mix(uCore * (0.45 + 0.9 * lam), uRim * (0.6 + 0.4 * lam), fr * 0.7) + uWarm * pow(lam, 2.) * 0.35;
  gl_FragColor = vec4(col, clamp((0.62 + 0.3 * fr) * uOpacity * (0.75 + 0.25 * vSeed), 0., 1.));
}`;
const c = (h: string) => new THREE.Color(h);

export const Egg: React.FC<{
  t: number; pos?: [number, number, number]; r?: number; ripDir?: [number, number, number]; ripT?: number; hard?: number; opacity?: number;
  corona?: number; glow?: number; rot?: number;
}> = ({ t, pos = [0, 0, 0], r = 6, ripDir = [-1, 0, 0], ripT = -1, hard = 0, opacity = 1, corona = 1, glow = 1, rot = 0 }) => {
  const zona = useMemo(() => new THREE.ShaderMaterial({ vertexShader: ZONA_VERT, fragmentShader: ZONA_FRAG, transparent: true, depthWrite: false,
    uniforms: { uRim: { value: c("#FFF0D2") }, uWarm: { value: c("#FFB547") }, uCore: { value: c("#3B4A44") }, uOpacity: { value: 1 }, uHard: { value: 0 },
      uTime: { value: 0 }, uHardCol: { value: c("#F7E7B0") }, uRipDir: { value: new THREE.Vector3(-1, 0, 0) }, uRipT: { value: -1 } } }), []);
  const plasm = useMemo(() => new THREE.ShaderMaterial({ vertexShader: ZONA_VERT, fragmentShader: PLASM_FRAG, transparent: true, depthWrite: false,
    uniforms: { uWarm: { value: c("#FFB547") }, uCore: { value: c("#6E4A26") }, uOpacity: { value: 1 }, uTime: { value: 0 }, uGlow: { value: 1 },
      uRipDir: { value: new THREE.Vector3(-1, 0, 0) }, uRipT: { value: -1 } } }), []);
  zona.uniforms.uTime.value = t; zona.uniforms.uHard.value = hard; zona.uniforms.uOpacity.value = opacity;
  zona.uniforms.uRipDir.value.set(...ripDir); zona.uniforms.uRipT.value = ripT;
  plasm.uniforms.uTime.value = t; plasm.uniforms.uOpacity.value = opacity; plasm.uniforms.uGlow.value = glow;
  return (
    <group position={pos} rotation={[0, rot, 0]}>
      <mesh material={plasm} renderOrder={1}><sphereGeometry args={[r * 0.8, 96, 64]} /></mesh>
      <mesh material={zona} renderOrder={2}><sphereGeometry args={[r, 128, 96]} /></mesh>
      {corona > 0 && <Corona t={t} r={r} opacity={opacity * corona} />}
    </group>
  );
};

const Corona: React.FC<{ t: number; r: number; opacity: number; n?: number }> = ({ t, r, opacity, n = 1300 }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const { geo, mat } = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1, 2);
    const ig = new THREE.InstancedBufferGeometry(); ig.index = g.index; for (const k of Object.keys(g.attributes)) ig.setAttribute(k, g.attributes[k]);
    ig.setAttribute("aSeed", new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, i) => random(`cs${i}`))), 1));
    ig.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
    const m = new THREE.ShaderMaterial({ vertexShader: CORONA_VERT, fragmentShader: CORONA_FRAG, transparent: true, depthWrite: false,
      uniforms: { uRim: { value: c("#FFE9C4") }, uCore: { value: c("#9C7447") }, uWarm: { value: c("#FFB547") }, uOpacity: { value: 1 }, uTime: { value: 0 } } });
    return { geo: ig, mat: m };
  }, [n]);
  mat.uniforms.uTime.value = t; mat.uniforms.uOpacity.value = opacity;
  useLayoutEffect(() => {
    const m = ref.current!; const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const R = (k: string) => random(`co${k}${i}`);
      const u = R("u") * 2 - 1, th = R("t") * Math.PI * 2, rr = r * (1.03 + 0.3 * Math.pow(R("r"), 2.2));
      const sq = Math.sqrt(1 - u * u);
      p.set(sq * Math.cos(th) * rr, u * rr, sq * Math.sin(th) * rr);
      p.multiplyScalar(1 + 0.012 * Math.sin(t * 0.5 + i));
      const sc = 0.17 + 0.17 * R("s"); s.set(sc * 1.3, sc, sc * 0.95);
      q.setFromEuler(new THREE.Euler(R("a") * 6, R("b") * 6, 0));
      M.compose(p, q, s); m.setMatrixAt(i, M);
    }
    m.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mat, n]} frustumCulled={false} renderOrder={3} />;
};

/**
 * A handful of individually-driven swimming cells (one InstancedMesh, geometry built once):
 *   cell(i, t) → { p, d, fade?, hi? } gives position, heading, fade and lime highlight for cell i at time t.
 */
export const Cells: React.FC<{ n: number; t: number; cell: (i: number) => { p: [number, number, number]; d: [number, number, number]; fade?: number; hi?: number; freq?: number };
  detail?: "hero" | "swarm"; opacity?: number; seed?: string }> = ({ n, t, cell, detail = "hero", opacity = 1, seed = "cl" }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const { geo, mat } = useMemo(() => {
    const g = spermGeometry(detail);
    const ig = new THREE.InstancedBufferGeometry(); ig.index = g.index; for (const k of Object.keys(g.attributes)) ig.setAttribute(k, g.attributes[k]);
    ig.setAttribute("aPhase", new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, i) => random(`${seed}p${i}`) * 6.28)), 1));
    ig.setAttribute("aFade", new THREE.InstancedBufferAttribute(new Float32Array(n).fill(1), 1));
    ig.setAttribute("aHi", new THREE.InstancedBufferAttribute(new Float32Array(n), 1));
    ig.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    return { geo: ig, mat: spermMaterial() };
  }, [n, detail, seed]);
  useLayoutEffect(() => {
    const m = ref.current!; mat.uniforms.uTime.value = t; mat.uniforms.uOpacity.value = opacity;
    const fa = geo.getAttribute("aFade") as THREE.InstancedBufferAttribute, ha = geo.getAttribute("aHi") as THREE.InstancedBufferAttribute;
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const c0 = cell(i);
      v.set(...c0.d).normalize(); q.setFromUnitVectors(X, v); q2.setFromAxisAngle(X, random(`${seed}r${i}`) * 6.28); q.multiply(q2);
      M.compose(new THREE.Vector3(...c0.p), q, new THREE.Vector3(1, 1, 1)); m.setMatrixAt(i, M);
      fa.setX(i, c0.fade ?? 1); ha.setX(i, c0.hi ?? 0);
    }
    m.instanceMatrix.needsUpdate = true; fa.needsUpdate = true; ha.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mat, n]} frustumCulled={false} renderOrder={4} />;
};
