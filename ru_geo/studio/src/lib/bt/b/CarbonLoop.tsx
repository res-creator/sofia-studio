// SP11 «ДВА УГЛЕРОДА» (Builder B, chapter 4) — a miniature museum diorama block (the same figurine world as Миша's street):
//   top: a wheat patch, a bun on a plate, Миша the figurine (CourierFigure, parked bike), sky above;
//   front face = a geological cut: grass, soil, rock and a black oil lens pressed into the rock, a thin well pipe rising from it.
// GREEN carbon dot runs a closed loop: field → bun → Миша → air → field (the loan that comes back).
// ORANGE carbon dots (fossil) leave the oil through the pipe and PILE UP in the air above — they never go back.
//   <ThreeCanvas …><CarbonLoop t={f/30} cam={cam} loopP={0..1 (any real, wraps)} fossil={0..1} fossilN={n} /></ThreeCanvas>
// 2D labels: CL_POINTS (world points) + project(p, cam).
import React, { useMemo } from "react";
import * as THREE from "three";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup, StudioEnv } from "../../three/env";
import { CourierFigure } from "../Courier3D";
import { BT } from "../theme";

const MISHA = { pos: [0.75, 0, 0.15] as [number, number, number], ry: -0.75, s: 0.78 };
const rotY = (p: [number, number, number], a: number): [number, number, number] => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
const mishaPt = (local: [number, number, number]): [number, number, number] => {
  const r = rotY(local, MISHA.ry); return [MISHA.pos[0] + r[0] * MISHA.s, MISHA.pos[1] + r[1] * MISHA.s, MISHA.pos[2] + r[2] * MISHA.s];
};
export const CL_POINTS = {
  field: [-2.1, 1.05, -0.2] as [number, number, number],
  bun: [-0.35, 0.3, 1.3] as [number, number, number],
  misha: mishaPt([0.45, 1.58, 0]),
  air: [0.2, 2.75, -0.9] as [number, number, number],
  oil: [2.45, -1.25, 2.0] as [number, number, number],
  pipeTop: [2.55, 0.95, 1.35] as [number, number, number],
  cloud: [1.9, 2.55, -0.2] as [number, number, number],
};
const LOOP = new THREE.CatmullRomCurve3([
  CL_POINTS.field, [-1.3, 0.75, 0.9], CL_POINTS.bun, [0.25, 0.75, 1.15], CL_POINTS.misha, [0.75, 2.2, -0.3], CL_POINTS.air, [-1.3, 2.4, -0.9], [-2.2, 1.7, -0.6],
].map((p) => new THREE.Vector3(...(p as [number, number, number]))), true, "catmullrom", 0.5);
export const loopPoint = (p: number): [number, number, number] => { const v = LOOP.getPointAt(((p % 1) + 1) % 1); return [v.x, v.y, v.z]; };

function glowTex(rgb: string) {
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(0.25, `rgba(${rgb},0.55)`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const Glow: React.FC<{ p: [number, number, number]; s: number; tex: THREE.Texture; o?: number }> = ({ p, s, tex, o = 1 }) => (
  <sprite position={p} scale={[s, s, s]}><spriteMaterial map={tex} transparent opacity={o} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></sprite>
);

const M = (c: string, r = 0.85, m = 0) => <meshStandardMaterial color={c} roughness={r} metalness={m} />;

const Wheat: React.FC<{ t: number }> = ({ t }) => {
  const { stalks, heads, data } = useMemo(() => {
    let s = 21; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const d = Array.from({ length: 340 }, () => ({ x: -3.3 + r() * 2.45, z: -1.85 + r() * 3.0, h: 0.75 + r() * 0.35, ph: r() * 6.28 }))
      .filter((q) => !(q.x > -1.0 && q.z > 0.6));
    const st = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.008, 0.012, 1, 5), new THREE.MeshStandardMaterial({ color: "#C9A24E", roughness: 0.8 }), d.length);
    const hd = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: BT.wheat, roughness: 0.6 }), d.length);
    st.castShadow = hd.castShadow = true;
    return { stalks: st, heads: hd, data: d };
  }, []);
  const o = new THREE.Object3D();
  data.forEach((q, i) => {
    const sway = Math.sin(t * 1.6 + q.ph + q.x) * 0.06;
    o.position.set(q.x + sway * q.h * 0.5, q.h / 2, q.z); o.rotation.set(0, 0, -sway); o.scale.set(1, q.h, 1); o.updateMatrix(); stalks.setMatrixAt(i, o.matrix);
    o.position.set(q.x + sway * q.h, q.h + 0.06, q.z); o.rotation.set(0, 0, -sway); o.scale.set(0.035, 0.11, 0.035); o.updateMatrix(); heads.setMatrixAt(i, o.matrix);
  });
  stalks.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = true;
  return <><primitive object={stalks} /><primitive object={heads} /></>;
};

