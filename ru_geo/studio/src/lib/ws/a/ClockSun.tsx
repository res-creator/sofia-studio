import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill } from "remotion";
import { CameraRig, Cam } from "../../three/CameraRig";
import { GLSetup } from "../../three/env";
import { Hdri } from "../../three/Hdri";

/**
 * SP3 «ПОЛДЕНЬ ОПАЗДЫВАЕТ» — a big wall clock (chrome rim, glass, cream face, black hands). Inside, under the glass, the SUN rides
 * the same dial as a second "hour hand": its angle = SOLAR time, the real hour hand = CLOCK time. When they disagree, a lime arc
 * shows the gap (no numbers). Reused for SP7 (the clock inside the head): ClockMesh without the sun, with `glow`.
 *   <ClockSun clock={12} sun={11.5} gap={1} cam={...} bg={<Footage .../>} />
 * World: clock centred at the origin, radius 1, facing +z. Hours are decimal (12.5 = 12:30).
 */
const TAU = Math.PI * 2;
/** dial angle (clockwise from 12) → three.js rotation.z */
const rotZ = (hours: number) => -((((hours % 12) + 12) % 12) / 12) * TAU;
/** dial angle → ring theta (CCW from +x) */
const theta = (hours: number) => Math.PI / 2 + rotZ(hours);

let faceTex: THREE.Texture | null = null;
const getFace = () => {
  if (faceTex) return faceTex;
  const S = 1024, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(S * 0.45, S * 0.4, 0, S / 2, S / 2, S * 0.55);
  gr.addColorStop(0, "#fbf8f0"); gr.addColorStop(0.75, "#ece6d8"); gr.addColorStop(1, "#cfc6b2");
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  g.translate(S / 2, S / 2);
  for (let i = 0; i < 60; i++) {
    const big = i % 5 === 0; g.save(); g.rotate((i / 60) * TAU);
    g.fillStyle = "#14181d"; if (big) g.fillRect(-9, -S * 0.47, 18, 62); else g.fillRect(-3, -S * 0.47, 6, 24); g.restore();
  }
  g.fillStyle = "#14181d"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 92px Montserrat, Arial, sans-serif";
  for (let h = 1; h <= 12; h++) { const a = (h / 12) * TAU; g.fillText(String(h), Math.sin(a) * S * 0.335, -Math.cos(a) * S * 0.335 + 4); }
  faceTex = new THREE.CanvasTexture(c); faceTex.colorSpace = THREE.SRGBColorSpace; faceTex.anisotropy = 8;
  return faceTex;
};
let glow: THREE.Texture | null = null;
export const glowTexture = () => {
  if (glow) return glow;
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.2, "rgba(255,255,255,0.6)"); gr.addColorStop(0.5, "rgba(255,255,255,0.15)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); glow = new THREE.CanvasTexture(c); return glow;
};

