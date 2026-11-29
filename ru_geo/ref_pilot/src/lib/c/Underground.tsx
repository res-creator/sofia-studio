import { useMemo } from "react";
import * as THREE from "three";
import { satinMaterial } from "../three/TowerModel";
import { C } from "../theme";

/**
 * Г4 «разрез под землёй» (chapter 4): a block of ground cut open towards the camera (+z), soil strata on the cut face,
 * a raft slab on top and bored piles below it. 1 unit = 100 m like the tower models.
 *  - Ground: the cut block (x from -w/2..w/2, y from -depth..0, z from -d..0 → front face at z=0).
 *  - Piles: piles on a ring/grid under the footprint, `reveal` 0..1 extends them downward; `lengths` per pile;
 *    `flash` 0..1 tints them teal.
 */
export const Ground: React.FC<{ w?: number; depth?: number; d?: number; position?: [number, number, number]; opacity?: number }> = ({ w = 8, depth = 1.6, d = 4, position = [0, 0, 0], opacity = 1 }) => {
  const layers = useMemo(() => [
    { h: 0.12, c: "#8a6f52" }, { h: 0.28, c: "#a48563" }, { h: 0.35, c: "#7b6a58" }, { h: 0.4, c: "#5f5a55" }, { h: 2.0, c: "#4a4c50" },
  ], []);
  const mats = useMemo(() => layers.map((l) => new THREE.MeshStandardMaterial({ color: l.c, roughness: 0.95, metalness: 0, transparent: opacity < 1, opacity })), [layers, opacity]);
  let y = 0;
  return (
    <group position={position}>
      {layers.map((l, i) => {
        const h = Math.min(l.h, depth - y); if (h <= 0) return null;
        const m = <mesh key={i} material={mats[i]} position={[0, -y - h / 2, -d / 2]}><boxGeometry args={[w, h, d]} /></mesh>;
        y += h; return m;
      })}
      {/* thin bright edge on the cut */}
      <mesh position={[0, 0.004, 0.001]}><boxGeometry args={[w, 0.012, 0.012]} /><meshBasicMaterial color="#e8eef3" /></mesh>
    </group>
  );
};

export const Piles: React.FC<{
  n?: number; radius?: number; lengths?: (i: number) => number; reveal?: number; flash?: number; color?: string; position?: [number, number, number];
  pileR?: number; raft?: number; ghost?: boolean;
}> = ({ n = 24, radius = 0.6, lengths = () => 1, reveal = 1, flash = 0, color = "#cfd6dd", position = [0, 0, 0], pileR = 0.025, raft = 1.5, ghost = false }) => {
  const mat = useMemo(() => {
    if (ghost) return new THREE.MeshBasicMaterial({ color: C.teal, transparent: true, opacity: 0.35, depthWrite: false });
    const m = satinMaterial({ color }); return m;
  }, [ghost, color]);
  if (!ghost) { (mat as THREE.MeshPhysicalMaterial).emissive = new THREE.Color(C.teal); (mat as THREE.MeshPhysicalMaterial).emissiveIntensity = flash * 0.9; }
  const raftM = useMemo(() => satinMaterial({ color: "#b9c2cb" }), []);
  // section view: one row of piles standing exactly in the cut plane (z = 0), so half of each pile shows on the cut face
  const pts = useMemo(() => Array.from({ length: n }, (_, i) => [n === 1 ? 0 : -radius + (2 * radius * i) / (n - 1), 0] as [number, number]), [n, radius]);
  return (
    <group position={position}>
      {!ghost && <mesh material={raftM} position={[0, -0.04, -raft * 0.25 + 0.02]}><boxGeometry args={[raft, 0.08, raft * 0.5]} /></mesh>}
      {pts.map(([x, z], i) => {
        const L = lengths(i) * reveal; if (L <= 0.001) return null;
        return <mesh key={i} material={mat} position={[x, -0.08 - L / 2, z]}><cylinderGeometry args={[pileR, pileR, L, 10]} /></mesh>;
      })}
    </group>
  );
};
