// Builder B kit: a real 3D balance (PBR brass on the wood desk for SP11 «Весы цены», chrome in the light studio for SP14 «Весы
// поколений»), with objects that lie on its pans: a thermal receipt, banknote stacks, train tickets and ceramic figurines that can be
// cut to a fraction (½, ¼: the cut face shows, so «4,5» and «1,5» people are literally 4 + half a figure).
//   <ThreeCanvas ...><BalanceStage world="desk" cam={cam}><Balance tilt={t} left={...} right={...} /></BalanceStage></ThreeCanvas>
// Pans stay level (they hang); `tilt` in degrees, positive = RIGHT side down. Use `panPos()` + project() for 2D labels.
import React, { useMemo } from "react";
import * as THREE from "three";
import { interpolate } from "remotion";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup, StudioEnv } from "../../three/env";
import { useTex } from "../Doc3D";
import { clamp } from "../theme";

export const BAL = { pivotY: 1.62, arm: 1.12, hang: 0.82, panR: 0.56 };
type V3 = [number, number, number];

/** World position of a pan's top centre for a given tilt (deg) and side (-1 left, 1 right), balance at `origin`. */
export function panPos(tilt: number, side: -1 | 1, origin: V3 = [0, 0, 0], scale = 1): V3 {
  const a = (tilt * Math.PI) / 180;
  const x = side * BAL.arm * Math.cos(a), y = BAL.pivotY - side * BAL.arm * Math.sin(a) - BAL.hang;
  return [origin[0] + x * scale, origin[1] + (y + 0.035) * scale, origin[2]];
}

/** Damped swing to each new target: events [{at, to}] (frames). Starts at `from`. */
export function swing(f: number, from: number, events: { at: number; to: number }[], k = 0.11, w = 0.32) {
  let v = from, cur = from;
  for (const e of events) {
    if (f < e.at) break;
    const t = f - e.at, d = e.to - cur;
    v = e.to - d * Math.exp(-k * t) * Math.cos(w * t);
    cur = e.to;
  }
  return v;
}

const metal = (world: "desk" | "studio") => world === "desk"
  ? { color: "#C9A25E", metalness: 0.95, roughness: 0.28 }
  : { color: "#E2E6EA", metalness: 1, roughness: 0.16 };

const Pan: React.FC<{ world: "desk" | "studio"; children?: React.ReactNode }> = ({ world, children }) => {
  const dish = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.3, 0.005], [0.48, 0.03], [BAL.panR, 0.075], [BAL.panR + 0.015, 0.08]].map(([a, b]) => new THREE.Vector2(a, b)), 64), []);
  const m = metal(world);
  return (
    <group>
      <mesh geometry={dish} castShadow receiveShadow><meshStandardMaterial {...m} side={THREE.DoubleSide} /></mesh>
      {[0, 1, 2].map((i) => {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const rim = new THREE.Vector3(Math.cos(ang) * BAL.panR * 0.96, 0.08, Math.sin(ang) * BAL.panR * 0.96);
        const top = new THREE.Vector3(0, BAL.hang, 0);
        const mid = rim.clone().add(top).multiplyScalar(0.5); const len = rim.distanceTo(top);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(rim).normalize());
        return <mesh key={i} position={mid} quaternion={q} castShadow><cylinderGeometry args={[0.007, 0.007, len, 6]} /><meshStandardMaterial {...m} /></mesh>;
      })}
      <group position={[0, 0.035, 0]}>{children}</group>
    </group>
  );
};

