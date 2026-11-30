// SP13 «НАЛОГ НА ОКНА» (Builder B, chapter 5) — a miniature Georgian brick town house (own model, same figurine world as Миша's
// street; no archive photo needed). Windows can be bricked up one by one: `bricked[i]` 0..1 lays courses bottom → top.
// `lit` 0..1 = warm light inside the rooms (goes dark as the windows are bricked: «жили в полутьме»).
//   <ThreeCanvas …><WindowHouse3D cam={cam} bricked={[…]} lit={1} /></ThreeCanvas>      HOUSE_WINDOWS[i] = window centre (world)
import React, { useMemo } from "react";
import * as THREE from "three";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup, StudioEnv } from "../../three/env";

const W = 6, H = 4.6, D = 0.6, COLS = 5, ROWS = 3;
const colX = (c: number) => -W / 2 + 0.75 + c * ((W - 1.5) / (COLS - 1));
const rowY = [1.0, 2.45, 3.75], rowH = [1.15, 1.05, 0.72], WW = 0.62;
/** window index i = row * COLS + col; the door takes row 0, col 2. */
export const HOUSE_WINDOWS: [number, number, number][] = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) HOUSE_WINDOWS.push([colX(c), rowY[r], D / 2 + 0.02]);
export const DOOR_INDEX = 2;

function brickTex(base: [number, number, number], seed: number, rep: [number, number]) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512; const g = c.getContext("2d")!;
  g.fillStyle = "#d9cfc0"; g.fillRect(0, 0, 512, 512);
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const bh = 32, bw = 96;
  for (let y = 0; y < 512; y += bh) for (let x = -((y / bh) % 2) * bw / 2; x < 512; x += bw) {
    const k = 0.82 + r() * 0.3; g.fillStyle = `rgb(${base[0] * k | 0},${base[1] * k | 0},${base[2] * k | 0})`; g.fillRect(x + 3, y + 3, bw - 6, bh - 6);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t;
}
const M = (c: string, r = 0.8, m = 0) => <meshStandardMaterial color={c} roughness={r} metalness={m} />;

const Sash: React.FC<{ x: number; y: number; h: number; brick: number; lit: number; tex: THREE.Texture }> = ({ x, y, h, brick, lit, tex }) => {
  const z = D / 2;
  const bh = h * Math.max(0.0001, brick);
  return (
    <group position={[x, y, z]}>
      {/* reveal (dark recess) + glass with warm room light */}
      <mesh position={[0, 0, -0.06]}><planeGeometry args={[WW, h]} /><meshStandardMaterial color="#1b2733" emissive="#ffc27a" emissiveIntensity={0.9 * lit} roughness={0.15} metalness={0.4} /></mesh>
      {/* white frame + glazing bars */}
      {[[0, h / 2, WW + 0.1, 0.06], [0, -h / 2, WW + 0.14, 0.08], [0, 0, WW, 0.035]].map(([px, py, w, t], i) => (
        <mesh key={i} position={[px, py, -0.02]} castShadow><boxGeometry args={[w, t, 0.06]} />{M("#F4F1EA", 0.6)}</mesh>))}
      {[-WW / 2, WW / 2, 0].map((px, i) => <mesh key={`v${i}`} position={[px, 0, -0.02]}><boxGeometry args={[i < 2 ? 0.05 : 0.03, h, 0.06]} />{M("#F4F1EA", 0.6)}</mesh>)}
      {[-1, 1].map((k) => <mesh key={`h${k}`} position={[0, k * h / 4, -0.03]}><boxGeometry args={[WW, 0.022, 0.03]} />{M("#F4F1EA", 0.6)}</mesh>)}
      {/* stone lintel */}
      <mesh position={[0, h / 2 + 0.09, 0.02]} castShadow><boxGeometry args={[WW + 0.24, 0.14, 0.08]} />{M("#CFC6B4", 0.9)}</mesh>
      {/* brick infill grows bottom → top, slightly proud of the frame */}
      {brick > 0 && <mesh position={[0, -h / 2 + bh / 2, 0.015]} castShadow>
        <boxGeometry args={[WW + 0.04, bh, 0.05]} /><meshStandardMaterial map={tex} roughness={0.9} color="#e6d2c4" /></mesh>}
    </group>
  );
};

