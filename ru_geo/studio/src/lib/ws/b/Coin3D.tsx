import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill } from "remotion";
import { CameraRig, Cam } from "../../three/CameraRig";
import { GLSetup } from "../../three/env";
import { Hdri } from "../../three/Hdri";

/**
 * SP9 «Две стороны монеты» — a heavy worn 3D coin (PBR silver-bronze, HDRI reflections, lathe rim with reeded edge).
 * Face A / face B carry an embossed word + an arrow (up = больше аварий, down = меньше) drawn into colour + bump maps.
 * Drive it from the frame: `flip` (rad about the coin's horizontal axis: 0 = face A to camera, π = face B), `spin` (rad about the
 * vertical axis), `tilt` (rad toward the camera, a coin settling on a table), `y` (lift). Units: coin radius 1.
 *   <CoinScene flip={...} spin={...} a={{ word: "УТРО", up: true }} b={{ word: "ВЕЧЕР", up: false }} />
 */
export type CoinFace = { word: string; up: boolean; sub?: string };
function faceTex(face: CoinFace, kind: "color" | "bump") {
  const s = 1024, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  const bump = kind === "bump";
  g.fillStyle = bump ? "#7a7a7a" : "#b9b1a2"; g.fillRect(0, 0, s, s);
  // worn: soft blotches + fine concentric turning marks
  for (let i = 0; i < 260; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * s, y = (Math.sin(i * 78.233) * 12543.11 % 1 + 1) % 1 * s, r = 20 + (i % 7) * 18;
    const gr = g.createRadialGradient(x, y, 0, x, y, r); const a = bump ? 0.05 : 0.08;
    gr.addColorStop(0, i % 2 ? `rgba(60,50,40,${a})` : `rgba(255,250,240,${a})`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  g.lineWidth = 1; g.strokeStyle = bump ? "rgba(255,255,255,0.05)" : "rgba(80,70,60,0.06)";
  for (let r = 14; r < s / 2; r += 4) { g.beginPath(); g.arc(s / 2, s / 2, r, 0, Math.PI * 2); g.stroke(); }
  // inner ring of beads
  g.fillStyle = bump ? "#d8d8d8" : "#8d8475";
  for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; g.beginPath(); g.arc(s / 2 + Math.cos(a) * s * 0.43, s / 2 + Math.sin(a) * s * 0.43, 7, 0, Math.PI * 2); g.fill(); }
  const ink = bump ? "#ffffff" : "#2a2521";
  // arrow
  g.save(); g.translate(s / 2, s * 0.33); if (!face.up) g.rotate(Math.PI);
  g.fillStyle = face.up ? (bump ? ink : "#8c2a2a") : (bump ? ink : "#1f5a57");
  g.beginPath(); g.moveTo(0, -120); g.lineTo(95, 0); g.lineTo(38, 0); g.lineTo(38, 110); g.lineTo(-38, 110); g.lineTo(-38, 0); g.lineTo(-95, 0); g.closePath(); g.fill();
  g.restore();
  g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle";
  const fs = face.word.length > 4 ? 170 : 200;
  g.font = `900 ${fs}px Montserrat, sans-serif`; g.fillText(face.word, s / 2, s * 0.62);
  if (face.sub) { g.font = `800 70px Montserrat, sans-serif`; g.fillText(face.sub, s / 2, s * 0.77); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = bump ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export const Coin: React.FC<{ a: CoinFace; b: CoinFace; flip: number; spin: number; tilt?: number; y?: number; x?: number; scale?: number }> = ({ a, b, flip, spin, tilt = 0, y = 0, x = 0, scale = 1 }) => {
  const { rim, edge, fa, fb, mRim, mA, mB, mEdge } = useMemo(() => {
    const prof = [[0.9, -0.11], [0.97, -0.115], [1.0, -0.09], [1.0, 0.09], [0.97, 0.115], [0.9, 0.11], [0.88, 0.095], [0.88, -0.095], [0.9, -0.11]].map(([px, py]) => new THREE.Vector2(px, py));
    const rim = new THREE.LatheGeometry(prof, 160); rim.rotateX(Math.PI / 2);
    // reeded edge: thin ridges as a cylinder with a striped bump map
    const ec = document.createElement("canvas"); ec.width = 2048; ec.height = 16; const eg = ec.getContext("2d")!;
    for (let i = 0; i < 2048; i += 8) { eg.fillStyle = "#fff"; eg.fillRect(i, 0, 4, 16); eg.fillStyle = "#333"; eg.fillRect(i + 4, 0, 4, 16); }
    const et = new THREE.CanvasTexture(ec);
    const edge = new THREE.CylinderGeometry(1.002, 1.002, 0.16, 200, 1, true); edge.rotateX(Math.PI / 2);
    const fa = new THREE.CircleGeometry(0.885, 128); fa.translate(0, 0, 0.096);
    const fb = new THREE.CircleGeometry(0.885, 128); fb.rotateY(Math.PI); fb.rotateZ(Math.PI); fb.translate(0, 0, -0.096);
    const base = { color: "#d9cbb2", metalness: 1, roughness: 0.34 };
    const mRim = new THREE.MeshPhysicalMaterial({ ...base, roughness: 0.26, clearcoat: 0.2 });
    const mEdge = new THREE.MeshPhysicalMaterial({ ...base, bumpMap: et, bumpScale: 3 });
    const mk = (f: CoinFace) => new THREE.MeshPhysicalMaterial({ color: "#ffffff", map: faceTex(f, "color"), metalness: 0.85, roughness: 0.4, bumpMap: faceTex(f, "bump"), bumpScale: 5 });
    return { rim, edge, fa, fb, mRim, mA: mk(a), mB: mk(b), mEdge };
  }, [a.word, b.word]);
  return (
    <group position={[x, y, 0]} rotation={[tilt, 0, 0]} scale={scale}>
      <group rotation={[0, spin, 0]}>
        <group rotation={[flip, 0, 0]}>
          <mesh geometry={rim} material={mRim} castShadow />
          <mesh geometry={edge} material={mEdge} castShadow />
          <mesh geometry={fa} material={mA} />
          <mesh geometry={fb} material={mB} />
        </group>
      </group>
    </group>
  );
};

export const CoinScene: React.FC<{
  a: CoinFace; b: CoinFace; flip: number; spin: number; tilt?: number; y?: number; x?: number; cam?: Cam; bg?: React.ReactNode; children?: React.ReactNode;
  shadow?: number; exposure?: number;
}> = ({ a, b, flip, spin, tilt, y = 0, x = 0, cam = { pos: [0, 0.4, 4.2], target: [0, 0, 0], fov: 34 }, bg, children, shadow = 1, exposure = 1.1 }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 70% at 50% 45%, #1c2a3e 0%, #04080f 100%)" }}>
    {bg}
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }}>
      <GLSetup exposure={exposure} />
      <Hdri file="brown_photostudio_02_1k.hdr" intensity={1.25} rotation={0.6} />
      <CameraRig pos={cam.pos} target={cam.target} fov={cam.fov} roll={cam.roll} />
      <directionalLight position={[-3, 4, 4]} intensity={1.2} color="#ffe6c4" />
      <directionalLight position={[4, 1, -3]} intensity={0.9} color="#9cc3ff" />
      <Coin a={a} b={b} flip={flip} spin={spin} tilt={tilt} y={y} x={x} />
      {/* soft contact shadow on an invisible floor */}
      <mesh position={[x, -1.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.3 - Math.min(0.6, Math.max(0, y) * 0.3), 48]} />
        <meshBasicMaterial color="#000" transparent opacity={0.45 * shadow / (1 + Math.max(0, y + 0.2) * 1.5)} depthWrite={false} />
      </mesh>
    </ThreeCanvas>
    {children}
  </AbsoluteFill>
);
