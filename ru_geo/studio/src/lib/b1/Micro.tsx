import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { spermMaterial } from "../micro/MicroScene";
import { MICRO } from "../theme";
import { NOISE } from "../micro/shaders";

/**
 * Micro-world additions for c1/c2 (builder b1): exploded hero cell (product-teardown), instanced fibre mesh («слизь как сито»),
 * ribbed tube (the narrow passage), all in the same translucent fresnel language as the shared kit.
 * Units like the shared kit: 1 unit ≈ 10 µm.
 */
type Part = "head" | "mid" | "tail";
function partGeometry(part: Part) {
  if (part === "head") {
    const head = new THREE.SphereGeometry(1, 48, 32);
    const pa = head.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), taper = 1 - 0.22 * Math.max(0, x);
      pa.setXYZ(i, x * 0.27, y * 0.16 * taper, z * 0.095 * taper);
    }
    head.computeVertexNormals(); return head.toNonIndexed();
  }
  if (part === "mid") {
    const g = new THREE.CylinderGeometry(0.05, 0.036, 0.55, 18, 12, true); g.rotateZ(Math.PI / 2); g.translate(-0.5, 0, 0);
    // mitochondrial sheath: helical ridges
    const pa = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), a = Math.atan2(z, y), k = 1 + 0.07 * Math.sin(a + x * 90);
      pa.setXYZ(i, x, y * k, z * k);
    }
    g.computeVertexNormals(); return g.toNonIndexed();
  }
  const t = new THREE.CylinderGeometry(0.034, 0.008, 4.75, 10, 160, true); t.rotateZ(Math.PI / 2); t.translate(-0.77 - 4.75 / 2, 0, 0);
  return t.toNonIndexed();
}
function single(g: THREE.BufferGeometry) {
  const ig = new THREE.InstancedBufferGeometry();
  for (const k of Object.keys(g.attributes)) ig.setAttribute(k, g.attributes[k]);
  ig.setAttribute("aPhase", new THREE.InstancedBufferAttribute(new Float32Array([0]), 1));
  ig.setAttribute("aFade", new THREE.InstancedBufferAttribute(new Float32Array([1]), 1));
  ig.setAttribute("aHi", new THREE.InstancedBufferAttribute(new Float32Array([0]), 1));
  ig.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  return ig;
}
const _X = new THREE.Vector3(1, 0, 0);
/** Hero cell split into head / midpiece / tail along its own axis by `explode` (units); `hi` per part (lime highlight). */
export const ExplodedSperm: React.FC<{ t: number; pos: [number, number, number]; dir?: [number, number, number]; roll?: number; explode?: number; hi?: [number, number, number]; amp?: number; opacity?: number }> = ({
  t, pos, dir = [1, 0, 0], roll = 0.3, explode = 0, hi = [0, 0, 0], amp = 0.42, opacity = 1,
}) => {
  const geos = useMemo(() => (["head", "mid", "tail"] as Part[]).map((p) => single(partGeometry(p))), []);
  const mats = useMemo(() => [0, 1, 2].map(() => spermMaterial({})), []);
  const refs = [useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null)];
  useLayoutEffect(() => {
    const q = new THREE.Quaternion().setFromUnitVectors(_X, new THREE.Vector3(...dir).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(_X, roll));
    const offs = [0.9 * explode, 0, -0.9 * explode];
    refs.forEach((r, i) => {
      const m = r.current!; const mat = mats[i];
      mat.uniforms.uTime.value = t * 9 / 9; mat.uniforms.uAmp.value = amp; mat.uniforms.uOpacity.value = opacity;
      const o = new THREE.Vector3(offs[i], 0, 0).applyQuaternion(q);
      m.setMatrixAt(0, new THREE.Matrix4().compose(new THREE.Vector3(pos[0] + o.x, pos[1] + o.y, pos[2] + o.z), q, new THREE.Vector3(1, 1, 1)));
      m.instanceMatrix.needsUpdate = true;
      const ha = geos[i].getAttribute("aHi") as THREE.InstancedBufferAttribute; ha.setX(0, hi[i]); ha.needsUpdate = true;
    });
  });
  return <>{geos.map((g, i) => <instancedMesh key={i} ref={refs[i]} args={[g, mats[i], 1]} frustumCulled={false} />)}</>;
};
/** world position of a part centre (for 2D callouts) */
export function partCenter(part: Part, pos: [number, number, number], dir: [number, number, number], explode: number): [number, number, number] {
  const d = new THREE.Vector3(...dir).normalize();
  const x = part === "head" ? 0.9 * explode : part === "mid" ? -0.5 : -0.9 * explode - 3.1;
  return [pos[0] + d.x * x, pos[1] + d.y * x, pos[2] + d.z * x];
}

