// SP8 «Карта семьи» (builder A, chapter 2): China in 3D on a satellite plate. Imagery: Sentinel-2 cloudless 2016 (EOX, CC BY 4.0),
// z5 tiles mosaicked into public/hg/a/china_sat.jpg; outline: johan/world.geo.json (PD) → src/data/hg/china_map.json (0..1 coords of
// the mosaic). The country is an extruded slab with the same imagery on top (UV = shape coords), neighbours dimmed; arcs are tubes
// drawn by drawRange. Frame-driven.
import React, { useMemo } from "react";
import * as THREE from "three";
import { interpolate } from "remotion";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup } from "../../three/env";
import { ease } from "../../theme";
import { useTex } from "../Doc3D";
import { PERSONA, clamp } from "../theme";
import MAP from "../../../data/hg/china_map.json";

export const MAP_W = 8;
export const MAP_H = MAP_W / (MAP as any).aspect;
/** mosaic 0..1 coords → world (x, z) on the plate */
export const mw = (p: number[], y = 0): [number, number, number] => [(p[0] - 0.5) * MAP_W, y, (p[1] - 0.5) * MAP_H];
const SLAB = 0.07;

const arcCurve = (a: number[], b: number[], lift = 0.35) => {
  const A = new THREE.Vector3(...mw(a, SLAB)), B = new THREE.Vector3(...mw(b, SLAB));
  const M = A.clone().add(B).multiplyScalar(0.5); M.y += lift * A.distanceTo(B) + 0.05;
  return new THREE.QuadraticBezierCurve3(A, M, B);
};
export const arcApex = (a: number[], b: number[], lift = 0.35) => arcCurve(a, b, lift).getPoint(0.5).toArray() as [number, number, number];

const Arc: React.FC<{ a: number[]; b: number[]; prog: number; color: string; r: number; lift?: number; glow?: number }> = ({ a, b, prog, color, r, lift = 0.35, glow = 0.8 }) => {
  const geo = useMemo(() => new THREE.TubeGeometry(arcCurve(a, b, lift), 64, r, 6, false), [a.join(), b.join(), r, lift]);
  const n = geo.index ? geo.index.count : 0;
  geo.setDrawRange(0, Math.floor((n * Math.max(0, Math.min(1, prog))) / 6) * 6);
  if (prog <= 0) return null;
  return <mesh geometry={geo}><meshStandardMaterial color={color} emissive={color} emissiveIntensity={glow} roughness={0.4} /></mesh>;
};

const Pin: React.FC<{ p: number[]; color: string; k: number }> = ({ p, color, k }) => {
  const [x, , z] = mw(p, 0);
  if (k <= 0) return null;
  return (
    <group position={[x, SLAB, z]} scale={[k, k, k]}>
      <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.012, 0.012, 0.32, 8]} /><meshStandardMaterial color="#ffffff" /></mesh>
      <mesh position={[0, 0.34, 0]}><sphereGeometry args={[0.055, 20, 14]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}><ringGeometry args={[0.07, 0.11, 32]} /><meshBasicMaterial color={color} transparent opacity={0.9} /></mesh>
    </group>
  );
};

export const ChinaMap3D: React.FC<{ f: number; cam: Cam; weiAt: number; arcAt: number; massAt: number }> = ({ f, cam, weiAt, arcAt, massAt }) => {
  const sat = useTex("hg/a/china_sat.jpg", true, 1);
  sat.repeat.set(1, 1); sat.wrapS = sat.wrapT = THREE.ClampToEdgeWrapping;
  const geo = useMemo(() => {
    const shapes = (MAP as any).polys.map((ring: number[][]) => new THREE.Shape(ring.map(([u, v]) => new THREE.Vector2(u, 1 - v))));
    const g = new THREE.ExtrudeGeometry(shapes, { depth: SLAB, bevelEnabled: false, curveSegments: 1 });
    return g;
  }, []);
  const edge = useMemo(() => {
    const ring = (MAP as any).polys[0] as number[][];
    const pts = ring.map((p) => new THREE.Vector3(...mw(p, SLAB + 0.004)));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);
  const lift = interpolate(f, [0, 14], [0.4, 1], { ...clamp, easing: ease.out });
  const weiK = interpolate(f, [weiAt, weiAt + 8], [0, 1], { ...clamp, easing: ease.back });
  const arcP = interpolate(f, [arcAt, arcAt + 34], [0, 1], { ...clamp, easing: ease.inOut });
  const M = MAP as any;
  const pairs = useMemo(() => M.orig.map((o: number[], i: number) => [o, M.dest[(i * 5 + 3) % M.dest.length]]), []);
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={1.05} />
      <fog attach="fog" args={["#06121c", 6, 15]} />
      <ambientLight intensity={0.55} color="#dfe8ff" />
      <directionalLight position={[-4, 6, 3]} intensity={2.4} color="#fff3e2" />
      <directionalLight position={[5, 3, -4]} intensity={0.7} color="#9cc6ff" />
      {/* neighbours: same imagery, dimmed */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[MAP_W, MAP_H]} /><meshStandardMaterial map={sat} color="#4d5866" roughness={1} /></mesh>
      {/* China slab: rises a little at the start */}
      <group rotation={[-Math.PI / 2, 0, 0]} position={[-MAP_W / 2, 0, MAP_H / 2]} scale={[MAP_W, MAP_H, lift]}>
        <mesh geometry={geo} material={[new THREE.MeshStandardMaterial({ map: sat, roughness: 0.85 }), new THREE.MeshStandardMaterial({ color: "#d9c39a", roughness: 0.7 })]} />
      </group>
      <lineLoop geometry={edge}><lineBasicMaterial color="#ffffff" transparent opacity={0.85} /></lineLoop>
      <Pin p={M.zhao} color={PERSONA.zhao} k={1} />
      <Pin p={M.wei} color={PERSONA.wei} k={weiK} />
      <Arc a={M.zhao} b={M.wei} prog={arcP} color={PERSONA.wei} r={0.022} lift={0.32} glow={1.0} />
      {pairs.map(([a, b]: number[][], i: number) => {
        const t0 = massAt + (i % 9) * 3 + Math.floor(i / 9) * 2;
        const p = interpolate(f, [t0, t0 + 26], [0, 1], { ...clamp, easing: ease.inOut });
        return <Arc key={i} a={a} b={b} prog={p} color={i % 3 ? "#ffffff" : "#D7E012"} r={0.009} lift={0.25} glow={0.6} />;
      })}
    </>
  );
};
