import { useMemo } from "react";
import * as THREE from "three";
import { C } from "../theme";

/**
 * «Месяц» as a physical instrument: a PBR watch-like dial (brushed steel bezel, dark sun-burst face, 28 day ticks,
 * glass with HDRI reflections). Use inside a ThreeCanvas with <Hdri/> + <GLSetup/>. Radius 1, faces +z.
 *   fill      0..1  lime arc from 12 o'clock clockwise (e.g. 0.25 = «примерно четверть»)
 *   win       [startDay, lenDays] amber/lime window arc on the outer track (fertile window), wk 0..1 reveal
 *   hand      angle (rad, clockwise from 12) of a slim needle; hide with hand=undefined
 *   lit       0..1 success glow (the whole ring turns lime);   dim 0..1 darkens a «failed» month
 */
const TAU = Math.PI * 2;
function faceTexture() {
  const s = 1024, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  gr.addColorStop(0, "#2a2d31"); gr.addColorStop(0.75, "#16181b"); gr.addColorStop(1, "#0d0e10");
  g.fillStyle = gr; g.fillRect(0, 0, s, s);
  g.globalAlpha = 0.07;
  for (let i = 0; i < 720; i++) { // sun-burst brushing
    const a = (i / 720) * TAU; g.strokeStyle = i % 2 ? "#fff" : "#000"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(s / 2, s / 2); g.lineTo(s / 2 + Math.cos(a) * s, s / 2 + Math.sin(a) * s); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function brushedBump() {
  const s = 512, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  g.fillStyle = "#808080"; g.fillRect(0, 0, s, s); g.globalAlpha = 0.12;
  for (let i = 0; i < 1400; i++) { g.strokeStyle = Math.random() < 0.5 ? "#000" : "#fff"; const y = Math.random() * s; g.beginPath(); g.moveTo(0, y); g.lineTo(s, y); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t;
}
let shared: ReturnType<typeof makeShared> | null = null;
function makeShared() {
  const bump = brushedBump(); bump.repeat.set(6, 1);
  const prof = [[0.86, 0.0], [0.86, 0.07], [0.9, 0.12], [0.98, 0.11], [1.03, 0.06], [1.04, -0.02], [1.0, -0.08], [0.86, -0.08]].map(([x, y]) => new THREE.Vector2(x, y));
  const bezel = new THREE.LatheGeometry(prof, 128); bezel.rotateX(Math.PI / 2);
  return {
    bezel,
    steel: new THREE.MeshPhysicalMaterial({ color: "#d8d6d0", metalness: 1, roughness: 0.26, bumpMap: bump, bumpScale: 0.6, clearcoat: 0.4 }),
    face: new THREE.MeshStandardMaterial({ map: faceTexture(), roughness: 0.55, metalness: 0.2 }),
    tick: new THREE.MeshStandardMaterial({ color: "#e9e4d8", roughness: 0.4, metalness: 0.3 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0, roughness: 0.03, transparent: true, opacity: 0.16, envMapIntensity: 1.8, clearcoat: 1 }),
    needle: new THREE.MeshPhysicalMaterial({ color: "#f2efe6", metalness: 0.9, roughness: 0.2 }),
  };
}
const arcGeo = (r0: number, r1: number, start: number, len: number) => new THREE.RingGeometry(r0, r1, Math.max(8, Math.ceil(96 * len / TAU)), 1, Math.PI / 2 - start - len, len);

export const MonthDial: React.FC<{ fill?: number; win?: [number, number]; wk?: number; hand?: number; lit?: number; dim?: number; ticks?: boolean; fillColor?: string }> = ({
  fill = 0, win, wk = 1, hand, lit = 0, dim = 0, ticks = true, fillColor = C.lime,
}) => {
  if (!shared) shared = makeShared();
  const S = shared;
  const tickMeshes = useMemo(() => Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * TAU, big = i % 7 === 0, r = big ? 0.74 : 0.77, L = big ? 0.12 : 0.06;
    return { pos: [Math.sin(a) * r, Math.cos(a) * r, 0.012] as [number, number, number], rot: -a, L, big };
  }), []);
  const fillGeo = useMemo(() => (fill > 0.001 ? arcGeo(0.42, 0.6, 0, Math.min(1, fill) * TAU) : null), [Math.round(fill * 400)]);
  const winGeo = useMemo(() => (win && wk > 0.001 ? arcGeo(0.63, 0.7, (win[0] / 28) * TAU, (win[1] / 28) * TAU * wk) : null), [win?.join(), Math.round(wk * 200)]);
  const litMat = useMemo(() => new THREE.MeshBasicMaterial({ color: C.lime, transparent: true, toneMapped: false }), []);
  const fillMat = useMemo(() => new THREE.MeshBasicMaterial({ color: fillColor, transparent: true, toneMapped: false }), [fillColor]);
  const winMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#FFB547", transparent: true, toneMapped: false }), []);
  const dimMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#000", transparent: true, depthWrite: false }), []);
  litMat.opacity = lit; dimMat.opacity = 0.55 * dim; fillMat.opacity = 0.95 * (1 - 0.6 * dim);
  return (
    <group>
      <mesh geometry={S.bezel} material={S.steel} />
      <mesh material={S.face} position={[0, 0, -0.01]}><circleGeometry args={[0.87, 96]} /></mesh>
      {ticks && tickMeshes.map((t, i) => (
        <mesh key={i} position={t.pos} rotation={[0, 0, t.rot]} material={S.tick}><boxGeometry args={[t.big ? 0.035 : 0.022, t.L, 0.02]} /></mesh>
      ))}
      {fillGeo && <mesh geometry={fillGeo} material={fillMat} position={[0, 0, 0.02]} />}
      {winGeo && <mesh geometry={winGeo} material={winMat} position={[0, 0, 0.022]} />}
      {lit > 0.01 && <mesh material={litMat} position={[0, 0, 0.03]}><ringGeometry args={[0.8, 0.86, 96]} /></mesh>}
      {hand !== undefined && (
        <group rotation={[0, 0, -hand]} position={[0, 0, 0.05]}>
          <mesh position={[0, 0.32, 0]} material={S.needle}><boxGeometry args={[0.03, 0.7, 0.02]} /></mesh>
          <mesh position={[0, -0.1, 0]} material={S.needle}><boxGeometry args={[0.05, 0.2, 0.02]} /></mesh>
        </group>
      )}
      <mesh position={[0, 0, 0.07]} rotation={[Math.PI / 2, 0, 0]} material={S.needle}><cylinderGeometry args={[0.06, 0.06, 0.04, 24]} /></mesh>
      {dim > 0.01 && <mesh material={dimMat} position={[0, 0, 0.09]}><circleGeometry args={[0.87, 64]} /></mesh>}
      <mesh material={S.glass} position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.12, 1]}><sphereGeometry args={[0.88, 48, 16, 0, TAU, 0, Math.PI / 2]} /></mesh>
    </group>
  );
};
