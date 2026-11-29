import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";

/**
 * Printed paper on the table (calendar month pages): canvas-painted face, fibre bump + slightly curled sheet that casts a
 * soft shadow. `paint(g, W, H)` draws the page (W×H px, portrait 1024×1280); repainted when `paintKey` changes.
 *   <PaperSheet w={6} h={7.5} paint={…} paintKey={k} pos rot curl />
 */
const fibres = (() => {
  let tex: THREE.CanvasTexture | null = null;
  return () => {
    if (tex) return tex;
    const cv = document.createElement("canvas"); cv.width = cv.height = 512; const g = cv.getContext("2d")!;
    g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512);
    let s = 3; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 2600; i++) { g.strokeStyle = `rgba(${r() < 0.5 ? 255 : 0},${r() < 0.5 ? 255 : 0},${r() < 0.5 ? 255 : 0},0.06)`; g.lineWidth = 0.6 + r();
      const x = r() * 512, y = r() * 512, a = r() * 6.28, l = 4 + r() * 16; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 3); tex.colorSpace = THREE.NoColorSpace; return tex;
  };
})();

export type PagePainter = (g: CanvasRenderingContext2D, W: number, H: number) => void;
export const PaperSheet: React.FC<{ w?: number; h?: number; paint: PagePainter; paintKey: string; pos?: [number, number, number]; rot?: [number, number, number]; curl?: number;
  holes?: boolean }> = ({ w = 6, h = 7.5, paint, paintKey, pos = [0, 0.02, 0], rot = [0, 0, 0], curl = 0.25 }) => {
  const { cv, tex } = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; return { cv, tex };
  }, [w, h]);
  useMemo(() => { const g = cv.getContext("2d")!; g.save(); paint(g, cv.width, cv.height); g.restore(); tex.needsUpdate = true; }, [paintKey]);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(w, h, 48, 60); const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) / (w / 2), y = p.getY(i) / (h / 2); p.setZ(i, curl * (Math.pow(Math.abs(x), 3) * 0.6 + Math.pow(Math.max(0, -y), 4) * 0.9)); }
    g.computeVertexNormals(); return g;
  }, [w, h, curl]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, bumpMap: fibres(), bumpScale: 0.6, roughness: 0.85, side: THREE.DoubleSide }), [tex]);
  useLayoutEffect(() => () => {}, []);
  return (
    <group position={pos} rotation={rot}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={geo} material={mat} castShadow receiveShadow />
    </group>
  );
};

/** Paper base: warm off-white with a faint vignette and printing texture. */
export function paperBase(g: CanvasRenderingContext2D, W: number, H: number, tone = "#F2EADB") {
  g.fillStyle = tone; g.fillRect(0, 0, W, H);
  const gr = g.createRadialGradient(W * 0.45, H * 0.4, W * 0.1, W * 0.5, H * 0.5, W * 0.8);
  gr.addColorStop(0, "rgba(255,255,255,0.18)"); gr.addColorStop(1, "rgba(120,90,50,0.16)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
}
const DOW = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"];
/**
 * A month page in Russian: header strip, weekday row, 5×7 grid (start weekday `first`, `days` days). `mark(g, cx, cy, cell, day)`
 * lets the caller draw on a day (circles, «?», window band). Returns cell geometry via `cellAt`.
 */
export function monthPage(g: CanvasRenderingContext2D, W: number, H: number, o: { title: string; first?: number; days?: number; ink?: string; accent?: string;
  under?: (cellAt: (d: number) => { x: number; y: number; c: number }) => void; over?: (cellAt: (d: number) => { x: number; y: number; c: number }) => void }) {
  const ink = o.ink ?? "#2B1D10", first = o.first ?? 2, days = o.days ?? 30;
  paperBase(g, W, H);
  // spiral holes
  g.fillStyle = "#1b120b"; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(70 + i * ((W - 140) / 13), 34, 9, 13, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = o.accent ?? "#B4432F"; g.fillRect(56, 80, W - 112, 150);
  g.fillStyle = "#F7EFE0"; g.font = `900 92px Montserrat`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(o.title, 90, 158);
  const top = 270, left = 56, cw = (W - 112) / 7, ch = (H - top - 60) / 6.1;
  g.font = `800 34px Montserrat`; g.textAlign = "center"; g.fillStyle = ink;
  DOW.forEach((d, i) => { g.fillStyle = i >= 5 ? (o.accent ?? "#B4432F") : ink; g.fillText(d, left + cw * (i + 0.5), top + 30); });
  const cellAt = (d: number) => { const k = d - 1 + first; return { x: left + cw * ((k % 7) + 0.5), y: top + 70 + ch * (Math.floor(k / 7) + 0.5), c: Math.min(cw, ch) }; };
  o.under?.(cellAt);
  g.strokeStyle = "rgba(43,29,16,0.25)"; g.lineWidth = 2;
  for (let r = 0; r <= 6; r++) { g.beginPath(); g.moveTo(left, top + 70 + ch * r); g.lineTo(W - left, top + 70 + ch * r); g.stroke(); }
  for (let d = 1; d <= days; d++) {
    const c = cellAt(d); const wk = (d - 1 + first) % 7 >= 5;
    g.fillStyle = wk ? (o.accent ?? "#B4432F") : ink; g.font = `800 ${Math.round(ch * 0.42)}px Montserrat`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(String(d), c.x, c.y);
  }
  o.over?.(cellAt);
}
/** Hand-drawn marker circle around (cx,cy), drawn to progress p (0..1), slightly irregular, overshooting its start. */
export function markerCircle(g: CanvasRenderingContext2D, cx: number, cy: number, r: number, p: number, color = "#C8321E", w = 12, seed = 1) {
  if (p <= 0) return;
  g.save(); g.strokeStyle = color; g.lineWidth = w; g.lineCap = "round"; g.globalAlpha = 0.9;
  g.beginPath();
  const N = 80, a0 = -2.2 + seed * 0.3;
  for (let i = 0; i <= N * p; i++) {
    const u = i / N, a = a0 + u * Math.PI * 2.15; const rr = r * (1 + 0.06 * Math.sin(u * 9 + seed) + 0.05 * u);
    const x = cx + Math.cos(a) * rr * 1.12, y = cy + Math.sin(a) * rr * 0.92;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.stroke(); g.restore();
}
