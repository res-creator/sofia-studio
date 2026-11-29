// «Шесть замков»: a mechanical six-reel counter (slot-machine / combination-lock reels) in PBR. Each reel is a printed paper
// drum between brass rims on a steel axle; it spins (motion-smeared texture) and locks with a mechanical overshoot onto the
// face that names its event; a lamp above it turns lime. Used by c5_month shots «locks» and «reelsNo».
import { useMemo } from "react";
import * as THREE from "three";
import { C } from "../theme";

export const N_FACES = 8;
export const REEL = { R: 1.0, W: 1.8, pitch: 2.15 };
export const reelX = (i: number) => (i - 2.5) * REEL.pitch;
const FACE_PX = 392, STRIP_W = 900;

export type ReelFace = { lines: string[]; num?: string; kind?: "event" | "miss" | "q" | "dash" };
/** angle (rotation.x) that shows face k centred in front of the camera */
export const faceAngle = (k: number) => ((k + 0.5) / N_FACES) * Math.PI * 2;

function drawFace(g: CanvasRenderingContext2D, y: number, face: ReelFace) {
  const h = FACE_PX, w = STRIP_W;
  // paper with a faint print grain + separators
  const grd = g.createLinearGradient(0, y, 0, y + h); grd.addColorStop(0, "#E9DFC9"); grd.addColorStop(0.5, "#F4ECDA"); grd.addColorStop(1, "#E6DAC1");
  g.fillStyle = grd; g.fillRect(0, y, w, h);
  g.fillStyle = "rgba(60,40,20,0.10)"; g.fillRect(0, y, w, 6); g.fillRect(0, y + h - 6, w, 6);
  g.textBaseline = "middle"; g.textAlign = "left";
  if (face.kind === "event") {
    // number badge
    g.fillStyle = "#16181B"; g.beginPath(); g.arc(112, y + h / 2, 74, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#F4ECDA"; g.font = `900 92px Montserrat, sans-serif`; g.textAlign = "center"; g.fillText(face.num ?? "", 112, y + h / 2 + 6);
    g.textAlign = "left"; g.fillStyle = "#15120E";
    const n = face.lines.length, maxW = w - 250;
    let fs = n === 1 ? 118 : 120;
    for (const l of face.lines) { g.font = `900 ${fs}px Montserrat, sans-serif`; const m = g.measureText(l).width; if (m > maxW) fs = Math.floor(fs * maxW / m); }
    g.font = `900 ${fs}px Montserrat, sans-serif`;
    face.lines.forEach((l, i) => g.fillText(l, 222, y + h / 2 + (i - (n - 1) / 2) * fs * 1.02 + 6));
  } else {
    g.textAlign = "center"; g.fillStyle = face.kind === "miss" ? "#2A2622" : "rgba(40,32,24,0.5)"; g.strokeStyle = g.fillStyle as string;
    const cx = w / 2, cy = y + h / 2;
    if (face.kind === "miss") { g.lineWidth = 46; g.lineCap = "round"; g.beginPath(); g.moveTo(cx - 95, cy - 95); g.lineTo(cx + 95, cy + 95); g.moveTo(cx + 95, cy - 95); g.lineTo(cx - 95, cy + 95); g.stroke(); }
    else if (face.kind === "dash") { g.fillRect(cx - 110, cy - 20, 220, 40); }
    else { g.font = `900 220px Montserrat, sans-serif`; g.fillText("?", cx, cy + 12); }
  }
}
function stripCanvas(faces: ReelFace[]) {
  const c = document.createElement("canvas"); c.width = STRIP_W; c.height = FACE_PX * N_FACES; const g = c.getContext("2d")!;
  // face k is centred at angle faceAngle(k); v = angle/2π measured from the canvas BOTTOM (flipY) → canvas row from top
  for (let k = 0; k < N_FACES; k++) drawFace(g, c.height - (k + 1) * FACE_PX, faces[k]);
  return c;
}
function smearCanvas(src: HTMLCanvasElement) {
  const c = document.createElement("canvas"); c.width = src.width; c.height = src.height; const g = c.getContext("2d")!;
  g.fillStyle = "#EDE3CE"; g.fillRect(0, 0, c.width, c.height);
  const n = 26, span = FACE_PX * 1.3;
  for (let i = 0; i < n; i++) { g.globalAlpha = 1 / (i + 1); const dy = (i / (n - 1) - 0.5) * span; g.drawImage(src, 0, dy); g.drawImage(src, 0, dy + (dy > 0 ? -c.height : c.height)); }
  g.globalAlpha = 1; return c;
}
function reelGeometry() {
  const S = 96, { R, W } = REEL, pos: number[] = [], uv: number[] = [], nor: number[] = [], idx: number[] = [];
  for (let i = 0; i <= S; i++) {
    const th = (i / S) * Math.PI * 2;
    for (const j of [0, 1]) {
      const x = -W / 2 + j * W; pos.push(x, R * Math.sin(th), R * Math.cos(th)); nor.push(0, Math.sin(th), Math.cos(th)); uv.push(j, i / S);
    }
  }
  for (let i = 0; i < S; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}

/** Angle of a reel at frame f: spins at `speed` rad/frame, decelerates over `decel` frames and lands on face `target` at frame `lockAt`
 *  with a damped mechanical overshoot. Returns { angle, speed } (speed in rad/frame, for the blur mix). */
export function reelState(f: number, lockAt: number, target: number, o: { decel?: number; speed?: number; spinFrom?: number } = {}) {
  const D = o.decel ?? 16, v = o.speed ?? 0.55, base = faceAngle(target) + Math.PI * 2 * 40;
  const A = (v * D) / 2; // distance covered while decelerating
  if (o.spinFrom !== undefined && f < o.spinFrom) return { angle: faceAngle(target), speed: 0, settled: true };
  let r: number, sp: number;
  if (f < lockAt - D) { r = A + v * (lockAt - D - f); sp = v; }
  else if (f < lockAt) { const u = (lockAt - f) / D; r = A * u * u; sp = (2 * A * u) / D; }
  else { const k = f - lockAt; r = -0.16 * Math.sin(k / 1.6) * Math.exp(-k / 3.2); sp = 0; }
  return { angle: base - r, speed: sp, settled: f >= lockAt };
}

export const Reel: React.FC<{ faces: ReelFace[]; angle: number; speed: number; x: number; lamp: number; idx: number }> = ({ faces, angle, speed, x, lamp, idx }) => {
  const m = useMemo(() => {
    const geo = reelGeometry();
    const c = stripCanvas(faces);
    const sharp = new THREE.CanvasTexture(c); sharp.colorSpace = THREE.SRGBColorSpace; sharp.anisotropy = 8;
    const blurT = new THREE.CanvasTexture(smearCanvas(c)); blurT.colorSpace = THREE.SRGBColorSpace;
    const mSharp = new THREE.MeshStandardMaterial({ map: sharp, roughness: 0.55, metalness: 0 });
    const mBlur = new THREE.MeshStandardMaterial({ map: blurT, roughness: 0.6, metalness: 0, transparent: true });
    const brass = new THREE.MeshPhysicalMaterial({ color: "#C9A060", metalness: 1, roughness: 0.28, clearcoat: 0.4 });
    const steel = new THREE.MeshStandardMaterial({ color: "#B9BEC4", metalness: 1, roughness: 0.22 });
    const lampOff = new THREE.MeshStandardMaterial({ color: "#2A2C22", roughness: 0.3, metalness: 0.2 });
    const lampOn = new THREE.MeshStandardMaterial({ color: C.lime, emissive: new THREE.Color(C.lime), emissiveIntensity: 0.85, roughness: 0.3 });
    return { geo, mSharp, mBlur, brass, steel, lampOff, lampOn };
  }, [faces.map((f) => f.lines.join("/")).join("|")]);
  const blur = Math.min(1, Math.max(0, (speed - 0.05) / 0.12));
  m.mBlur.opacity = blur;
  return (
    <group position={[x, 0, 0]}>
      <group rotation={[angle, 0, 0]}>
        <mesh geometry={m.geo} material={m.mSharp} castShadow receiveShadow visible={blur < 0.98} />
        {blur > 0.02 && <mesh geometry={m.geo} material={m.mBlur} scale={[1.001, 1.002, 1.002]} />}
        {/* knurled brass rims */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[(s * REEL.W) / 2 + s * 0.035, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.brass} castShadow>
            <cylinderGeometry args={[REEL.R * 1.09, REEL.R * 1.09, 0.07, 72]} />
          </mesh>
        ))}
        {/* index notches on the rims (show rotation) */}
        {Array.from({ length: N_FACES }, (_, k) => (
          <mesh key={k} position={[REEL.W / 2 + 0.075, REEL.R * 1.02 * Math.sin(faceAngle(k) + Math.PI / N_FACES), REEL.R * 1.02 * Math.cos(faceAngle(k) + Math.PI / N_FACES)]} material={m.steel}>
            <boxGeometry args={[0.02, 0.05, 0.05]} />
          </mesh>
        ))}
      </group>
      {/* lamp above the reel */}
      <mesh position={[0, REEL.R * 1.42, 0.25]} material={lamp > 0.5 ? m.lampOn : m.lampOff}><sphereGeometry args={[0.13, 32, 16]} /></mesh>
      <mesh position={[0, REEL.R * 1.42, 0.12]} material={m.steel} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.19, 0.19, 0.12, 32]} /></mesh>
      {lamp > 0.5 && <pointLight position={[0, REEL.R * 1.42, 0.55]} color={C.lime} intensity={1.6 * lamp} distance={2.4} decay={2} />}
    </group>
  );
};