const Hand: React.FC<{ len: number; w: number; z: number; rot: number; color?: string; tail?: number }> = ({ len, w, z, rot, color = "#101317", tail = 0.16 }) => (
  <group rotation={[0, 0, rot]} position={[0, 0, z]}>
    <mesh position={[0, (len - tail) / 2, 0]} castShadow><boxGeometry args={[w, len + tail, 0.018]} /><meshStandardMaterial color={color} metalness={0.3} roughness={0.35} /></mesh>
    <mesh position={[0, len, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[w * 0.72, w * 0.72, 0.018]} /><meshStandardMaterial color={color} metalness={0.3} roughness={0.35} /></mesh>
  </group>
);

export const ClockMesh: React.FC<{
  clock: number; sun?: number | null; sunO?: number; gap?: number; glowAmt?: number; faceDim?: number; second?: number; handColor?: string;
}> = ({ clock, sun = null, sunO = 1, gap = 0, glowAmt = 0, faceDim = 0, second, handColor }) => {
  const face = getFace();
  const gt = glowTexture();
  const sunR = 0.62;
  const sa = sun ?? 0;
  // gap arc from the sun to the hour hand (shorter way)
  let d = ((clock - sa) % 12 + 12) % 12; if (d > 6) d -= 12;
  const t0 = theta(sa), len = -(d / 12) * TAU; // hour hand is clockwise (negative theta) of the sun when clock is later
  const ring = useMemo(() => new THREE.RingGeometry(sunR - 0.05, sunR + 0.05, 64, 1, Math.min(t0, t0 + len), Math.max(1e-4, Math.abs(len))), [t0, len]);
  const faceCol = new THREE.Color("#ffffff").multiplyScalar(1 - faceDim * 0.7);
  return (
    <group>
      {/* case + chrome rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.1]}><cylinderGeometry args={[1.02, 1.04, 0.16, 96]} /><meshStandardMaterial color="#1a1d22" metalness={0.4} roughness={0.5} /></mesh>
      <mesh position={[0, 0, 0.03]}><torusGeometry args={[1.02, 0.075, 32, 128]} /><meshStandardMaterial color="#e8ecf0" metalness={1} roughness={0.12} /></mesh>
      {/* face */}
      <mesh position={[0, 0, 0]} receiveShadow><circleGeometry args={[0.97, 96]} /><meshStandardMaterial map={face} color={faceCol} roughness={0.55} emissive="#fff3dc" emissiveIntensity={glowAmt * 0.35} emissiveMap={face} /></mesh>
      {/* sun under the glass */}
      {sun !== null && (
        <group rotation={[0, 0, rotZ(sun)]}>
          <mesh position={[0, sunR, 0.02]}><circleGeometry args={[0.14, 48]} /><meshBasicMaterial color={new THREE.Color("#FFC35A").multiplyScalar(1.6)} transparent opacity={sunO} toneMapped={false} /></mesh>
          <mesh position={[0, sunR, 0.021]}><circleGeometry args={[0.09, 48]} /><meshBasicMaterial color={new THREE.Color("#FFF4D6").multiplyScalar(1.6)} transparent opacity={sunO} toneMapped={false} /></mesh>
          <sprite position={[0, sunR, 0.03]} scale={[0.9, 0.9, 1]}><spriteMaterial map={gt} color="#FFB547" transparent opacity={0.9 * sunO} blending={THREE.AdditiveBlending} depthWrite={false} /></sprite>
        </group>
      )}
      {gap > 0 && sun !== null && Math.abs(d) > 0.02 && (
        <mesh position={[0, 0, 0.012]} geometry={ring}><meshBasicMaterial color="#D7E012" transparent opacity={gap} toneMapped={false} /></mesh>
      )}
      {/* hands */}
      <Hand len={0.5} w={0.07} z={0.025} rot={rotZ(clock)} color={handColor} />
      <Hand len={0.78} w={0.045} z={0.04} rot={rotZ(clock * 12)} color={handColor} />
      {second !== undefined && <Hand len={0.82} w={0.012} z={0.05} rot={-(second / 60) * TAU} color="#C8384A" tail={0.2} />}
      <mesh position={[0, 0, 0.055]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.045, 0.045, 0.03, 24]} /><meshStandardMaterial color="#101317" metalness={0.6} roughness={0.3} /></mesh>
      {/* glass: faint reflective dome */}
      <mesh position={[0, 0, 0.09]}><circleGeometry args={[1.0, 96]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.08} roughness={0.02} metalness={0} clearcoat={1} envMapIntensity={2.2} depthWrite={false} /></mesh>
      {glowAmt > 0 && <sprite position={[0, 0, -0.2]} scale={[4.2, 4.2, 1]}><spriteMaterial map={gt} color="#ffd9a0" transparent opacity={0.5 * glowAmt} blending={THREE.AdditiveBlending} depthWrite={false} /></sprite>}
    </group>
  );
};

/** Full SP3 scene: 2D background (footage plate) behind a transparent canvas, the clock in 3D with HDRI reflections and a warm key. */
export const ClockSun: React.FC<{
  clock: number; sun?: number | null; sunO?: number; gap?: number; cam: Cam; bg?: React.ReactNode; children?: React.ReactNode;
  clockRot?: [number, number, number]; keyLight?: number; exposure?: number; second?: number;
}> = ({ clock, sun = null, sunO = 1, gap = 0, cam, bg, children, clockRot = [0, 0, 0], keyLight = 1, exposure = 1.0, second }) => (
  <AbsoluteFill style={{ background: "#05080d" }}>
    {bg && <AbsoluteFill>{bg}</AbsoluteFill>}
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }}>
      <GLSetup exposure={exposure} />
      <Hdri file="studio_small_09_1k.hdr" intensity={0.9} />
      <CameraRig pos={cam.pos} target={cam.target} fov={cam.fov ?? 30} roll={cam.roll} near={0.05} far={100} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[-4, 1.2, 3]} intensity={2.2 * keyLight} color="#ffc98a" />
      <directionalLight position={[3, 4, 5]} intensity={0.5} color="#bcd4ff" />
      <group rotation={clockRot}><ClockMesh clock={clock} sun={sun} sunO={sunO} gap={gap} second={second} /></group>
    </ThreeCanvas>
    {children}
  </AbsoluteFill>
);