// ---------- instanced translucent fibres / rings (fresnel, fog), works with instanceMatrix ----------
const FIB_VERT = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vD;
void main(){ vec4 wp = modelMatrix * instanceMatrix * vec4(position,1.); vec4 mv = viewMatrix * wp;
  vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = -mv.xyz; vP = wp.xyz; vD = -mv.z; gl_Position = projectionMatrix * mv; }`;
const FIB_FRAG = /* glsl */ `
uniform vec3 uCore; uniform vec3 uRim; uniform vec3 uWarm; uniform float uOpacity; uniform vec3 uFog; uniform vec2 uFogR; uniform float uTime;
varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vD;
${NOISE}
void main(){ vec3 N = normalize(vN), V = normalize(vV); float fr = pow(1. - abs(dot(N, V)), 2.0);
  float g = fbm(vP.xy * 1.3 + vP.z * 0.7 + uTime * 0.03);
  vec3 col = mix(uCore * (0.7 + 0.6 * g), uRim, fr) + uWarm * pow(max(N.y, 0.), 3.) * 0.3;
  float fog = smoothstep(uFogR.x, uFogR.y, vD);
  col = mix(col, uFog, fog * 0.8);
  float a = (0.18 + 0.75 * fr + 0.1 * g) * uOpacity * (1. - 0.6 * fog);
  gl_FragColor = vec4(col, clamp(a, 0., 1.)); }`;
export function fiberMaterial(o: { core?: string; rim?: string; warm?: string; fog?: string; fogR?: [number, number]; opacity?: number } = {}) {
  return new THREE.ShaderMaterial({ vertexShader: FIB_VERT, fragmentShader: FIB_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uCore: { value: new THREE.Color(o.core ?? "#1d6f78") }, uRim: { value: new THREE.Color(o.rim ?? MICRO.rim) }, uWarm: { value: new THREE.Color(o.warm ?? MICRO.amber) },
      uOpacity: { value: o.opacity ?? 1 }, uFog: { value: new THREE.Color(o.fog ?? MICRO.haze) }, uFogR: { value: new THREE.Vector2(...(o.fogR ?? [20, 120])) }, uTime: { value: 0 } } });
}

/** «Сито»: a slab of long tangled fibres (instanced bent tubes) around z≈0, spanning x/y; sway with time. */
export const FiberMesh: React.FC<{ t: number; n?: number; seed?: string; box?: [number, number, number]; center?: [number, number, number]; r?: number; core?: string; rim?: string; opacity?: number; fogR?: [number, number] }> = ({
  t, n = 140, seed = "fb", box = [40, 22, 8], center = [0, 0, 0], r = 0.09, core, rim, opacity = 1, fogR,
}) => {
  const geo = useMemo(() => {
    // one gently S-bent tube, length 1 along x (scaled per instance)
    const pts = Array.from({ length: 9 }, (_, i) => new THREE.Vector3(i / 8 - 0.5, 0.07 * Math.sin(i * 1.4), 0.06 * Math.cos(i * 1.9)));
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, r / 12, 8, false);
    return g;
  }, [r]);
  const mat = useMemo(() => fiberMaterial({ core, rim, opacity, fogR }), [core, rim, opacity, fogR?.join()]);
  const ref = useRef<THREE.InstancedMesh>(null);
  const inst = useMemo(() => Array.from({ length: n }, (_, i) => {
    const rr = (k: string) => random(`${seed}${k}${i}`);
    return { p: [center[0] + (rr("x") - 0.5) * box[0], center[1] + (rr("y") - 0.5) * box[1], center[2] + (rr("z") - 0.5) * box[2]] as [number, number, number],
      e: new THREE.Euler(rr("a") * Math.PI, rr("b") * Math.PI, rr("c") * Math.PI), L: 6 + rr("L") * 16, th: r * (0.6 + rr("t") * 0.9), ph: rr("p") * 6 };
  }), [n, seed, box.join(), center.join(), r]);
  useLayoutEffect(() => {
    const m = ref.current!; mat.uniforms.uTime.value = t;
    inst.forEach((s, i) => {
      const e = new THREE.Euler(s.e.x + 0.04 * Math.sin(t * 0.6 + s.ph), s.e.y + 0.03 * Math.cos(t * 0.5 + s.ph), s.e.z);
      m.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(...s.p), new THREE.Quaternion().setFromEuler(e), new THREE.Vector3(s.L, s.L, s.L).multiplyScalar(0.6 + 0.8 * (s.th / r) * 0.5)));
    });
    m.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mat, n]} frustumCulled={false} />;
};

/** Ribbed tube (the narrow passage) along −z from z0, radius R: folded wall rings + longitudinal folds, viewed from inside. */
export const RibbedTube: React.FC<{ t: number; R?: number; len?: number; z0?: number; rings?: number; core?: string; rim?: string; opacity?: number; fogR?: [number, number]; bend?: number }> = ({
  t, R = 6, len = 120, z0 = 20, rings = 46, core = "#2a6d72", rim = "#bff6ff", opacity = 1, fogR = [10, 90], bend = 0.004,
}) => {
  const ringGeo = useMemo(() => new THREE.TorusGeometry(1, 0.32, 16, 72), []);
  const foldGeo = useMemo(() => { const g = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true); g.rotateX(Math.PI / 2); return g; }, []);
  const mat = useMemo(() => fiberMaterial({ core, rim, fogR, opacity: 0.42 * opacity }), [core, rim, fogR.join(), opacity]);
  const mat2 = useMemo(() => fiberMaterial({ core, rim, fogR, opacity: 0.5 * opacity }), [core, rim, fogR.join(), opacity]);
  const r1 = useRef<THREE.InstancedMesh>(null), r2 = useRef<THREE.InstancedMesh>(null);
  const nf = 14;
  const cx = (z: number) => bend * (z - z0) * (z - z0);
  useLayoutEffect(() => {
    mat.uniforms.uTime.value = t; mat2.uniforms.uTime.value = t;
    for (let i = 0; i < rings; i++) {
      const z = z0 - (i * len) / rings, w = 1 + 0.06 * Math.sin(i * 1.7 + t * 0.8);
      r1.current!.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(cx(z), 0, z), new THREE.Quaternion(), new THREE.Vector3(R * w, R * w * 0.92, R * 0.9)));
    }
    r1.current!.instanceMatrix.needsUpdate = true;
    for (let j = 0; j < nf; j++) {
      const a = (j / nf) * Math.PI * 2 + 0.2 * random(`rf${j}`);
      const zc = z0 - len / 2;
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan(2 * bend * (zc - z0)) , 0));
      r2.current!.setMatrixAt(j, new THREE.Matrix4().compose(new THREE.Vector3(cx(zc) + Math.cos(a) * R * 0.97, Math.sin(a) * R * 0.92, zc), q, new THREE.Vector3(0.45, 0.45, len)));
    }
    r2.current!.instanceMatrix.needsUpdate = true;
  });
  return (<>
    <instancedMesh ref={r1} args={[ringGeo, mat, rings]} frustumCulled={false} />
    <instancedMesh ref={r2} args={[foldGeo, mat2, nf]} frustumCulled={false} />
  </>);
};

/** Big soft wall of folded tissue (stacked translucent blobs) for the «приют» shot: lies along y=y0 under the cells. */
export const FoldWall: React.FC<{ t: number; y0?: number; span?: [number, number]; z?: [number, number]; n?: number; seed?: string; core?: string; rim?: string; warm?: string }> = ({
  t, y0 = -2, span = [-30, 30], z = [-14, 2], n = 40, seed = "fw", core = "#3c5f5c", rim = "#ffe2b8", warm = MICRO.amber,
}) => {
  const geo = useMemo(() => new THREE.SphereGeometry(1, 40, 24), []);
  const mat = useMemo(() => fiberMaterial({ core, rim, warm, fogR: [12, 80], opacity: 0.55 }), [core, rim, warm]);
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    mat.uniforms.uTime.value = t;
    for (let i = 0; i < n; i++) {
      const rr = (k: string) => random(`${seed}${k}${i}`);
      const x = span[0] + (span[1] - span[0]) * (i / n) + (rr("x") - 0.5) * 3, zz = z[0] + rr("z") * (z[1] - z[0]);
      const s = 1.3 + rr("s") * 1.6, br = 1 + 0.02 * Math.sin(t * 0.7 + i);
      ref.current!.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, y0 - s * 0.55, zz), new THREE.Quaternion(), new THREE.Vector3(s * 1.7 * br, s * 0.55 * br, s * 0.9 * br)));
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mat, n]} frustumCulled={false} />;
};

export const mergeG = mergeGeometries;
