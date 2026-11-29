// c5_month physical props: tape-measure blade (printed % scale), PBR dice with real pips, bent copper wire curve, wooden table,
// felt, and the CC0 Poly Haven models (tape measure housing, vintage microscope). All units ~ metres-ish, y up.
import { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { normalise, useGltf, useTex } from "./assets";

// ---------------------------------------------------------------- surfaces
export const WoodTable: React.FC<{ size?: [number, number]; repeat?: [number, number]; y?: number; tint?: string }> = ({ size = [60, 40], repeat = [5, 3.3], y = 0, tint = "#ffffff" }) => {
  const map = useTex("c5/tex/wood_table_worn_diff_1k.jpg", { repeat });
  const nor = useTex("c5/tex/wood_table_worn_nor_1k.jpg", { srgb: false, repeat });
  const rough = useTex("c5/tex/wood_table_worn_rough_1k.jpg", { srgb: false, repeat });
  if (!map || !nor || !rough) return null;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial map={map} normalMap={nor} roughnessMap={rough} color={tint} normalScale={new THREE.Vector2(0.8, 0.8)} />
    </mesh>
  );
};
/** Casino felt: procedural fibre noise (canvas) as colour + bump, deep teal. */
function feltCanvas(color: string) {
  const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d")!;
  g.fillStyle = color; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 60000; i++) {
    const x = Math.random() * 1024, y = Math.random() * 1024, l = 2 + Math.random() * 6, a = Math.random() * Math.PI;
    g.strokeStyle = Math.random() < 0.5 ? `rgba(255,255,255,${0.02 + Math.random() * 0.05})` : `rgba(0,0,0,${0.04 + Math.random() * 0.08})`;
    g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  return c;
}
export const Felt: React.FC<{ size?: [number, number]; repeat?: [number, number]; color?: string }> = ({ size = [80, 60], repeat = [16, 12], color = "#1F4A50" }) => {
  const { map, bump } = useMemo(() => {
    const cv = feltCanvas(color);
    const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(...repeat); map.anisotropy = 8;
    const bump = new THREE.CanvasTexture(cv); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(...repeat);
    return { map, bump };
  }, [color, repeat.join()]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial map={map} bumpMap={bump} bumpScale={1.5} roughness={0.97} />
    </mesh>
  );
};

// ---------------------------------------------------------------- tape measure
/** Printed blade texture: yellow lacquer, black mm-style ticks; 0…100 % along the length. */
function bladeTexture() {
  const c = document.createElement("canvas"); c.width = 8192; c.height = 256; const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 0, 256); grd.addColorStop(0, "#C9A20F"); grd.addColorStop(0.18, "#F2CE2A"); grd.addColorStop(0.82, "#EFC820"); grd.addColorStop(1, "#B8920C");
  g.fillStyle = grd; g.fillRect(0, 0, c.width, c.height);
  const X = (p: number) => 40 + (p / 100) * (c.width - 80);
  g.fillStyle = "#111";
  for (let p = 0; p <= 100; p += 0.5) {
    const major = p % 10 === 0, mid = p % 5 === 0, unit = p % 1 === 0;
    const h = major ? 120 : mid ? 84 : unit ? 56 : 30;
    g.fillRect(X(p) - (major ? 4 : 2), 0, major ? 8 : 4, h);
  }
  g.font = "800 92px Montserrat, sans-serif"; g.textBaseline = "alphabetic"; g.textAlign = "left";
  for (let p = 10; p <= 100; p += 10) g.fillText(`${p}%`, X(p) + 14, 220);
  g.font = "800 60px Montserrat, sans-serif"; g.fillStyle = "#3a2c05"; g.fillText("ШАНС ЗА ЦИКЛ", X(1.2), 222);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
