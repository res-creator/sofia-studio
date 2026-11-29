import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { random } from "remotion";
import { MICRO } from "../theme";
import { BACKDROP_FRAG, BACKDROP_VERT, BOKEH_FRAG, BOKEH_VERT, CELL_FRAG, MEMBRANE_FRAG, MEMBRANE_VERT, SPERM_VERT } from "./shaders";

/**
 * MICRO WORLD kit (three.js, frame-driven; put inside <ThreeCanvas> with <CameraRig/>).
 * Units: 1 unit ≈ 10 µm (head ≈ 0.5 = 5 µm, whole cell ≈ 5.5 = 55 µm ≈ 0.05 mm, as narrated).
 *   <MicroBackdrop t/>                 deep-teal fluid, caustics, light shafts (screen-space, drawn first)
 *   <SpermSwarm swarm t fade hi/>      instanced swimming cells (GPU tail wave); state shared with 2D overlays via swarmPos()
 *   <Sperm t pos dir/>                 single hero cell, high-res geometry, same shader
 *   <Bokeh t focus/>                   floating particles with real defocus (circle of confusion from the focus distance)
 *   <Membrane r/>, <Morula/>           translucent spheres: egg membrane, early embryo (ball of cells)
 * DOF: in-focus layer sharp; far swarm in a second <ThreeCanvas> with CSS blur (see MicroLayers in the cold open).
 */
const col = (h: string) => new THREE.Color(h);

export function spermGeometry(detail: "hero" | "swarm" = "swarm") {
  const hi = detail === "hero";
  const head = new THREE.SphereGeometry(1, hi ? 48 : 14, hi ? 32 : 10);
  const pa = head.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pa.count; i++) {
    let x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
    const taper = 1 - 0.22 * Math.max(0, x); // slightly narrower towards the front (paddle shape)
    pa.setXYZ(i, x * 0.27, y * 0.16 * taper, z * 0.095 * taper);
  }
  head.computeVertexNormals();
  const midG = new THREE.CylinderGeometry(hi ? 0.045 : 0.06, hi ? 0.034 : 0.045, 0.55, hi ? 16 : 6, hi ? 12 : 3, true);
  midG.rotateZ(Math.PI / 2); midG.translate(-0.5, 0, 0);
  const tailG = new THREE.CylinderGeometry(hi ? 0.034 : 0.05, hi ? 0.008 : 0.016, 4.75, hi ? 10 : 4, hi ? 160 : 44, true);
  tailG.rotateZ(Math.PI / 2); tailG.translate(-0.77 - 4.75 / 2, 0, 0);
  const g = mergeGeometries([head.toNonIndexed(), midG.toNonIndexed(), tailG.toNonIndexed()])!;
  g.computeBoundingSphere(); g.boundingSphere!.radius = 8;
  return g;
}

export function spermMaterial(opts: { core?: string; rim?: string; warm?: string; hi?: string; opacity?: number; amp?: number; freq?: number } = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: SPERM_VERT, fragmentShader: CELL_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 }, uFreq: { value: opts.freq ?? 9 }, uAmp: { value: opts.amp ?? 0.42 },
      uCore: { value: col(opts.core ?? MICRO.core) }, uRim: { value: col(opts.rim ?? MICRO.rim) }, uWarm: { value: col(opts.warm ?? MICRO.amber) },
      uHiCol: { value: col(opts.hi ?? "#E9F57A") }, uOpacity: { value: opts.opacity ?? 1 },
      uFog: { value: col(MICRO.haze) }, uFogR: { value: new THREE.Vector2(25, 170) },
    },
  });
}

