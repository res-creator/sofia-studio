import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, random } from "remotion";
import { CameraRig, type Cam } from "../three/CameraRig";
import { GLSetup } from "../three/env";
import { Hdri } from "../three/Hdri";
import { useTex } from "./assets";

/**
 * Warm «data world» tabletop set (real CC0 PBR wood «wood_table_worn» from Poly Haven + Poly Haven HDRI + a warm key with
 * soft shadows). Objects stand on y = 0. Use for the calendar, the jar & heap, the pocket watch.
 *   <TableSet cam={cam} hdri="brown_photostudio_02_1k.hdr" key={...}>{objects}</TableSet>
 * `blur` (px) = CSS defocus of an optional second, far layer (`far`) for depth of field.
 */
export const Wood: React.FC<{ size?: number; repeat?: number; y?: number; tint?: string }> = ({ size = 60, repeat = 5, y = 0, tint = "#ffffff" }) => {
  const map = useTex("models/b2/tex/wood_table_worn_diff_2k.jpg", { srgb: true, repeat: [repeat, repeat] });
  const nor = useTex("models/b2/tex/wood_table_worn_nor_gl_2k.jpg", { repeat: [repeat, repeat] });
  const rough = useTex("models/b2/tex/wood_table_worn_rough_2k.jpg", { repeat: [repeat, repeat] });
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map, normalMap: nor, roughnessMap: rough, roughness: 0.9, color: tint, envMapIntensity: 0.7 }), [map, nor, rough, tint]);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} material={mat} receiveShadow><planeGeometry args={[size, size]} /></mesh>;
};

export const KeyLight: React.FC<{ pos?: [number, number, number]; intensity?: number; color?: string; target?: [number, number, number]; size?: number }> = ({
  pos = [-6, 9, 6], intensity = 2.4, color = "#ffe2b8", target = [0, 0, 0], size = 12,
}) => {
  const ref = useRef<THREE.DirectionalLight>(null);
  useLayoutEffect(() => {
    const l = ref.current!; l.target.position.set(...target); l.target.updateMatrixWorld();
    const c = l.shadow.camera as THREE.OrthographicCamera; c.left = -size; c.right = size; c.top = size; c.bottom = -size; c.near = 0.5; c.far = 60; c.updateProjectionMatrix();
    l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 6; l.shadow.bias = -0.0004;
  }, [size, target.join()]);
  return <directionalLight ref={ref} position={pos} intensity={intensity} color={color} castShadow />;
};

export const TableSet: React.FC<{ cam: Cam; hdri?: string; hdriIntensity?: number; hdriRot?: number; exposure?: number; children?: React.ReactNode; bg?: string; table?: boolean; tint?: string; tableSize?: number }> = ({
  cam, hdri = "brown_photostudio_02_1k.hdr", hdriIntensity = 0.9, hdriRot = 0, exposure = 1, children, bg = "#120c07", table = true, tint, tableSize = 60,
}) => (
  <AbsoluteFill style={{ background: bg }}>
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>
      <CameraRig {...cam} near={0.05} far={600} />
      <GLSetup exposure={exposure} />
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 40, 160]} />
      <Hdri file={hdri} intensity={hdriIntensity} rotation={hdriRot} />
      {table && <Wood tint={tint} size={tableSize} repeat={Math.round(tableSize / 12)} />}
      {children}
    </ThreeCanvas>
  </AbsoluteFill>
);

/** Amber glass beads (stand-ins for egg cells in the «запас» metaphor): one InstancedMesh of spheres. */
export const Beads: React.FC<{ pts: Float32Array; r?: number; color?: string; detail?: number; emissive?: number; count?: number }> = ({ pts, r = 0.16, color = "#D9801F", detail = 2, emissive = 0.22, count }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const n = pts.length / 4;
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1, detail), [detail]);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color, roughness: 0.18, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, emissive: new THREE.Color(color), emissiveIntensity: emissive, envMapIntensity: 0.7 }), [color, emissive]);
  useLayoutEffect(() => {
    const m = ref.current!; const M = new THREE.Matrix4(); const q = new THREE.Quaternion(); const s = new THREE.Vector3(); const p = new THREE.Vector3();
    for (let i = 0; i < n; i++) { const sc = r * pts[i * 4 + 3]; p.set(pts[i * 4], pts[i * 4 + 1], pts[i * 4 + 2]); s.set(sc, sc, sc); M.compose(p, q, s); m.setMatrixAt(i, M); }
    m.instanceMatrix.needsUpdate = true; m.count = count ?? n;
  }, [pts, r, count]);
  return <instancedMesh ref={ref} args={[geo, mat, n]} castShadow receiveShadow frustumCulled={false} />;
};

/** Random packing of n beads inside a cylinder (radius rad, from y0 upward), loosely settled. Returns xyz+scale. */
export function jarFill(n: number, rad: number, y0: number, r: number, seed = "jar") {
  const out = new Float32Array(n * 4); const perLayer = Math.max(1, Math.floor((Math.PI * rad * rad) / (Math.PI * r * r * 1.25)));
  for (let i = 0; i < n; i++) {
    const layer = Math.floor(i / perLayer); const a = random(`${seed}a${i}`) * Math.PI * 2, rr = Math.sqrt(random(`${seed}r${i}`)) * (rad - r);
    out.set([Math.cos(a) * rr, y0 + r + layer * r * 1.62 + random(`${seed}y${i}`) * r * 0.5, Math.sin(a) * rr, 0.9 + random(`${seed}s${i}`) * 0.2], i * 4);
  }
  return out;
}
/** Beads scattered over the surface of a cone heap (base radius R, height H, centre c). */
export function heapFill(n: number, R: number, H: number, c: [number, number, number], r: number, seed = "heap") {
  const out = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const u = Math.sqrt(random(`${seed}u${i}`)), a = random(`${seed}a${i}`) * Math.PI * 2;
    const rr = u * R, y = H * (1 - u) * (0.92 + 0.12 * random(`${seed}h${i}`)) + r * 0.6;
    out.set([c[0] + Math.cos(a) * rr, c[1] + y, c[2] + Math.sin(a) * rr, 0.8 + random(`${seed}s${i}`) * 0.4], i * 4);
  }
  return out;
}

/** Glass jar (lathe) — clear coat glass that mirrors the HDRI; open top with a thick rim. */
export const Jar: React.FC<{ rad?: number; h?: number }> = ({ rad = 1.6, h = 3.6 }) => {
  const { geo, mat } = useMemo(() => {
    const p = [[0, 0], [rad - 0.15, 0], [rad, 0.15], [rad, h - 0.5], [rad - 0.12, h - 0.25], [rad - 0.12, h], [rad - 0.02, h + 0.05], [rad - 0.24, h + 0.05], [rad - 0.24, h - 0.25], [rad - 0.08, h - 0.5], [rad - 0.08, 0.2], [0, 0.12]]
      .map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(p, 96);
    const m = new THREE.MeshPhysicalMaterial({ color: "#f4f8f6", transparent: true, opacity: 0.22, roughness: 0.03, metalness: 0, clearcoat: 1, envMapIntensity: 2.6, side: THREE.DoubleSide, depthWrite: false });
    return { geo: g, mat: m };
  }, [rad, h]);
  return <mesh geometry={geo} material={mat} renderOrder={10} />;
};