/** Blade lying on the table along +x from `x0` (the 0 % tip, with the hook) for `len` units; slightly concave cross-section. */
export const TapeBlade: React.FC<{ x0: number; len: number; visible: number; width?: number }> = ({ x0, len, visible, width = 0.42 }) => {
  const { geo, mat, hook } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, width, 1, 8); geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setY(i, 0.018 * (z / (width / 2)) ** 2); }
    geo.translate(0.5, 0.012, 0); geo.computeVertexNormals();
    const mat = new THREE.MeshPhysicalMaterial({ map: bladeTexture(), roughness: 0.32, metalness: 0.15, clearcoat: 0.8, clearcoatRoughness: 0.15, side: THREE.DoubleSide });
    const hook = new THREE.MeshStandardMaterial({ color: "#B8BCC2", metalness: 1, roughness: 0.25 });
    return { geo, mat, hook };
  }, [width]);
  // show [0, visible] of the printed scale, the rest is inside the housing
  mat.map!.repeat.set(visible, 1); mat.map!.offset.set(0, 0);
  return (
    <group position={[x0, 0, 0]}>
      <mesh geometry={geo} material={mat} scale={[len * visible, 1, 1]} castShadow receiveShadow />
      <mesh position={[-0.02, 0.07, 0]} material={hook} castShadow><boxGeometry args={[0.035, 0.14, width * 1.02]} /></mesh>
    </group>
  );
};
export const TapeHousing: React.FC<{ size?: number }> = ({ size = 1.4 }) => {
  const g = useGltf("c5/models/measuring_tape_01/measuring_tape_01.gltf");
  const obj = useMemo(() => { if (!g) return null; normalise(g, size); return g; }, [g, size]);
  return obj ? <primitive object={obj} /> : null;
};
export const Microscope: React.FC<{ size?: number }> = ({ size = 3 }) => {
  const g = useGltf("c5/models/vintage_microscope/vintage_microscope.gltf");
  const obj = useMemo(() => { if (!g) return null; normalise(g, size); return g; }, [g, size]);
  return obj ? <primitive object={obj} /> : null;
};