export const WindowHouse3D: React.FC<{ cam: Cam; bricked: number[]; lit?: number; exposure?: number; dusk?: number }> = ({ cam, bricked, lit = 1, exposure = 1, dusk = 0 }) => {
  const wall = useMemo(() => brickTex([150, 72, 52], 3, [6, 4.6]), []);
  const infill = useMemo(() => { const t = brickTex([120, 62, 50], 9, [0.8, 1.2]); return t; }, []);
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} />
      <StudioEnv intensity={0.5} room="room" />
      <hemisphereLight args={["#dfe8f2", "#6a6258", 0.75 - 0.35 * dusk]} />
      <directionalLight position={[-6, 9, 8]} intensity={2.2 - 1.2 * dusk} color="#fff1e0" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6}
        shadow-camera-top={7} shadow-camera-bottom={-2} shadow-bias={-0.0005} />
      {/* facade */}
      <mesh position={[0, H / 2, 0]} castShadow receiveShadow><boxGeometry args={[W, H, D]} /><meshStandardMaterial map={wall} roughness={0.92} /></mesh>
      <mesh position={[0, 0.25, D / 2 + 0.02]} receiveShadow><boxGeometry args={[W + 0.02, 0.5, 0.06]} />{M("#BDB4A3", 0.9)}</mesh>
      <mesh position={[0, H + 0.05, 0.02]} castShadow><boxGeometry args={[W + 0.3, 0.18, D + 0.25]} />{M("#E8E2D6", 0.8)}</mesh>
      {/* slate roof + chimneys */}
      <mesh position={[0, H + 0.55, -0.15]} rotation={[-0.55, 0, 0]} castShadow><boxGeometry args={[W + 0.2, 0.08, 1.4]} />{M("#4b5059", 0.7)}</mesh>
      {[-2.2, 2.2].map((x) => <group key={x} position={[x, H + 0.95, -0.25]}>
        <mesh castShadow><boxGeometry args={[0.6, 1.0, 0.45]} /><meshStandardMaterial map={wall} roughness={0.9} /></mesh>
        {[-0.15, 0.15].map((dx) => <mesh key={dx} position={[dx, 0.6, 0]}><cylinderGeometry args={[0.07, 0.08, 0.25, 12]} />{M("#8c5a3c", 0.8)}</mesh>)}
      </group>)}
      {/* door with fanlight */}
      <group position={[colX(2), 0.95, D / 2 + 0.01]}>
        <mesh position={[0, 0, 0]}><boxGeometry args={[0.8, 1.45, 0.05]} />{M("#1E2A24", 0.5)}</mesh>
        <mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.4, 0.4, 0.05, 24, 1, false, 0, Math.PI]} />{M("#F4F1EA", 0.6)}</mesh>
        {[-0.5, 0.5].map((dx) => <mesh key={dx} position={[dx, 0.1, 0.05]} castShadow><boxGeometry args={[0.12, 1.7, 0.12]} />{M("#F4F1EA", 0.7)}</mesh>)}
      </group>
      {HOUSE_WINDOWS.map((p, i) => i === DOOR_INDEX ? null : <Sash key={i} x={p[0]} y={p[1]} h={rowH[Math.floor(i / COLS)]} brick={bricked[i] ?? 0} lit={lit} tex={infill} />)}
      {/* pavement + railings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]} receiveShadow><planeGeometry args={[30, 6]} />{M("#9a968e", 0.95)}</mesh>
      {Array.from({ length: 31 }, (_, i) => -3 + i * 0.2).filter((x) => Math.abs(x - colX(2)) > 0.6).map((x) => (
        <mesh key={x} position={[x, 0.45, D / 2 + 0.6]} castShadow><cylinderGeometry args={[0.012, 0.012, 0.9, 6]} />{M("#15181c", 0.4, 0.6)}</mesh>))}
      <mesh position={[0, 0.88, D / 2 + 0.6]}><boxGeometry args={[6.2, 0.03, 0.03]} />{M("#15181c", 0.4, 0.6)}</mesh>
    </>
  );
};
