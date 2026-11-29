import { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";

/**
 * Leeuwenhoek's single-lens microscope as a real PBR prop (use with <Hdri/> + <GLSetup/> inside a ThreeCanvas):
 * two riveted hand-hammered brass plates, a glass bead lens in a countersunk hole, and on the back the threaded
 * steel screw that carries the specimen pin (plus focus screw with knurled knob and a handle).
 * Units: 1 = 10 mm (plate ≈ 24 × 44 mm like the Utrecht original). Origin = plate centre, +z = eye side, lens at LENS.
 * `glow` (0..1) lights the window behind the lens (the bright disc you see when you hold it to the eye).
 */
export const LENS: [number, number, number] = [0, 1.45, 0];
export const PLATE_W = 2.4, PLATE_H = 4.4;

function hammeredTexture(seed: string) {
  const s = 512, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  g.fillStyle = "#808080"; g.fillRect(0, 0, s, s);
  // hammer dents: many soft radial blobs
  for (let i = 0; i < 900; i++) {
    const x = random(`${seed}x${i}`) * s, y = random(`${seed}y${i}`) * s, r = 6 + random(`${seed}r${i}`) * 22;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const v = random(`${seed}v${i}`) < 0.5 ? 0 : 255;
    gr.addColorStop(0, `rgba(${v},${v},${v},0.10)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  // fine file scratches
  g.globalAlpha = 0.06;
  for (let i = 0; i < 420; i++) {
    const y = random(`${seed}sy${i}`) * s, x = random(`${seed}sx${i}`) * s, L = 30 + random(`${seed}sl${i}`) * 160;
    g.strokeStyle = random(`${seed}sc${i}`) < 0.5 ? "#000" : "#fff"; g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y + (random(`${seed}sd${i}`) - 0.5) * 6); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t;
}
function patinaTexture(seed: string) {
  // colour variation: darker oxidised edges/spots on warm brass
  const s = 512, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  g.fillStyle = "#d3a659"; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 260; i++) {
    const x = random(`${seed}px${i}`) * s, y = random(`${seed}py${i}`) * s, r = 10 + random(`${seed}pr${i}`) * 60;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const dark = random(`${seed}pd${i}`) < 0.6;
    gr.addColorStop(0, dark ? "rgba(110,70,25,0.22)" : "rgba(255,225,150,0.18)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function glowTexture() {
  const s = 256, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  gr.addColorStop(0, "rgba(255,248,225,1)"); gr.addColorStop(0.25, "rgba(255,226,170,.75)"); gr.addColorStop(0.6, "rgba(255,190,110,.18)"); gr.addColorStop(1, "rgba(255,170,90,0)");
  g.fillStyle = gr; g.fillRect(0, 0, s, s); return new THREE.CanvasTexture(c);
}

function plateShape() {
  const w = PLATE_W / 2, h = PLATE_H / 2, r = 0.42;
  const s = new THREE.Shape();
  s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r * 1.6);
  s.quadraticCurveTo(w, h, w - r * 1.6, h); s.lineTo(-w + r * 1.6, h); s.quadraticCurveTo(-w, h, -w, h - r * 1.6); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
  const hole = new THREE.Path(); hole.absarc(LENS[0], LENS[1], 0.075, 0, Math.PI * 2, true); s.holes.push(hole);
  return s;
}
/** Helical thread around a rod (axis = y), from y0 to y1. */
function threadGeometry(r: number, y0: number, y1: number, pitch: number, tube: number) {
  const turns = (y1 - y0) / pitch;
  const pts: THREE.Vector3[] = [];
  const N = Math.ceil(turns * 24);
  for (let i = 0; i <= N; i++) { const a = (i / N) * turns * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, y0 + (i / N) * (y1 - y0), Math.sin(a) * r)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N * 2, tube, 6, false);
}

export const LeeuwenhoekMicroscope: React.FC<{ glow?: number; pin?: number }> = ({ glow = 0.6, pin = 1 }) => {
  const m = useMemo(() => {
    const bump = hammeredTexture("lwb"), pat = patinaTexture("lwp");
    bump.repeat.set(1.2, 1.2); pat.repeat.set(1, 1);
    const brass = new THREE.MeshPhysicalMaterial({ color: "#ffffff", map: pat, metalness: 1, roughness: 0.34, bumpMap: bump, bumpScale: 2.2, clearcoat: 0.25, clearcoatRoughness: 0.45 });
    const brassEdge = new THREE.MeshPhysicalMaterial({ color: "#d9ad62", metalness: 1, roughness: 0.22 });
    const steel = new THREE.MeshPhysicalMaterial({ color: "#c9c3b6", metalness: 1, roughness: 0.3, bumpMap: bump, bumpScale: 0.8 });
    const glass = new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0, roughness: 0.02, transmission: 1, thickness: 0.17, ior: 1.52, attenuationColor: new THREE.Color("#e8f6ff"), attenuationDistance: 2, envMapIntensity: 1.6, specularIntensity: 1, clearcoat: 1 });
    const plate = new THREE.ExtrudeGeometry(plateShape(), { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.014, bevelSegments: 3, curveSegments: 48 });
    plate.translate(0, 0, -0.015);
    const glowMat = new THREE.SpriteMaterial({ map: glowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    return { brass, brassEdge, steel, glass, plate, glowMat, thread: threadGeometry(0.062, -3.0, 0.62, 0.075, 0.016), thread2: threadGeometry(0.05, -0.78, -0.12, 0.06, 0.013) };
  }, []);
  m.glowMat.opacity = glow;
  const rivets: [number, number][] = [[-0.82, -1.75], [0.82, -1.75], [-0.82, 0.25], [0.82, 0.25], [-0.55, 1.85], [0.55, 1.85]];
  return (
    <group>
      {/* two hammered brass plates, riveted together */}
      <mesh geometry={m.plate} material={m.brass} position={[0, 0, 0.045]} />
      <mesh geometry={m.plate} material={m.brass} position={[0, 0, -0.045]} rotation={[0, 0, 0]} />
      {rivets.map(([x, y], i) => (
        <group key={i}>
          <mesh position={[x, y, 0.078]} scale={[1, 1, 0.45]} material={m.brassEdge}><sphereGeometry args={[0.07, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
          <mesh position={[x, y, -0.078]} rotation={[Math.PI, 0, 0]} scale={[1, 1, 0.45]} material={m.brassEdge}><sphereGeometry args={[0.07, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        </group>
      ))}
      {/* countersunk dimple + the glass bead lens */}
      <mesh position={[LENS[0], LENS[1], 0.07]} material={m.brassEdge}><torusGeometry args={[0.12, 0.028, 16, 48]} /></mesh>
      <mesh position={[LENS[0], LENS[1], -0.07]} material={m.brassEdge}><torusGeometry args={[0.11, 0.022, 16, 48]} /></mesh>
      <mesh position={LENS} material={m.glass}><sphereGeometry args={[0.085, 48, 32]} /></mesh>
      <sprite position={[LENS[0], LENS[1], -0.5]} scale={[0.75, 0.75, 1]} material={m.glowMat} />
      {/* back: lower bracket that holds the long screw */}
      <mesh position={[0, -1.72, -0.2]} material={m.brass}><boxGeometry args={[0.5, 0.22, 0.3]} /></mesh>
      {/* long threaded steel screw (axis y) */}
      <group position={[0, 0, -0.33]}>
        <mesh position={[0, -1.19, 0]} material={m.steel}><cylinderGeometry args={[0.052, 0.052, 3.62, 20]} /></mesh>
        <mesh geometry={m.thread} material={m.steel} />
        {/* handle knob at the bottom */}
        <mesh position={[0, -3.12, 0]} material={m.brassEdge}><cylinderGeometry args={[0.13, 0.15, 0.28, 32]} /></mesh>
        {/* specimen stage on top of the screw */}
        <mesh position={[0, 0.78, 0]} material={m.brass}><boxGeometry args={[0.6, 0.3, 0.24]} /></mesh>
        {/* specimen pin: rises from the stage to just behind the lens */}
        <group position={[0, 0.93, 0.03]} rotation={[0.32, 0, 0]} scale={[1, pin, 1]}>
          <mesh position={[0, 0.26, 0]} material={m.steel}><cylinderGeometry args={[0.022, 0.026, 0.52, 12]} /></mesh>
          <mesh position={[0, 0.56, 0]} material={m.steel}><coneGeometry args={[0.022, 0.09, 12]} /></mesh>
        </group>
        {/* focus screw through the stage (axis z) with a knurled knob */}
        <group position={[0.18, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh position={[0, 0.45, 0]} material={m.steel}><cylinderGeometry args={[0.04, 0.04, 0.66, 14]} /></mesh>
          <group position={[0, 0.0, 0]}><mesh geometry={m.thread2} material={m.steel} rotation={[Math.PI, 0, 0]} /></group>
          <mesh position={[0, 0.84, 0]} material={m.brassEdge}><cylinderGeometry args={[0.16, 0.16, 0.12, 28]} /></mesh>
          {Array.from({ length: 28 }, (_, i) => (
            <mesh key={i} position={[Math.cos((i / 28) * Math.PI * 2) * 0.16, 0.84, Math.sin((i / 28) * Math.PI * 2) * 0.16]} material={m.brassEdge}><boxGeometry args={[0.018, 0.12, 0.018]} /></mesh>
          ))}
        </group>
      </group>
    </group>
  );
};