export type Swarm = { n: number; base: Float32Array; dir: Float32Array; speed: Float32Array; phase: Float32Array; scale: Float32Array; roll: Float32Array; box: [number, number] };
/** Deterministic swarm: n cells in a box (x span box[0]..box[1], y ±ySpan, z zRange), swimming along `heading` with spread. */
export function makeSwarm(n: number, seed: string, o: { x?: [number, number]; y?: number; z?: [number, number]; heading?: [number, number, number]; spread?: number; speed?: [number, number] } = {}): Swarm {
  const [x0, x1] = o.x ?? [-30, 30], ys = o.y ?? 12, [z0, z1] = o.z ?? [-30, 6], hd = new THREE.Vector3(...(o.heading ?? [1, 0.1, 0])).normalize();
  const sp = o.spread ?? 0.35, [v0, v1] = o.speed ?? [1.2, 2.4];
  const s: Swarm = { n, base: new Float32Array(n * 3), dir: new Float32Array(n * 3), speed: new Float32Array(n), phase: new Float32Array(n), scale: new Float32Array(n), roll: new Float32Array(n), box: [x0, x1] };
  for (let i = 0; i < n; i++) {
    const r = (k: string) => random(`${seed}${k}${i}`);
    s.base.set([x0 + r("x") * (x1 - x0), (r("y") * 2 - 1) * ys, z0 + r("z") * (z1 - z0)], i * 3);
    const d = new THREE.Vector3(hd.x + (r("dx") * 2 - 1) * sp, hd.y + (r("dy") * 2 - 1) * sp, hd.z + (r("dz") * 2 - 1) * sp * 0.6).normalize();
    s.dir.set([d.x, d.y, d.z], i * 3);
    s.speed[i] = v0 + r("v") * (v1 - v0); s.phase[i] = r("p") * 6.283; s.scale[i] = 0.85 + r("s") * 0.3; s.roll[i] = r("r") * 6.283;
  }
  return s;
}
/** Position of swarm cell i at time t (s): base + dir·speed·t, wrapped in x so the swarm never runs out. */
export function swarmPos(s: Swarm, i: number, t: number): [number, number, number] {
  const [x0, x1] = s.box, L = x1 - x0;
  let x = s.base[i * 3] + s.dir[i * 3] * s.speed[i] * t;
  x = x0 + ((((x - x0) % L) + L) % L);
  return [x, s.base[i * 3 + 1] + s.dir[i * 3 + 1] * s.speed[i] * t, s.base[i * 3 + 2] + s.dir[i * 3 + 2] * s.speed[i] * t];
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _X = new THREE.Vector3(1, 0, 0);
export const SpermSwarm: React.FC<{
  swarm: Swarm; t: number; fade?: (i: number) => number; hi?: (i: number) => number; detail?: "hero" | "swarm"; scale?: number; opacity?: number;
  only?: (i: number) => boolean; core?: string; rim?: string;
}> = ({ swarm, t, fade, hi, detail = "swarm", scale = 1, opacity = 1, only, core, rim }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => {
    const g = spermGeometry(detail);
    const ig = new THREE.InstancedBufferGeometry(); ig.index = g.index;
    for (const k of Object.keys(g.attributes)) ig.setAttribute(k, g.attributes[k]);
    ig.setAttribute("aPhase", new THREE.InstancedBufferAttribute(new Float32Array(swarm.phase), 1));
    ig.setAttribute("aFade", new THREE.InstancedBufferAttribute(new Float32Array(swarm.n).fill(1), 1));
    ig.setAttribute("aHi", new THREE.InstancedBufferAttribute(new Float32Array(swarm.n), 1));
    ig.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    return ig;
  }, [swarm, detail]);
  const mat = useMemo(() => spermMaterial({ core, rim }), [core, rim]);
  useLayoutEffect(() => {
    const m = ref.current!; mat.uniforms.uTime.value = t; mat.uniforms.uOpacity.value = opacity;
    const fa = geo.getAttribute("aFade") as THREE.InstancedBufferAttribute, ha = geo.getAttribute("aHi") as THREE.InstancedBufferAttribute;
    for (let i = 0; i < swarm.n; i++) {
      const show = only ? only(i) : true;
      const p = swarmPos(swarm, i, t);
      _v.set(swarm.dir[i * 3], swarm.dir[i * 3 + 1], swarm.dir[i * 3 + 2]);
      _q.setFromUnitVectors(_X, _v); _q2.setFromAxisAngle(_X, swarm.roll[i]); _q.multiply(_q2);
      const sc = show ? swarm.scale[i] * scale : 0;
      _m.compose(_s.set(p[0], p[1], p[2]), _q, new THREE.Vector3(sc, sc, sc));
      m.setMatrixAt(i, _m);
      fa.setX(i, fade ? fade(i) : 1); ha.setX(i, hi ? hi(i) : 0);
    }
    m.instanceMatrix.needsUpdate = true; fa.needsUpdate = true; ha.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mat, swarm.n]} frustumCulled={false} />;
};