/** Housing: dark brushed back plate with number plates and a title plate, steel axle and two rails framing the read-out line. */
function plateCanvas(title: string, lit: boolean) {
  const c = document.createElement("canvas"); c.width = 2048; c.height = 256; const g = c.getContext("2d")!;
  g.fillStyle = "#121315"; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.012 + Math.random() * 0.02})`; g.fillRect(0, Math.random() * 256, 2048, 1); }
  g.strokeStyle = "rgba(255,255,255,.18)"; g.lineWidth = 6; g.strokeRect(10, 10, c.width - 20, c.height - 20);
  g.fillStyle = lit ? C.lime : "rgba(235,228,210,.35)"; g.font = "900 150px Montserrat, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(title, c.width / 2, c.height / 2 + 8);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const Housing: React.FC<{ title: string; titleLit: number }> = ({ title, titleLit }) => {
  const m = useMemo(() => ({
    back: new THREE.MeshStandardMaterial({ color: "#1B1C1F", metalness: 0.85, roughness: 0.42 }),
    steel: new THREE.MeshStandardMaterial({ color: "#C4C8CE", metalness: 1, roughness: 0.18 }),
    off: new THREE.MeshStandardMaterial({ map: plateCanvas(title, false), metalness: 0.6, roughness: 0.35 }),
    on: new THREE.MeshStandardMaterial({ map: plateCanvas(title, true), metalness: 0.6, roughness: 0.35, emissive: new THREE.Color("#ffffff"), emissiveMap: plateCanvas(title, true), emissiveIntensity: 0.9 }),
  }), [title]);
  const span = REEL.pitch * 6 + 0.6;
  return (
    <group>
      <mesh position={[0, 0.35, -1.25]} material={m.back} receiveShadow><boxGeometry args={[span + 0.6, 4.4, 0.3]} /></mesh>
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.steel}><cylinderGeometry args={[0.07, 0.07, span, 24]} /></mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, s * REEL.R * 0.52, REEL.R + 0.12]} rotation={[0, 0, Math.PI / 2]} material={m.steel} castShadow>
          <cylinderGeometry args={[0.045, 0.045, span, 24]} />
        </mesh>
      ))}
      {/* side posts */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[(s * span) / 2, 0.1, -0.4]} material={m.back} castShadow><boxGeometry args={[0.28, 3.4, 1.9]} /></mesh>
      ))}
      <mesh position={[0, REEL.R * 2.05, -0.95]} material={titleLit > 0.5 ? m.on : m.off}><boxGeometry args={[6.4, 0.8, 0.12]} /></mesh>
    </group>
  );
};