export const CarbonLoop: React.FC<{ t: number; cam: Cam; loopP: number; trail?: number; fossil?: number; fossilN?: number; misha?: number; exposure?: number }> = ({
  t, cam, loopP, trail = 0.22, fossil = 0, fossilN = 0, misha = 0, exposure = 1.0,
}) => {
  const gTex = useMemo(() => glowTex("140,235,110"), []), oTex = useMemo(() => glowTex("255,140,50"), []);
  const slots = useMemo(() => { let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: 90 }, () => { const a = r() * 6.28, b = r() * 2 - 1, q = Math.sqrt(1 - b * b), rr = Math.cbrt(r());
      return [CL_POINTS.cloud[0] + Math.cos(a) * q * 1.35 * rr, CL_POINTS.cloud[1] + b * 0.45 * rr, CL_POINTS.cloud[2] + Math.sin(a) * q * 0.9 * rr] as [number, number, number]; }); }, []);
  const dots = Array.from({ length: 16 }, (_, i) => loopPoint(loopP - (i / 16) * trail));
  // fossil dots: dot i is born at fossilN = i; travels pipe top → its slot over 1 unit of fossilN
  const fos: { p: [number, number, number]; a: number }[] = [];
  for (let i = 0; i < Math.min(90, Math.ceil(fossilN)); i++) {
    const age = Math.min(1, (fossilN - i) / 1.6), e = 1 - Math.pow(1 - age, 2);
    const a = CL_POINTS.oil, b = CL_POINTS.pipeTop, c = slots[i];
    let p: [number, number, number];
    if (e < 0.35) { const k = e / 0.35; p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
    else { const k = (e - 0.35) / 0.65; p = [b[0] + (c[0] - b[0]) * k, b[1] + (c[1] - b[1]) * k + Math.sin(k * 3.14) * 0.4, b[2] + (c[2] - b[2]) * k]; }
    p = [p[0] + Math.sin(t * 1.3 + i) * 0.03 * age, p[1] + Math.cos(t * 1.1 + i * 2) * 0.03 * age, p[2]];
    fos.push({ p, a: Math.min(1, (fossilN - i) * 4) });
  }
  const haze = Math.min(1, fossilN / 60);
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} />
      <StudioEnv intensity={0.55} room="room" />
      <hemisphereLight args={["#dcecff", "#6b5a40", 0.7]} />
      <directionalLight position={[-5, 8, 6]} intensity={2.6} color="#fff0d8" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6}
        shadow-camera-top={6} shadow-camera-bottom={-6} shadow-bias={-0.0005} />
      <directionalLight position={[4, 2, 6]} intensity={0.6} color="#bcd4ff" />
      {/* the block: grass / soil / rock, front face is the cut */}
      <mesh position={[0, -0.04, 0]} receiveShadow castShadow><boxGeometry args={[7, 0.08, 4]} />{M("#6E9440", 0.95)}</mesh>
      <mesh position={[0, -0.38, 0]} receiveShadow><boxGeometry args={[7, 0.6, 4]} />{M("#6B4A2E", 0.95)}</mesh>
      <mesh position={[0, -1.18, 0]} receiveShadow><boxGeometry args={[7, 1.0, 4]} />{M("#4A4038", 0.9)}</mesh>
      <mesh position={[0, -1.72, 0]}><boxGeometry args={[7.04, 0.08, 4.04]} />{M("#2a241f", 0.6, 0.2)}</mesh>
      {/* oil lens pressed into the rock, poking out of the cut */}
      <mesh position={CL_POINTS.oil} scale={[1.15, 0.3, 0.55]}><sphereGeometry args={[1, 40, 20]} /><meshStandardMaterial color={BT.oil} roughness={0.15} metalness={0.3} /></mesh>
      {/* well pipe + small valve head */}
      <mesh position={[CL_POINTS.pipeTop[0], (CL_POINTS.oil[1] + CL_POINTS.pipeTop[1]) / 2, CL_POINTS.pipeTop[2]]}><cylinderGeometry args={[0.05, 0.05, CL_POINTS.pipeTop[1] - CL_POINTS.oil[1], 12]} />{M("#3a3f46", 0.4, 0.7)}</mesh>
      <mesh position={[CL_POINTS.pipeTop[0], CL_POINTS.pipeTop[1] - 0.05, CL_POINTS.pipeTop[2]]} castShadow><cylinderGeometry args={[0.13, 0.1, 0.16, 16]} />{M("#5a5f66", 0.35, 0.8)}</mesh>
      <Wheat t={t} />
      {/* bun on a plate */}
      <mesh position={[-0.35, 0.02, 1.3]} receiveShadow castShadow><cylinderGeometry args={[0.38, 0.32, 0.04, 32]} />{M("#F2F0EA", 0.4)}</mesh>
      <mesh position={[-0.35, 0.16, 1.3]} scale={[1, 0.62, 1]} castShadow><sphereGeometry args={[0.24, 32, 20]} />{M("#C98A3E", 0.55)}</mesh>
      <mesh position={[-0.35, 0.2, 1.3]} scale={[0.8, 0.45, 0.8]}><sphereGeometry args={[0.24, 24, 16]} />{M("#E0A962", 0.5)}</mesh>
      {/* Миша (figurine), parked */}
      <group position={MISHA.pos} rotation={[0, MISHA.ry, 0]} scale={MISHA.s}><CourierFigure crank={0.6} spin={0} bob={misha * 0.01} /></group>
      {/* green loop: faint dotted path + bright dot with trail */}
      {Array.from({ length: 70 }, (_, i) => { const p = loopPoint(i / 70); return <mesh key={i} position={p}><sphereGeometry args={[0.018, 8, 6]} /><meshBasicMaterial color="#8fe57a" transparent opacity={0.45} toneMapped={false} /></mesh>; })}
      {dots.map((p, i) => <mesh key={`d${i}`} position={p}><sphereGeometry args={[0.075 * (1 - i / 18), 16, 12]} /><meshBasicMaterial color={i === 0 ? "#E9FFD8" : "#7EE06A"} transparent opacity={1 - i / 16} toneMapped={false} /></mesh>)}
      <Glow p={dots[0]} s={0.75} tex={gTex} />
      {/* fossil: orange dots + haze */}
      {fossil > 0 && fos.map((d, i) => <mesh key={`o${i}`} position={d.p}><sphereGeometry args={[0.07, 12, 10]} /><meshBasicMaterial color="#FF9A4A" transparent opacity={d.a * fossil} toneMapped={false} /></mesh>)}
      {fossil > 0 && fos.slice(-6).map((d, i) => <Glow key={`og${i}`} p={d.p} s={0.45} tex={oTex} o={0.7 * fossil} />)}
      {fossil > 0 && <mesh position={CL_POINTS.cloud} scale={[1.6 * (0.5 + haze), 0.6 * (0.5 + haze), 1.1 * (0.5 + haze)]}><sphereGeometry args={[1, 32, 16]} />
        <meshBasicMaterial color="#C8642A" transparent opacity={0.16 * haze * fossil} depthWrite={false} toneMapped={false} /></mesh>}
    </>
  );
};
/** Loop parameter (0..1) of the point on the loop nearest to `pt`. */
export const loopParamOf = (pt: [number, number, number]) => {
  let best = 0, bd = 1e9;
  for (let i = 0; i < 600; i++) { const p = loopPoint(i / 600); const d = (p[0] - pt[0]) ** 2 + (p[1] - pt[1]) ** 2 + (p[2] - pt[2]) ** 2; if (d < bd) { bd = d; best = i / 600; } }
  return best;
};