/** Single hero cell (high-res). pos/dir in world units; `hi` 0..1 warm highlight; `scale` 1 = true size. */
export const Sperm: React.FC<{ t: number; pos: [number, number, number]; dir?: [number, number, number]; roll?: number; scale?: number; phase?: number; hi?: number; opacity?: number; freq?: number }> = ({
  t, pos, dir = [1, 0, 0], roll = 0.3, scale = 1, phase = 0, hi = 0, opacity = 1, freq = 9,
}) => {
  const sw = useMemo<Swarm>(() => ({ n: 1, base: new Float32Array(pos), dir: new Float32Array(new THREE.Vector3(...dir).normalize().toArray()), speed: new Float32Array([0]),
    phase: new Float32Array([phase]), scale: new Float32Array([1]), roll: new Float32Array([roll]), box: [-1e6, 1e6] }), [pos.join(), dir.join(), roll, phase]);
  const ref = useRef<THREE.Group>(null);
  return <group ref={ref}><SpermSwarm swarm={sw} t={t * (freq / 9)} detail="hero" scale={scale} hi={() => hi} opacity={opacity} /></group>;
};

/** Screen-space fluid backdrop (drawn first). `shift` pans the caustic pattern with the camera for parallax. */
export const MicroBackdrop: React.FC<{ t: number; shift?: [number, number]; caustic?: number; warm?: number; deep?: string; fluid?: string; haze?: string }> = ({
  t, shift = [0, 0], caustic = 1, warm = 1, deep = MICRO.deep, fluid = MICRO.fluid, haze = MICRO.haze,
}) => {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: BACKDROP_VERT, fragmentShader: BACKDROP_FRAG, depthTest: false, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uDeep: { value: col(deep) }, uFluid: { value: col(fluid) }, uHaze: { value: col(haze) }, uWarm: { value: col(MICRO.amber) },
      uShift: { value: new THREE.Vector2() }, uCaustic: { value: 1 }, uWarmAmt: { value: 1 } },
  }), [deep, fluid, haze]);
  mat.uniforms.uTime.value = t; mat.uniforms.uShift.value.set(shift[0], shift[1]); mat.uniforms.uCaustic.value = caustic; mat.uniforms.uWarmAmt.value = warm;
  return <mesh renderOrder={-10} frustumCulled={false} material={mat}><planeGeometry args={[2, 2]} /></mesh>;
};

