import { useMemo } from "react";
import * as THREE from "three";

/**
 * Winner's medal (PBR gold with HDRI reflections — pair with <Hdri/>): lathe-turned disc with raised rim, embossed face
 * (canvas-generated bump map: number + laurel ring + fine radial brushing) and a striped fabric ribbon.
 * `label` is the embossed text (e.g. "1"). Units: radius 1.
 */
function faceTexture(label: string) {
  const s = 1024, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  g.fillStyle = "#808080"; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1400; i++) { const a = Math.random() * Math.PI * 2, r = Math.random() * s * 0.5; g.strokeStyle = `rgba(${Math.random() < 0.5 ? 255 : 0},${0},0,0.03)`; }
  g.strokeStyle = "rgba(255,255,255,0.05)"; g.lineWidth = 1;
  for (let r = 20; r < s / 2; r += 3) { g.beginPath(); g.arc(s / 2, s / 2, r, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = "#e8e8e8"; g.beginPath(); g.arc(s / 2, s / 2, s * 0.44, 0, Math.PI * 2); g.lineWidth = 18; g.strokeStyle = "#d0d0d0"; g.stroke();
  // laurel ring: leaves along an arc on both sides
  for (const side of [-1, 1]) for (let i = 0; i < 11; i++) {
    const a = Math.PI / 2 + side * (0.35 + i * 0.21), r = s * 0.37;
    g.save(); g.translate(s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r); g.rotate(a + side * 0.9);
    g.fillStyle = "#dcdcdc"; g.beginPath(); g.ellipse(0, 0, 34, 13, 0, 0, Math.PI * 2); g.fill(); g.restore();
  }
  g.fillStyle = "#ffffff"; g.font = `900 ${s * 0.5}px Montserrat, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(label, s / 2, s * 0.53);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
}
function ribbonTexture() {
  const c = document.createElement("canvas"); c.width = 256; c.height = 32; const g = c.getContext("2d")!;
  const cols = ["#1d3f8f", "#f2f2f2", "#c8202f", "#f2f2f2", "#1d3f8f"]; const w = 256 / cols.length;
  cols.forEach((cl, i) => { g.fillStyle = cl; g.fillRect(i * w, 0, w + 1, 32); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const Medal: React.FC<{ label?: string; gold?: string }> = ({ label = "1", gold = "#f4c56a" }) => {
  const { disc, face, mat, faceMat, rib } = useMemo(() => {
    const prof = [[0, -0.07], [0.86, -0.07], [0.9, -0.09], [1.0, -0.07], [1.03, 0], [1.0, 0.075], [0.92, 0.09], [0.88, 0.06], [0, 0.06]].map(([x, y]) => new THREE.Vector2(x, y));
    const disc = new THREE.LatheGeometry(prof, 128); disc.rotateX(Math.PI / 2);
    const face = new THREE.CircleGeometry(0.88, 128);
    const mat = new THREE.MeshPhysicalMaterial({ color: gold, metalness: 1, roughness: 0.24, clearcoat: 0.3, clearcoatRoughness: 0.2 });
    const tex = faceTexture(label);
    const faceMat = new THREE.MeshPhysicalMaterial({ color: gold, metalness: 1, roughness: 0.3, bumpMap: tex, bumpScale: 6, roughnessMap: null });
    const rib = new THREE.MeshStandardMaterial({ map: ribbonTexture(), roughness: 0.7, metalness: 0, side: THREE.DoubleSide });
    return { disc, face, mat, faceMat, rib };
  }, [label, gold]);
  return (
    <group>
      <mesh geometry={disc} material={mat} />
      <mesh geometry={face} material={faceMat} position={[0, 0, 0.061]} />
      <mesh geometry={face} material={faceMat} position={[0, 0, -0.061]} rotation={[0, Math.PI, 0]} />
      <mesh position={[0, 1.12, 0]}><torusGeometry args={[0.13, 0.035, 16, 48]} /><primitive object={mat} attach="material" /></mesh>
      <mesh material={rib} position={[-0.28, 2.0, -0.02]} rotation={[0, 0, -0.32]}><planeGeometry args={[0.42, 1.8, 1, 20]} /></mesh>
      <mesh material={rib} position={[0.28, 2.0, -0.05]} rotation={[0, 0, 0.32]}><planeGeometry args={[0.42, 1.8, 1, 20]} /></mesh>
    </group>
  );
};