/** The balance itself (≈ 2.4 units wide, pivot at 1.62). */
export const Balance: React.FC<{ tilt: number; left?: React.ReactNode; right?: React.ReactNode; world?: "desk" | "studio" }> = ({ tilt, left, right, world = "desk" }) => {
  const a = (tilt * Math.PI) / 180;
  const m = metal(world);
  const base = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.42, 0], [0.44, 0.03], [0.36, 0.07], [0.12, 0.12], [0.07, 0.2], [0, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)), 64), []);
  const beam = useMemo(() => {
    const s = new THREE.Shape(); const L = BAL.arm + 0.04;
    s.moveTo(-L, -0.018); s.quadraticCurveTo(0, -0.07, L, -0.018); s.lineTo(L, 0.018); s.quadraticCurveTo(0, 0.085, -L, 0.018); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }); g.translate(0, 0, -0.025); return g;
  }, []);
  const ends = ([-1, 1] as const).map((sd) => [sd * BAL.arm * Math.cos(a), BAL.pivotY - sd * BAL.arm * Math.sin(a)] as const);
  return (
    <group>
      <mesh geometry={base} castShadow receiveShadow><meshStandardMaterial {...m} /></mesh>
      <mesh position={[0, 0.2 + (BAL.pivotY - 0.2) / 2, 0]} castShadow><cylinderGeometry args={[0.035, 0.05, BAL.pivotY - 0.2, 24]} /><meshStandardMaterial {...m} /></mesh>
      {/* pointer + pivot */}
      <group position={[0, BAL.pivotY, 0]} rotation={[0, 0, -a]}>
        <mesh geometry={beam} castShadow><meshStandardMaterial {...m} /></mesh>
        <mesh position={[0, 0.2, 0]} castShadow><coneGeometry args={[0.025, 0.36, 12]} /><meshStandardMaterial {...m} /></mesh>
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * BAL.arm, 0, 0]} castShadow><sphereGeometry args={[0.04, 16, 12]} /><meshStandardMaterial {...m} /></mesh>)}
      </group>
      <mesh position={[0, BAL.pivotY, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.06, 0.06, 0.1, 24]} /><meshStandardMaterial {...m} /></mesh>
      {ends.map(([x, y], i) => (
        <group key={i} position={[x, y - BAL.hang, 0]}><Pan world={world}>{i === 0 ? left : right}</Pan></group>
      ))}
    </group>
  );
};