/** Floating particles with defocus: `focus` = camera distance that is sharp, `blur` = CoC gain. */
export const Bokeh: React.FC<{ t: number; n?: number; seed?: string; box?: [number, number, number]; center?: [number, number, number]; focus: number; blur?: number; size?: number; amber?: number }> = ({
  t, n = 500, seed = "bk", box = [80, 40, 60], center = [0, 0, -10], focus, blur = 0.22, size = 1, amber = 0.18,
}) => {
  const { geo, mat } = useMemo(() => {
    const g = new THREE.BufferGeometry(); const P = new Float32Array(n * 3), S = new Float32Array(n), Cc = new Float32Array(n * 3), Sd = new Float32Array(n);
    const ca = col(MICRO.amber), cc = col("#7FE9F5"), cw = col("#DFFBFF");
    for (let i = 0; i < n; i++) {
      const r = (k: string) => random(`${seed}${k}${i}`);
      P.set([center[0] + (r("x") - 0.5) * box[0], center[1] + (r("y") - 0.5) * box[1], center[2] + (r("z") - 0.5) * box[2]], i * 3);
      S[i] = 0.4 + Math.pow(r("s"), 3) * 2.2; Sd[i] = r("d");
      const c = r("c") < amber ? ca : r("c2") < 0.3 ? cw : cc; Cc.set([c.r * 0.8, c.g * 0.8, c.b * 0.8], i * 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("aSize", new THREE.BufferAttribute(S, 1));
    g.setAttribute("aColor", new THREE.BufferAttribute(Cc, 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(Sd, 1));
    const m = new THREE.ShaderMaterial({ vertexShader: BOKEH_VERT, fragmentShader: BOKEH_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uFocus: { value: focus }, uBlur: { value: blur }, uSize: { value: size }, uTime: { value: 0 } } });
    return { geo: g, mat: m };
  }, [n, seed, box.join(), center.join()]);
  mat.uniforms.uTime.value = t; mat.uniforms.uFocus.value = focus; mat.uniforms.uBlur.value = blur; mat.uniforms.uSize.value = size;
  return <points geometry={geo} material={mat} frustumCulled={false} />;
};

export function membraneMaterial(o: { core?: string; rim?: string; warm?: string; opacity?: number; grain?: number; pow?: number; base?: number } = {}) {
  return new THREE.ShaderMaterial({ vertexShader: MEMBRANE_VERT, fragmentShader: MEMBRANE_FRAG, transparent: true, depthWrite: false,
    uniforms: { uCore: { value: col(o.core ?? MICRO.core) }, uRim: { value: col(o.rim ?? MICRO.rim) }, uWarm: { value: col(o.warm ?? MICRO.amber) },
      uOpacity: { value: o.opacity ?? 1 }, uGrain: { value: o.grain ?? 0.6 }, uTime: { value: 0 }, uPow: { value: o.pow ?? 2.2 }, uBase: { value: o.base ?? 0.16 } } });
}
/** Translucent sphere (cell, egg, zona). */
export const Membrane: React.FC<{ r: number; pos?: [number, number, number]; t?: number; core?: string; rim?: string; warm?: string; opacity?: number; grain?: number; pow?: number; seg?: number; base?: number }> = ({
  r, pos = [0, 0, 0], t = 0, core, rim, warm, opacity = 1, grain, pow, seg = 64, base,
}) => {
  const mat = useMemo(() => membraneMaterial({ core, rim, warm, grain, pow, base }), [core, rim, warm, grain, pow, base]);
  mat.uniforms.uTime.value = t; mat.uniforms.uOpacity.value = opacity;
  return <mesh position={pos} material={mat}><sphereGeometry args={[r, seg, seg / 2]} /></mesh>;
};

/** Early embryo (morula-like ball of ~16 cells inside a clear zona). Textbook-level, stylised. `wobble` animates the cells. */
export const Morula: React.FC<{ t: number; pos?: [number, number, number]; r?: number; opacity?: number; warm?: string; core?: string; rim?: string; cells?: number; seed?: string }> = ({
  t, pos = [0, 0, 0], r = 1, opacity = 1, warm = MICRO.amber, core = "#C98A52", rim = "#FFE9C8", cells = 16, seed = "mo",
}) => {
  const pts = useMemo(() => Array.from({ length: cells }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / cells), th = Math.PI * (1 + Math.sqrt(5)) * i;
    return [Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)] as [number, number, number];
  }), [cells]);
  return (
    <group position={pos} scale={r}>
      <Membrane r={1} t={t} core="#3A2A1C" rim="#FFF1D6" warm={warm} opacity={0.55 * opacity} grain={0.2} pow={3.2} />
      {pts.map((p, i) => {
        const w = 0.03 * Math.sin(t * 1.3 + i * 1.7 + random(`${seed}${i}`) * 6);
        const k = 0.5 + w;
        return <Membrane key={i} r={0.36 + 0.03 * random(`${seed}r${i}`)} pos={[p[0] * k, p[1] * k, p[2] * k]} t={t} core={core} rim={rim} warm={warm} opacity={0.95 * opacity} grain={0.7} pow={2.0} seg={40} base={0.62} />;
      })}
    </group>
  );
};
