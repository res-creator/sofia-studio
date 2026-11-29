import { useMemo } from "react";
import * as THREE from "three";
import { yShape } from "../three/TowerModel";
import { satin } from "./Models";

/**
 * Г4 «разрез под землёй»: diorama of the ground under a Y-plan tower. S = units per 100 m (S=10 → 1 m = 0.1 unit).
 * Back wall + floor + side walls carry the soil strata (sand on top, dense layer below); piles are an InstancedMesh placed
 * on a grid inside the Y footprint (~count), each pile extends downwards with its own progress (rings from the centre).
 */
export function pileLayout(S: number, count = 192) {
  const L = 0.92 * S, W = 0.36 * S;
  const pts = yShape([L * 0.97, L * 0.97, L * 0.97], W * 0.86).getPoints(24);
  const inside = (x: number, y: number) => {
    let c = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i], b = pts[j];
      if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c;
    }
    return c;
  };
  let best: { x: number; z: number; r: number }[] = [];
  for (let sp = 0.12 * S; sp > 0.02 * S; sp *= 0.985) {
    const out: { x: number; z: number; r: number }[] = [];
    for (let x = -L; x <= L; x += sp) for (let y = -L; y <= L; y += sp) if (inside(x, y)) out.push({ x, z: -y, r: Math.hypot(x, y) });
    best = out;
    if (out.length >= count) break;
  }
  best.sort((a, b) => a.r - b.r);
  return best.slice(0, count);
}

export const useStrataTex = (sandFrac = 0.3) => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512; const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  const b = sandFrac;
  gr.addColorStop(0, "#9a8862"); gr.addColorStop(b * 0.9, "#8a7a5a"); gr.addColorStop(b, "#6d6150");
  gr.addColorStop(b + 0.02, "#4f4842"); gr.addColorStop(1, "#3a3532");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2600; i++) { // grains / pebbles
    const y = rnd() * 512, x = rnd() * 512, r = 0.6 + rnd() * (y < b * 512 ? 1.4 : 2.6);
    g.fillStyle = `rgba(${rnd() < 0.5 ? "255,240,210" : "20,16,12"},${0.08 + rnd() * 0.12})`;
    g.beginPath(); g.ellipse(x, y, r * 1.6, r, 0, 0, Math.PI * 2); g.fill();
  }
  for (let k = 0; k < 7; k++) { // faint bedding lines
    const y0 = (b + (1 - b) * (k / 7)) * 512 + rnd() * 20;
    g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y0);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y0 + Math.sin(x * 0.02 + k) * 4);
    g.stroke();
  }
  g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(0, b * 512 - 1, 512, 2); // the boundary
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
}, [sandFrac]);

export const Foundation: React.FC<{
  S?: number; depth?: number; pileLen?: number; progress?: (ring01: number, i: number) => number; glow?: number; glowColor?: string;
  wallZ?: number; halfW?: number; showRaft?: boolean; count?: number; sandDepth?: number; highlightOne?: number; dim?: number;
}> = ({ S = 10, depth = 7.5, pileLen = 4.3, progress = () => 1, glow = 0, glowColor = "#D7E012", wallZ = -12, halfW = 16, showRaft = true, count = 192,
  sandDepth = 2.2, highlightOne = 0, dim = 1 }) => {
  const piles = useMemo(() => pileLayout(S, count), [S, count]);
  const strata = useStrataTex(sandDepth / depth);
  const wallMat = useMemo(() => new THREE.MeshStandardMaterial({ map: strata, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, color: new THREE.Color(dim, dim, dim) }), [strata, dim]);
  const groundTop = useMemo(() => new THREE.MeshStandardMaterial({ color: "#6f6656", roughness: 1 }), []);
  const pileMat = useMemo(() => satin({ color: "#a7abae", roughness: 0.85, metalness: 0.02, emissive: new THREE.Color(glowColor), emissiveIntensity: glow }), [glow, glowColor]);
  const oneMat = useMemo(() => satin({ color: "#d9dcdf", roughness: 0.6, emissive: new THREE.Color("#D7E012"), emissiveIntensity: 0.55 * highlightOne }), [highlightOne]);
  const raftGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(yShape([0.98 * S, 0.98 * S, 0.98 * S], 0.42 * S), { depth: 0.37 * (S / 10) * 10 * 0.1, bevelEnabled: false, curveSegments: 12 });
    g.rotateX(-Math.PI / 2); g.translate(0, -0.37 * (S / 10), 0); return g;
  }, [S]);
  const maxR = Math.max(...piles.map((p) => p.r));
  const pileGeo = useMemo(() => { const g = new THREE.CylinderGeometry(0.075 * (S / 10), 0.075 * (S / 10), 1, 14); g.translate(0, -0.5, 0); return g; }, [S]);
  const inst = useMemo(() => { const m = new THREE.InstancedMesh(pileGeo, pileMat, piles.length); m.frustumCulled = false; return m; }, [pileGeo, pileMat, piles.length]);
  const top = -0.37 * (S / 10);
  const tmp = new THREE.Matrix4();
  piles.forEach((p, i) => {
    const k = Math.max(0.0001, Math.min(1, progress(p.r / maxR, i)));
    tmp.compose(new THREE.Vector3(p.x, top, p.z), new THREE.Quaternion(), new THREE.Vector3(1, pileLen * k, 1));
    inst.setMatrixAt(i, tmp);
  });
  inst.instanceMatrix.needsUpdate = true;
  // the one pile closest to the camera (front, x≈0 on the +z wing side) for callouts
  const front = piles.reduce((a, p) => (p.z > a.z + 0.01 || (Math.abs(p.z - a.z) < 0.01 && Math.abs(p.x) < Math.abs(a.x)) ? p : a), piles[0]);
  return (
    <group>
      {/* soil diorama: back wall, floor, two side walls; ground top visible only from above */}
      <mesh position={[0, -depth / 2, wallZ]} material={wallMat}><planeGeometry args={[halfW * 2, depth]} /></mesh>
      <mesh position={[0, -depth, (wallZ + halfW) / 2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[halfW * 2, halfW - wallZ]} /><meshStandardMaterial color="#2e2a27" roughness={1} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * halfW, -depth / 2, (wallZ + halfW) / 2]} rotation={[0, -s * Math.PI / 2, 0]} material={wallMat}><planeGeometry args={[halfW - wallZ, depth]} /></mesh>)}
      <mesh position={[0, 0.001, (wallZ + halfW) / 2]} rotation={[-Math.PI / 2, 0, 0]} material={groundTop}><planeGeometry args={[halfW * 2, halfW - wallZ]} /></mesh>
      {showRaft && <mesh geometry={raftGeo}><meshStandardMaterial color="#b7bbbf" roughness={0.75} /></mesh>}
      <primitive object={inst} />
      {highlightOne > 0 && <mesh geometry={pileGeo} material={oneMat} position={[front.x, top, front.z + 0.001]} scale={[1.12, pileLen * Math.min(1, progress(front.r / maxR, 0)), 1.12]} />}
    </group>
  );
};

export const frontPile = (S: number, count = 192) => {
  const piles = pileLayout(S, count);
  return piles.reduce((a, p) => (p.z > a.z + 0.01 || (Math.abs(p.z - a.z) < 0.01 && Math.abs(p.x) < Math.abs(a.x)) ? p : a), piles[0]);
};
