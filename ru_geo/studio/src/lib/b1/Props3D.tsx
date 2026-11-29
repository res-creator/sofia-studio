import { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * PBR hero props for c2 (pair with <Hdri/> for real reflections):
 *  <Stopwatch/>  chrome case (lathe), domed glass, crown + pusher, ring; dial face drawn on canvas in two variants
 *                (minutes «МИН» and days «ДНИ») cross-faded by `days` 0..1; hands by `sec`/`big` angles (turns).
 *  <Die/>        rounded ivory die with real recessed pips (bump + dark fill), slight clearcoat.
 *  <Felt/>       green felt table (procedural fibre texture) to roll dice on.
 */
function dialTexture(mode: "min" | "days") {
  const s = 1024, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(s / 2, s * 0.42, 10, s / 2, s / 2, s / 2);
  grd.addColorStop(0, mode === "min" ? "#fbfaf6" : "#fff7e6"); grd.addColorStop(1, mode === "min" ? "#d9d7d0" : "#e9d9b8");
  g.fillStyle = grd; g.fillRect(0, 0, s, s);
  g.translate(s / 2, s / 2);
  const n = mode === "min" ? 60 : 28;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, big = mode === "min" ? i % 5 === 0 : i % 7 === 0;
    g.save(); g.rotate(a); g.fillStyle = mode === "days" && i < 6 ? "#B0C010" : "#111";
    g.fillRect(-(big ? 6 : 2.5), -s * 0.47, big ? 12 : 5, big ? 56 : 28); g.restore();
  }
  g.fillStyle = "#111"; g.textAlign = "center"; g.textBaseline = "middle";
  if (mode === "min") {
    g.font = "800 84px Montserrat, sans-serif";
    for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillText(String(i * 5), Math.sin(a) * s * 0.33, -Math.cos(a) * s * 0.33); }
    g.font = "900 64px Montserrat, sans-serif"; g.fillText("МИН", 0, s * 0.16);
  } else {
    g.font = "900 96px Montserrat, sans-serif";
    for (let i = 1; i <= 4; i++) { const a = (i / 4) * Math.PI * 2; g.fillText(String(i * 7), Math.sin(a) * s * 0.33, -Math.cos(a) * s * 0.33); }
    g.font = "900 84px Montserrat, sans-serif"; g.fillStyle = "#7a3d10"; g.fillText("ДНИ", 0, s * 0.16);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export const Stopwatch: React.FC<{ days?: number; sec?: number; big?: number; glass?: number }> = ({ days = 0, sec = 0, big = 0, glass = 1 }) => {
  const R = useMemo(() => {
    const prof = [[0, -0.2], [0.98, -0.2], [1.08, -0.15], [1.12, -0.02], [1.1, 0.12], [1.04, 0.19], [0.96, 0.2], [0.94, 0.12], [0, 0.12]].map(([x, y]) => new THREE.Vector2(x, y));
    const caseG = new THREE.LatheGeometry(prof, 160); caseG.rotateX(Math.PI / 2);
    const chrome = new THREE.MeshPhysicalMaterial({ color: "#e8ebee", metalness: 1, roughness: 0.14, clearcoat: 0.6, clearcoatRoughness: 0.08 });
    const darkChrome = new THREE.MeshPhysicalMaterial({ color: "#9aa2a8", metalness: 1, roughness: 0.3 });
    const faceG = new THREE.CircleGeometry(0.94, 128);
    const fMin = new THREE.MeshStandardMaterial({ map: dialTexture("min"), roughness: 0.55, metalness: 0, transparent: true });
    const fDay = new THREE.MeshStandardMaterial({ map: dialTexture("days"), roughness: 0.55, metalness: 0, transparent: true });
    const glassG = new THREE.SphereGeometry(2.6, 96, 32, 0, Math.PI * 2, 0, 0.37); glassG.rotateX(Math.PI / 2); glassG.translate(0, 0, -2.6 + 0.3);
    const glassM = new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0, roughness: 0.03, transmission: 0, transparent: true, opacity: 0.12, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.2 });
    const handM = new THREE.MeshStandardMaterial({ color: "#121416", roughness: 0.4, metalness: 0.3 });
    const redM = new THREE.MeshStandardMaterial({ color: "#e23a2a", roughness: 0.35, metalness: 0.2 });
    return { caseG, chrome, darkChrome, faceG, fMin, fDay, glassG, glassM, handM, redM };
  }, []);
  R.fMin.opacity = 1 - days; R.fDay.opacity = days;
  return (
    <group>
      <mesh geometry={R.caseG} material={R.chrome} />
      <mesh geometry={R.faceG} material={R.fMin} position={[0, 0, 0.125]} />
      <mesh geometry={R.faceG} material={R.fDay} position={[0, 0, 0.126]} />
      {/* hands */}
      <group position={[0, 0, 0.15]} rotation={[0, 0, -big * Math.PI * 2]}>
        <mesh material={R.handM} position={[0, 0.3, 0]}><boxGeometry args={[0.05, 0.62, 0.02]} /></mesh>
      </group>
      <group position={[0, 0, 0.17]} rotation={[0, 0, -sec * Math.PI * 2]}>
        <mesh material={R.redM} position={[0, 0.36, 0]}><boxGeometry args={[0.022, 0.92, 0.015]} /></mesh>
        <mesh material={R.redM} position={[0, -0.13, 0]}><boxGeometry args={[0.04, 0.2, 0.015]} /></mesh>
      </group>
      <mesh material={R.chrome} position={[0, 0, 0.19]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.055, 0.055, 0.05, 32]} /></mesh>
      {glass > 0 && <mesh geometry={R.glassG} material={R.glassM} />}
      {/* crown, stem, ring, side pusher */}
      <mesh material={R.darkChrome} position={[0, 1.2, 0]}><cylinderGeometry args={[0.09, 0.09, 0.16, 32]} /></mesh>
      <mesh material={R.chrome} position={[0, 1.34, 0]}><cylinderGeometry args={[0.19, 0.19, 0.14, 48]} /></mesh>
      <mesh material={R.chrome} position={[0, 1.6, 0]}><torusGeometry args={[0.2, 0.045, 24, 64]} /></mesh>
      <group rotation={[0, 0, -0.75]}>
        <mesh material={R.darkChrome} position={[0, 1.16, 0]}><cylinderGeometry args={[0.07, 0.07, 0.14, 24]} /></mesh>
        <mesh material={R.chrome} position={[0, 1.26, 0]}><cylinderGeometry args={[0.12, 0.12, 0.1, 32]} /></mesh>
      </group>
    </group>
  );
};