function canvasTex(W: number, H: number, draw: (g: CanvasRenderingContext2D, W: number, H: number) => void) {
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!; draw(g, W, H);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Thermal receipt lying (slightly curled) on a pan. lines: [text, px size, bold]. */
export const Receipt3D: React.FC<{ lines: [string, number, boolean?][]; w?: number; h?: number; rot?: number; pos?: V3 }> = ({ lines, w = 0.46, h = 0.78, rot = 0.25, pos = [0, 0.01, 0] }) => {
  const tex = useMemo(() => canvasTex(460, 780, (g, W, H) => {
    g.fillStyle = "#FBFAF6"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(90,80,60,${Math.random() * 0.05})`; g.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5); }
    g.fillStyle = "#1d1d1d"; g.textAlign = "center"; let y = 60;
    for (const [t, s, b] of lines) { g.font = `${b ? 900 : 600} ${s}px ${b ? "Montserrat" : "'Golos Text'"}, sans-serif`; y += s * 1.05; g.fillText(t, W / 2, y); y += s * 0.35; }
    g.setLineDash([6, 8]); g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(30, H - 50); g.lineTo(W - 30, H - 50); g.stroke();
  }), [lines.map((l) => l[0]).join("|")]);
  const geo = useMemo(() => { const gg = new THREE.PlaneGeometry(w, h, 12, 24); const p = gg.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i) / h + 0.5; p.setZ(i, 0.05 * Math.pow(Math.max(0, y - 0.7) / 0.3, 2) + 0.012 * Math.sin(y * 9)); }
    gg.computeVertexNormals(); return gg; }, [w, h]);
  return <mesh geometry={geo} position={pos} rotation={[-Math.PI / 2, 0, rot]} castShadow receiveShadow><meshStandardMaterial map={tex} roughness={0.8} side={THREE.DoubleSide} /></mesh>;
};

/** Generic banknote (no real currency design): rose paper, guilloche lines, «¥» and a value. */
export function useBillTex(value: string, tint = "#E7A3A0") {
  return useMemo(() => canvasTex(512, 240, (g, W, H) => {
    g.fillStyle = tint; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(120,30,40,.35)"; g.lineWidth = 2;
    for (let i = 0; i < 18; i++) { g.beginPath(); for (let x = 0; x <= W; x += 8) g.lineTo(x, 40 + i * 9 + 10 * Math.sin(x / 30 + i)); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(W * 0.75, H / 2, 60, 80, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#7A1F2B"; g.font = "900 92px Montserrat, sans-serif"; g.textAlign = "left"; g.fillText(value, 30, 110);
    g.font = "900 70px Montserrat, sans-serif"; g.textAlign = "center"; g.fillText("¥", W * 0.75, H / 2 + 26);
    g.strokeStyle = "#7A1F2B"; g.lineWidth = 6; g.strokeRect(10, 10, W - 20, H - 20);
  }), [value, tint]);
}

/** Stack of `n` notes with a paper band. `lift` (0..1) per note from the top: notes fly away when they leave the stack. */
export const BillStack: React.FC<{ n: number; pos?: V3; rot?: number; band?: boolean; drop?: number; leave?: number[] }> = ({ n, pos = [0, 0, 0], rot = 0.1, band = true, drop = 0, leave = [] }) => {
  const tex = useBillTex("100");
  const edge = useMemo(() => new THREE.MeshStandardMaterial({ color: "#E9CFC5", roughness: 0.9 }), []);
  const top = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 }), [tex]);
  const mats = [edge, edge, top, edge, edge, edge];
  const th = 0.03;
  return (
    <group position={[pos[0], pos[1] + drop, pos[2]]} rotation={[0, rot, 0]}>
      {Array.from({ length: n }).map((_, i) => {
        const l = leave[n - 1 - i] ?? 0; // leave[0] = top note
        return (
          <mesh key={i} position={[0.01 * Math.sin(i * 2.1) + l * 0.4, th * (i + 0.5) + l * 1.6, 0.01 * Math.cos(i * 1.7)]} rotation={[l * 0.6, 0.04 * Math.sin(i * 3.3) + l * 1.2, l * 0.3]}
            material={mats} castShadow receiveShadow visible={l < 0.98}>
            <boxGeometry args={[0.56, th, 0.27]} />
          </mesh>
        );
      })}
      {band && n > 1 && <mesh position={[0.12, th * n / 2, 0]}><boxGeometry args={[0.07, th * n + 0.008, 0.285]} /><meshStandardMaterial color="#F1E6C8" roughness={0.85} /></mesh>}
    </group>
  );
};

/** Train ticket (teal, Вэй's colour) with route text. */
export const Ticket3D: React.FC<{ text: string; sub: string; pos?: V3; rot?: number; drop?: number }> = ({ text, sub, pos = [0, 0, 0], rot = 0, drop = 0 }) => {
  const tex = useMemo(() => canvasTex(600, 280, (g, W, H) => {
    g.fillStyle = "#E8F6F5"; g.fillRect(0, 0, W, H); g.fillStyle = "#19C3C0"; g.fillRect(0, 0, W, 70);
    g.fillStyle = "#fff"; g.font = "900 46px Montserrat, sans-serif"; g.fillText("ПОЕЗД", 24, 52);
    g.fillStyle = "#123"; g.font = "900 84px Montserrat, sans-serif"; g.fillText(text, 24, 170);
    g.font = "600 40px 'Golos Text', sans-serif"; g.fillText(sub, 24, 236);
    g.setLineDash([8, 8]); g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 3; g.beginPath(); g.moveTo(W - 120, 80); g.lineTo(W - 120, H - 10); g.stroke();
  }), [text, sub]);
  return (
    <mesh position={[pos[0], pos[1] + 0.004 + drop, pos[2]]} rotation={[-Math.PI / 2 + drop * 0.4, 0, rot + drop * 0.8]} castShadow receiveShadow>
      <boxGeometry args={[0.5, 0.234, 0.004]} /><meshStandardMaterial map={tex} roughness={0.6} />
    </mesh>
  );
};

/** Ceramic figurine (stylised person, matte glaze). `frac` < 1 cuts it like a cake slice (cut faces shown in `cut` colour). */
const PROFILE: [number, number][] = [[0, 0], [0.13, 0], [0.14, 0.02], [0.12, 0.04], [0.085, 0.07], [0.1, 0.24], [0.115, 0.36], [0.1, 0.4], [0.05, 0.42], [0.04, 0.45],
  [0.075, 0.47], [0.088, 0.52], [0.075, 0.575], [0.04, 0.6], [0, 0.605]];
export const Figurine: React.FC<{ frac?: number; color?: string; cut?: string; pos?: V3; scale?: number; rot?: number; lift?: number; cane?: boolean; opacity?: number }> = ({
  frac = 1, color = "#F4F1EA", cut = "#D7E012", pos = [0, 0, 0], scale = 1, rot = 0, lift = 0, cane = false, opacity = 1,
}) => {
  const phi = Math.PI * 2 * frac;
  const geo = useMemo(() => new THREE.LatheGeometry(PROFILE.map(([x, y]) => new THREE.Vector2(x, y)), 64, 0, phi), [phi]);
  const cap = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); PROFILE.forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(0, PROFILE[PROFILE.length - 1][1]); s.closePath(); return new THREE.ShapeGeometry(s); }, []);
  const tr = opacity < 1;
  return (
    <group position={[pos[0], pos[1] + lift, pos[2]]} rotation={[0, rot, 0]} scale={scale}>
      <mesh geometry={geo} castShadow={!tr} receiveShadow><meshStandardMaterial color={color} roughness={0.42} metalness={0} side={THREE.DoubleSide} transparent={tr} opacity={opacity} /></mesh>
      {frac < 1 && [-Math.PI / 2, phi - Math.PI / 2].map((r, i) => (
        <mesh key={i} geometry={cap} rotation={[0, r, 0]}><meshStandardMaterial color={cut} roughness={0.55} side={THREE.DoubleSide} transparent={tr} opacity={opacity} /></mesh>
      ))}
      {cane && <mesh position={[0.15, 0.2, 0.04]} rotation={[0, 0, 0.12]} castShadow><cylinderGeometry args={[0.012, 0.012, 0.42, 8]} /><meshStandardMaterial color="#6b4527" roughness={0.5} /></mesh>}
    </group>
  );
};

/** Lighting + floor for each world. desk = PBR wood under a warm lamp (as Doc3D); studio = light seamless floor with soft shadows. */
export const BalanceStage: React.FC<{ world: "desk" | "studio"; cam: Cam; children: React.ReactNode }> = ({ world, cam, children }) => (
  <>
    <CameraRig {...cam} />
    <GLSetup exposure={world === "desk" ? 1.05 : 1.0} />
    <StudioEnv intensity={world === "desk" ? 0.6 : 0.9} room="room" />
    {world === "desk" ? <DeskFloor /> : <StudioFloor />}
    {children}
  </>
);

const DeskFloor: React.FC = () => {
  const wood = useTex("hg/tex/wood_diff.jpg", true, 2), nor = useTex("hg/tex/wood_nor.jpg", false, 2), rough = useTex("hg/tex/wood_rough.jpg", false, 2);
  return (
    <>
      <ambientLight intensity={0.14} color="#ffe6c8" />
      <spotLight position={[-2.4, 5.2, 2.6]} angle={0.8} penumbra={0.85} intensity={75} distance={16} decay={2} color="#ffd9a8" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={6} />
      <directionalLight position={[3, 2.5, -3]} intensity={0.45} color="#bcd4ff" />
      <mesh rotation={[-Math.PI / 2, 0, 0.12]} receiveShadow position={[0, -0.002, 0]}>
        <planeGeometry args={[16, 10]} />
        <meshStandardMaterial map={wood} normalMap={nor} roughnessMap={rough} roughness={0.8} normalScale={[0.6, 0.6] as any} />
      </mesh>
    </>
  );
};

const StudioFloor: React.FC = () => (
  <>
    <hemisphereLight args={["#ffffff", "#b9bec3", 0.65]} />
    <directionalLight position={[-3, 6, 4]} intensity={1.6} color="#ffffff" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={8} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} />
    <directionalLight position={[4, 3, -2]} intensity={0.5} color="#dfe8ff" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.001, 0]}>
      <planeGeometry args={[40, 40]} /><shadowMaterial opacity={0.22} />
    </mesh>
  </>
);

export const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as V3;
export const ramp = (f: number, a: number, d: number) => interpolate(f, [a, a + d], [0, 1], clamp);