// ---------------------------------------------------------------- dice
// face normals → values (opposite faces sum to 7)
const FACES: { n: [number, number, number]; v: number }[] = [
  { n: [0, 1, 0], v: 1 }, { n: [0, -1, 0], v: 6 }, { n: [1, 0, 0], v: 2 }, { n: [-1, 0, 0], v: 5 }, { n: [0, 0, 1], v: 3 }, { n: [0, 0, -1], v: 4 },
];
const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};
/** local pip transforms of one unit die (size 1) */
const PIP_MATS = (() => {
  const out: THREE.Matrix4[] = [];
  for (const f of FACES) {
    const n = new THREE.Vector3(...f.n);
    const u = Math.abs(n.y) > 0.5 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const v = new THREE.Vector3().crossVectors(n, u);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    for (const [a, b] of PIPS[f.v]) {
      const p = n.clone().multiplyScalar(0.493).addScaledVector(u, a * 0.25).addScaledVector(v, b * 0.25);
      out.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 0.32, 1)));
    }
  }
  return out;
})();
/** quaternion that puts value `v` on top, then yaws by `yaw` */
export function dieRest(v: number, yaw = 0) {
  const f = FACES.find((x) => x.v === v)!;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...f.n), new THREE.Vector3(0, 1, 0));
  return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw).multiply(q);
}
export type DieT = { pos: [number, number, number]; q: THREE.Quaternion; scale?: number };
/** Many dice in two instanced draws (bodies + pips). Ivory clear-coated plastic, dark inset pips. */
export const Dice: React.FC<{ dice: DieT[]; color?: string }> = ({ dice, color = "#F3ECDD" }) => {
  const { body, pips, bodyMat, pipMat } = useMemo(() => {
    const bodyGeo = new RoundedBoxGeometry(1, 1, 1, 5, 0.12);
    const bodyMat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.12, sheen: 0.2 });
    const pipMat = new THREE.MeshStandardMaterial({ color: "#16130F", roughness: 0.45 });
    const body = new THREE.InstancedMesh(bodyGeo, bodyMat, 128); body.castShadow = true; body.receiveShadow = true;
    const pips = new THREE.InstancedMesh(new THREE.SphereGeometry(0.085, 20, 10), pipMat, 128 * 21); pips.castShadow = false;
    body.frustumCulled = false; pips.frustumCulled = false;
    return { body, pips, bodyMat, pipMat };
  }, [color]);
  const m = new THREE.Matrix4(), s = new THREE.Vector3();
  body.count = dice.length; pips.count = dice.length * 21;
  dice.forEach((d, i) => {
    const sc = d.scale ?? 1; s.set(sc, sc, sc);
    m.compose(new THREE.Vector3(...d.pos), d.q, s); body.setMatrixAt(i, m);
    PIP_MATS.forEach((pm, j) => pips.setMatrixAt(i * 21 + j, m.clone().multiply(pm)));
  });
  body.instanceMatrix.needsUpdate = true; pips.instanceMatrix.needsUpdate = true;
  return <><primitive object={body} /><primitive object={pips} /></>;
};
/** A scripted throw: flies in from `from`, bounces with decaying hops, tumbles about `axis`, lands at `to` showing `value` at frame `land`. */
export function throwDie(f: number, o: { start: number; land: number; from: [number, number, number]; to: [number, number, number]; value: number; yaw?: number; axis?: [number, number, number]; spins?: number }): DieT {
  const rest = dieRest(o.value, o.yaw ?? 0.3);
  const u = Math.min(1, Math.max(0, (f - o.start) / (o.land - o.start)));
  if (f >= o.land) {
    const k = f - o.land; const wob = 0.05 * Math.exp(-k / 4) * Math.sin(k * 1.3);
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0.4).normalize(), wob).multiply(rest);
    return { pos: [o.to[0], 0.5, o.to[2]], q };
  }
  const e = 1 - (1 - u) ** 2.2;
  const x = o.from[0] + (o.to[0] - o.from[0]) * e, z = o.from[2] + (o.to[2] - o.from[2]) * e;
  // hops: first a fall from the throw height, then 3 decaying bounces
  const hops = [0.42, 0.68, 0.84, 0.94, 1.0];
  let y = 0.5;
  if (u < hops[0]) { const k = u / hops[0]; y = 0.5 + (o.from[1] - 0.5) * (1 - k * k); }
  else for (let i = 1; i < hops.length; i++) if (u < hops[i]) { const k = (u - hops[i - 1]) / (hops[i] - hops[i - 1]); y = 0.5 + [0, 1.1, 0.45, 0.16, 0.05][i] * 4 * k * (1 - k); break; }
  const ang = (o.spins ?? 3.2) * Math.PI * 2 * (1 - e);
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(...(o.axis ?? [0.3, 0.2, 1])).normalize(), ang).multiply(rest);
  return { pos: [x, y, z], q };
}

// ---------------------------------------------------------------- wire curve
/** Copper / steel wire bent along `pts` (CatmullRom), drawn on from 0 to `grow` (0..1). Stands in the XY plane at z. */
export const Wire: React.FC<{ pts: [number, number][]; z?: number; grow: number; radius?: number; color?: string; metal?: number; rough?: number }> = ({
  pts, z = 0, grow, radius = 0.045, color = "#C7743A", metal = 1, rough = 0.3,
}) => {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, z)), false, "centripetal"), [pts.join(), z]);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color, metalness: metal, roughness: rough, clearcoat: 0.3 }), [color, metal, rough]);
  const geo = useMemo(() => {
    if (grow <= 0.002) return null;
    const n = 220, sub: THREE.Vector3[] = [];
    for (let i = 0; i <= n; i++) sub.push(curve.getPoint((i / n) * grow));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sub), 260, radius, 14, false);
  }, [curve, grow, radius]);
  if (!geo) return null;
  const tip = curve.getPoint(grow);
  return (
    <group>
      <mesh geometry={geo} material={mat} castShadow />
      <mesh position={tip} material={mat} castShadow><sphereGeometry args={[radius * 1.05, 16, 8]} /></mesh>
      <mesh position={curve.getPoint(0)} material={mat} castShadow><sphereGeometry args={[radius * 1.05, 16, 8]} /></mesh>
    </group>
  );
};
export const wirePoint = (pts: [number, number][], u: number, z = 0) =>
  new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, z)), false, "centripetal").getPoint(u);