/** canvas face with n pips: color map (ivory + dark pips) and bump (pips recessed) */
function dieFace(n: number) {
  const s = 256, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  g.fillStyle = "#f4efe3"; g.fillRect(0, 0, s, s);
  const P: Record<number, [number, number][]> = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]],
    5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.27, .23], [.73, .23], [.27, .5], [.73, .5], [.27, .77], [.73, .77]] };
  const b = document.createElement("canvas"); b.width = b.height = s; const gb = b.getContext("2d")!; gb.fillStyle = "#fff"; gb.fillRect(0, 0, s, s);
  for (const [x, y] of P[n]) {
    const r = n === 1 ? 30 : 22;
    const gr = g.createRadialGradient(x * s - 4, y * s - 4, 2, x * s, y * s, r);
    gr.addColorStop(0, n === 1 ? "#b0201c" : "#1a1a1a"); gr.addColorStop(1, n === 1 ? "#6d100c" : "#3a3a3a");
    g.fillStyle = gr; g.beginPath(); g.arc(x * s, y * s, r, 0, Math.PI * 2); g.fill();
    const gg = gb.createRadialGradient(x * s, y * s, 0, x * s, y * s, r + 2); gg.addColorStop(0, "#000"); gg.addColorStop(0.8, "#222"); gg.addColorStop(1, "#fff");
    gb.fillStyle = gg; gb.beginPath(); gb.arc(x * s, y * s, r + 2, 0, Math.PI * 2); gb.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const tb = new THREE.CanvasTexture(b);
  return new THREE.MeshPhysicalMaterial({ map: t, bumpMap: tb, bumpScale: 3, roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.2 });
}
// BoxGeometry face order: +x, −x, +y, −y, +z, −z → opposite faces sum to 7
const FACES = [3, 4, 1, 6, 2, 5];
export const Die: React.FC<{ size?: number }> = ({ size = 1 }) => {
  const { geo, mats } = useMemo(() => ({ geo: new RoundedBoxGeometry(1, 1, 1, 6, 0.12), mats: FACES.map(dieFace) }), []);
  return <mesh geometry={geo} material={mats} scale={size} castShadow />;
};
/** rotation (Euler XYZ) that shows face value v on top (+y) */
export const faceUp: Record<number, [number, number, number]> = { 1: [0, 0, 0], 6: [Math.PI, 0, 0], 2: [-Math.PI / 2, 0, 0], 5: [Math.PI / 2, 0, 0], 3: [0, 0, Math.PI / 2], 4: [0, 0, -Math.PI / 2] };

export const Felt: React.FC<{ size?: number; color?: string }> = ({ size = 30, color = "#1f5a3a" }) => {
  const mat = useMemo(() => {
    const s = 512, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
    g.fillStyle = color; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 26000; i++) { const x = random(`fx${i}`) * s, y = random(`fy${i}`) * s, l = random(`fl${i}`) * 0.12; g.fillStyle = random(`fc${i}`) < 0.5 ? `rgba(255,255,255,${l * 0.35})` : `rgba(0,0,0,${l})`; g.fillRect(x, y, 1.5, 1.5); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 8); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, metalness: 0 });
  }, [color]);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} material={mat} receiveShadow><planeGeometry args={[size, size]} /></mesh>;
};
