import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Stage3D } from "../../../lib/b/Stage";
import { BurjB, satin, taperGeo, triLobe, yShape } from "../../../lib/b/Models";
import { Foundation, frontPile } from "../../../lib/b/Foundation";
import { ChapterCardB, SilverPlaque, SubscribePill, Arrow2D, Label } from "../../../lib/b/Overlays";
import { Cam, project } from "../../../lib/three/CameraRig";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { GhostTower } from "../../../lib/three/TowerModel";
import { RopeCoil } from "../../../lib/three/Scales";
import { Bracket, LimeNumber, Pill } from "../../../lib/Type";
import { C, ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const v3 = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)] as [number, number, number];

/* ---------------- 1.56 chapter card «2 что держит вес» (Г7), icon = 3D bored pile with rebar ---------------- */
const PileIcon: React.FC<{ f: number }> = ({ f }) => {
  const k = interpolate(f, [6, 15], [0, 1], { ...clamp, easing: ease.back });
  const conc = useMemo(() => satin({ color: "#cfd1d2", roughness: 0.78, metalness: 0.02 }), []);
  const steel = useMemo(() => satin({ color: "#9b7a5c", roughness: 0.45, metalness: 0.7 }), []);
  return (
    <group position={[0, 0.62, 0]} scale={0.4 * k} rotation={[0.18, 0.5 + f * 0.012, -0.22]}>
      <mesh material={conc}><cylinderGeometry args={[0.46, 0.46, 2.3, 48]} /></mesh>
      <mesh material={conc} position={[0, -1.15, 0]}><sphereGeometry args={[0.46, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /></mesh>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <mesh key={i} material={steel} position={[Math.cos(a) * 0.34, 1.4, Math.sin(a) * 0.34]}><cylinderGeometry args={[0.028, 0.028, 0.55, 8]} /></mesh>;
      })}
      <mesh material={steel} position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.34, 0.022, 8, 48]} /></mesh>
    </group>
  );
};
export const S2Card: React.FC = () => <ChapterCardB num="2" word="что держит вес" id="c2card" dur={87} icon={(f) => <PileIcon f={f} />} />;

/* ---------------- 2.01 floor slabs fall one on another (Г3 + Г1), the bottom one reddens on every impact ---------------- */
export const S2Slabs: React.FC = () => {
  const f = useCurrentFrame();
  const N = 6, T = (i: number) => 4 + i * 11;
  const slabGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(yShape([1.35, 1.35, 1.35], 0.62), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2, curveSegments: 16 });
    g.rotateX(-Math.PI / 2); return g;
  }, []);
  const landed = Array.from({ length: N - 1 }, (_, i) => f >= T(i + 1)).filter(Boolean).length;
  const red = landed / (N - 1);
  const white = useMemo(() => satin({ color: "#e9edf1", roughness: 0.55 }), []);
  const bottom = satin({ color: new THREE.Color("#e9edf1").lerp(new THREE.Color(C.crimson), red).getStyle(), emissive: new THREE.Color(C.crimson), emissiveIntensity: 0.25 * red, roughness: 0.5 });
  const lastHit = Math.max(...Array.from({ length: N - 1 }, (_, i) => (f >= T(i + 1) ? T(i + 1) : -99)));
  const shake = Math.max(0, 1 - (f - lastHit) / 6) * 0.035;
  const pull = interpolate(f, [0, 93], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [lerp(1.2, 2.6, pull) + Math.sin(f * 3) * shake, lerp(1.0, 2.4, pull) + Math.cos(f * 4) * shake, lerp(4.2, 7.6, pull)], target: [0, lerp(0.35, 0.7, pull), 0], fov: 32 };
  const gap = 0.24;
  return (
    <Stage3D id="s201" cam={cam} seed={21}
      overlay={<>
        {[-1, 1].map((s, k) => {
          const a = project([s * 1.9, 1.75, 0], cam), b = project([s * 1.9, 0.3, 0], cam);
          return <Arrow2D key={k} a={a} b={b} start={64 + k * 3} w={9} color={C.crimson} />;
        })}
      </>}>
      {Array.from({ length: N }, (_, i) => {
        const rest = i * gap; const t0 = T(i);
        const y = i === 0 ? 0 : interpolate(f, [t0 - 8, t0, t0 + 3, t0 + 7], [rest + 4.5, rest, rest + 0.05, rest], { ...clamp, easing: ease.in });
        const sq = i === 0 ? 1 - Math.max(0, 1 - (f - lastHit) / 5) * 0.08 * (f >= T(1) ? 1 : 0) : 1;
        return f >= t0 - 8 || i === 0 ? <mesh key={i} geometry={slabGeo} material={i === 0 ? bottom : white} position={[0, y, 0]} rotation={[0, 0.35, 0]} scale={[1, sq, 1]} /> : null;
      })}
      <GroundShadow position={[0, -0.01, 0]} size={[4.5, 4.5]} opacity={0.7} />
    </Stage3D>
  );
};

/* ---------------- 2.03 camera goes under the ground: raft, 192 piles grow down in rings, counter, ≈43 м ---------------- */
const S10 = 10;
const FP = frontPile(S10);
export const S2Piles: React.FC = () => {
  const f = useCurrentFrame();
  const dive = interpolate(f, [0, 26], [0, 1], { ...clamp, easing: ease.inOut });
  const orbit = interpolate(f, [26, 126], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = {
    pos: [lerp(0, 9, orbit), lerp(9, -2.6, dive), lerp(30, 25, dive) - orbit * 2], target: [lerp(0, 2, orbit), lerp(4, -2.6, dive), 0], fov: 40,
  };
  const prog = (r: number) => interpolate(f, [8 + r * 24, 18 + r * 24], [0, 1], { ...clamp, easing: ease.out });
  const n = Math.round(interpolate(f, [8, 44], [0, 192], clamp));
  const smear = interpolate(f, [4, 13, 22], [0, 10, 0], clamp);
  const top = project([FP.x, -0.37, FP.z], cam), bot = project([FP.x, -0.37 - 4.3, FP.z], cam);
  return (
    <Stage3D id="s203" cam={cam} seed={23} smear={smear} far={600}
      overlay={<>
        {f >= 8 && <div style={{ opacity: interpolate(f, [8, 12], [0, 1], clamp) }}>
          <LimeNumber text={n < 192 ? `${n}` : "192 сваи"} size={104} start={-200} x={150} y={230} />
        </div>}
        {f >= 74 && <Bracket x={1500} yTop={top.y} yBottom={bot.y} start={74} tick={24} />}
        {f >= 74 && <LimeNumber text="≈43 м" size={84} start={82} x={1526} y={(top.y + bot.y) / 2 + 40} />}
      </>}>
      <BurjB scale={S10} rotationY={0} />
      <Foundation S={S10} progress={(r) => prog(r)} highlightOne={interpolate(f, [70, 78], [0, 1], clamp)} />
    </Stage3D>
  );
};

/* ---------------- 2.06 load runs down the pile and spreads into the dense layer; pill «плотный слой» ---------------- */
export const S2Soil: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 99], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [FP.x + lerp(7.5, 6.6, push), lerp(-2.4, -2.7, push), FP.z + lerp(11, 9.8, push)], target: [FP.x, -2.9, FP.z - 2], fov: 38 };
  const P = (y: number, dx = 0, dz = 0) => project([FP.x + dx, y, FP.z + dz], cam);
  const tip = -0.37 - 4.3;
  return (
    <Stage3D id="s206" cam={cam} seed={26} far={600}
      overlay={<>
        {[0, 7, 14].map((s, i) => <Arrow2D key={i} a={P(-0.2 - i * 0.25, 0.55)} b={P(tip + 0.6 + i * 0.1, 0.55)} start={2 + s} draw={14} w={10 - i * 2} color={C.lime} opacity={1 - i * 0.2} />)}
        {[-1.2, -0.6, 0, 0.6, 1.2].map((dx, i) => <Arrow2D key={`f${i}`} a={P(tip + 0.1, dx * 0.15)} b={P(tip - 1.1 - Math.abs(dx) * 0.2, dx * 1.4)} start={30 + i * 2} draw={10} w={7} color={C.lime} curve={0.04 * Math.sign(dx)} />)}
        <Pill text="плотный слой" x={P(-5.8, 3.0).x} y={P(-5.8, 3.0).y} start={18} size={46} dot={C.teal} />
        {f >= 46 && (() => { const a = project([FP.x - 9, -2.2, FP.z - 4], cam), b = project([FP.x + 9, -2.2, FP.z - 4], cam);
          const p = interpolate(f, [46, 60], [0, 1], { ...clamp, easing: ease.out });
          return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><line x1={a.x} y1={a.y} x2={lerp(a.x, b.x, p)} y2={lerp(a.y, b.y, p)} stroke="#fff" strokeWidth={4} strokeDasharray="16 12" opacity={0.85} /></svg>; })()}
      </>}>
      <BurjB scale={S10} />
      <Foundation S={S10} highlightOne={1} dim={0.9} />
    </Stage3D>
  );
};

/* ---------------- 2.08 + 2.09 + 2.10: Y plan from above — hexagonal core, three wings slide in and lock, mutual-support
   arrows, then the plan grows up into the stepped tower (П5 from the drone top-down shot) ---------------- */
const WING_DIR = (k: number) => { const a = Math.PI / 2 + (k * 2 * Math.PI) / 3; return [Math.cos(a), 0, -Math.sin(a)] as [number, number, number]; };
export const S2YPlan: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [70, 104], [0, 1], { ...clamp, easing: ease.inOut });
  const grow = interpolate(f, [126, 196], [0, 1], { ...clamp, easing: ease.inOut });
  const SC = 1.75;
  const cam: Cam = {
    pos: v3(v3([0.01, 8.8, 0.45], [0, 6.4, 7.4], tilt), [0, 12, 30], grow), target: v3([0, 0, 0], [0, 7.5, 0], grow), fov: 34, roll: lerp(0.4, 0, Math.min(1, tilt + grow)),
  };
  const wingGeo = useMemo(() => {
    const s = new THREE.Shape(); const w = 0.62, L0 = 0.3, L1 = 1.9;
    s.moveTo(-w / 2, L0); s.lineTo(-w / 2, L1); s.absarc(0, L1, w / 2, Math.PI, 0, true); s.lineTo(w / 2, L0); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    g.rotateX(-Math.PI / 2); return g; // wing points along -z (shape +y → world -z)
  }, []);
  const tealM = useMemo(() => satin({ color: C.teal, roughness: 0.5 }), []);
  const pulse = interpolate(f, [44, 52, 64], [0, 1, 0.35], clamp);
  const coreM = satin({ color: C.crimson, roughness: 0.5, emissive: new THREE.Color(C.crimson), emissiveIntensity: 0.15 + 0.6 * pulse });
  const fadePlan = 1 - interpolate(f, [130, 150], [0, 1], clamp);
  tealM.transparent = coreM.transparent = fadePlan < 1; tealM.opacity = coreM.opacity = fadePlan;
  const arrows = [0, 1, 2].map((k) => {
    const a0 = Math.PI / 2 + (k * 2 * Math.PI) / 3 + 0.5, a1 = Math.PI / 2 + ((k + 1) * 2 * Math.PI) / 3 - 0.5, r = 1.45;
    return { a: project([Math.cos(a0) * r, 0.6, -Math.sin(a0) * r], cam), b: project([Math.cos(a1) * r, 0.6, -Math.sin(a1) * r], cam) };
  });
  const coreH = 0.62;
  return (
    <Stage3D id="s208" cam={cam} seed={28} clipping
      overlay={<>
        {fadePlan > 0.05 && arrows.map((ar, k) => <Arrow2D key={k} a={ar.a} b={ar.b} start={84 + k * 7} draw={10} w={7} color="#ffffff" dashed curve={-0.32} opacity={fadePlan} />)}
        {fadePlan > 0.05 && [0, 1, 2].map((k) => { const p = project(WING_DIR(k).map((v) => v * 1.25) as any, cam); return <Label key={k} text={`${k + 1}`} x={p.x} y={p.y - 4} start={126 + k * 5} size={56} anchor="center" opacity={fadePlan} />; })}
      </>}>
      {fadePlan > 0.01 && <group>
        <mesh material={coreM} position={[0, coreH / 2, 0]} scale={[1, interpolate(f, [0, 8], [0.05, 1], { ...clamp, easing: ease.back }), 1]}><cylinderGeometry args={[0.42, 0.42, coreH, 6]} /></mesh>
        {[0, 1, 2].map((k) => {
          const t0 = 6 + k * 9;
          const d = interpolate(f, [t0, t0 + 9], [4.5, 0], { ...clamp, easing: ease.back });
          const dir = WING_DIR(k);
          return f >= t0 ? <mesh key={k} geometry={wingGeo} material={tealM} position={[dir[0] * d, 0, dir[2] * d]} rotation={[0, (k * 2 * Math.PI) / 3, 0]} /> : null;
        })}
      </group>}
      {grow > 0 && <BurjB scale={SC} reveal={Math.max(0.02, grow)} />}
      <GroundShadow position={[0, 0.005, 0]} size={[6, 6]} opacity={0.6} />
    </Stage3D>
  );
};

/* ---------------- 2.11 a plain round column sways, the Y tower stands ---------------- */
export const S2Column: React.FC = () => {
  const f = useCurrentFrame();
  const env = interpolate(f, [4, 14], [0, 1], clamp);
  const sway = Math.sin((f - 4) * 0.22) * 0.045 * env;
  const push = interpolate(f, [0, 81], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [0, 4.0, lerp(15.5, 14.6, push)], target: [0, 3.6, 0], fov: 34 };
  const colM = useMemo(() => satin({ color: "#e4e8ec", roughness: 0.55 }), []);
  const ct = project([-2.6 + Math.sin(sway) * -7, 7.2, 0], cam);
  return (
    <Stage3D id="s211" cam={cam} seed={31}
      overlay={<>
        <Arrow2D a={{ x: ct.x - 120, y: ct.y - 30 }} b={{ x: ct.x + 120, y: ct.y - 30 }} start={12} w={9} color={C.crimson} curve={-0.18} />
        <Arrow2D a={{ x: ct.x + 120, y: ct.y + 20 }} b={{ x: ct.x - 120, y: ct.y + 20 }} start={20} w={9} color={C.crimson} curve={-0.18} />
        <Label text="простая колонна" x={project([-2.6, 0, 0], cam).x} y={project([-2.6, 0, 0], cam).y + 60} start={8} size={40} anchor="center" />
        {(() => { const p = project([2.6, 0, 0], cam); return <Pill text="три крыла" x={p.x} y={p.y + 62} start={30} size={40} dot={C.teal} anchor="center" />; })()}
      </>}>
      <group position={[-2.6, 0, 0]} rotation={[0, 0, sway]}>
        <mesh material={colM} position={[0, 3.6, 0]}><cylinderGeometry args={[0.38, 0.38, 7.2, 48]} /></mesh>
      </group>
      <BurjB position={[2.6, 0, 0]} scale={0.87} rotationY={0.4 + push * 0.15} sway={Math.sin(f * 0.22) * 0.003} />
      <GroundShadow position={[-2.6, 0.01, 0]} size={[2.4, 2.4]} opacity={0.7} />
      <GroundShadow position={[2.6, 0.01, 0]} size={[3.6, 3.6]} opacity={0.7} />
    </Stage3D>
  );
};

/* ---------------- 2.15 concrete pumped up a pipe inside the tower to 606 m; bracket «606 м»; plaque «2008» ---------------- */
export const S2Pipe606: React.FC = () => {
  const f = useCurrentFrame();
  const top = 6.06;
  const head = interpolate(f, [0, 62], [0.3, top], { ...clamp, easing: ease.inOut });
  const wide = interpolate(f, [52, 86], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [lerp(2.2, 1.0, wide), lerp(head - 0.4, 4.4, wide), lerp(6.5, 13.8, wide)], target: [0, lerp(head - 0.1, 4.1, wide), 0], fov: 36 };
  const pipeM = useMemo(() => satin({ color: "#5b6168", metalness: 0.6, roughness: 0.35 }), []);
  const concM = useMemo(() => satin({ color: "#c7bfae", roughness: 0.8, emissive: new THREE.Color("#d7c9a8"), emissiveIntensity: 0.25 }), []);
  const flow = f * 0.09;
  const blobs = Array.from({ length: 40 }, (_, i) => ((i * 0.2 + flow) % 8)).filter((y) => y < head);
  const pb = project([0.95, 0, 0], cam), pt = project([0.95, top, 0], cam);
  const lineA = project([-1.2, top, 0], cam), lineB = project([1.2, top, 0], cam);
  const ring = interpolate(f, [60, 76], [0, 1], clamp);
  const tip = project([0, top, 0], cam);
  return (
    <Stage3D id="s215" cam={cam} seed={35}
      overlay={<>
        <SilverPlaque text="2008" x={250} y={140} size={64} start={2} seed="p2008" />
        {f >= 58 && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <line x1={lineA.x} y1={lineA.y} x2={lerp(lineA.x, lineB.x, interpolate(f, [58, 68], [0, 1], clamp))} y2={lineB.y} stroke={C.lime} strokeWidth={4} strokeDasharray="14 10" />
          <circle cx={tip.x} cy={tip.y} r={10 + ring * 70} fill="none" stroke={C.lime} strokeWidth={5 * (1 - ring)} opacity={1 - ring} />
        </svg>}
        {f >= 40 && <Bracket x={pb.x + 24} yTop={pt.y} yBottom={pb.y} start={40} tick={26} />}
        {f >= 40 && <LimeNumber text="606 м" size={92} start={44} x={pb.x + 48} y={(pb.y + pt.y) / 2 + 40} />}
      </>}>
      <BurjB opacity={0.2} />
      <mesh material={pipeM} position={[0, head / 2, 0]}><cylinderGeometry args={[0.05, 0.05, head, 16, 1, true]} /></mesh>
      {blobs.map((y, i) => <mesh key={i} material={concM} position={[0, y, 0]}><capsuleGeometry args={[0.046, 0.08, 4, 10]} /></mesh>)}
      <mesh material={concM} position={[0, head, 0]}><sphereGeometry args={[0.075, 16, 12]} /></mesh>
      <GroundShadow position={[0, 0.01, 0]} size={[3.5, 3.5]} opacity={0.7} />
    </Stage3D>
  );
};

/* ---------------- 2.19 pipe in section: concrete heats up (thermometer), slows and sets with cracks inside the pipe ---------------- */
const useCrackTex = () => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 256; const g = c.getContext("2d")!;
  g.clearRect(0, 0, 1024, 256);
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  g.strokeStyle = "rgba(25,18,14,.9)"; g.lineCap = "round";
  for (let k = 0; k < 26; k++) {
    let x = rnd() * 1024, y = rnd() * 256; g.lineWidth = 2 + rnd() * 3; g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < 12; s++) { x += (rnd() - 0.5) * 60; y += (rnd() - 0.3) * 30; g.lineTo(x, y); }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}, []);
const useConcreteTex = () => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 512; c.height = 128; const g = c.getContext("2d")!;
  g.fillStyle = "#b3aea5"; g.fillRect(0, 0, 512, 128);
  let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? "70,64,58" : "240,236,228"},${0.15 + rnd() * 0.3})`; g.beginPath(); g.arc(rnd() * 512, rnd() * 128, 1 + rnd() * 4, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(6, 1); return t;
}, []);
export const S2SetPipe: React.FC = () => {
  const f = useCurrentFrame();
  const heat = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: ease.inOut });
  const crack = interpolate(f, [44, 64], [0, 1], clamp);
  // the concrete plug creeps out of the open pipe end, slows down and stops (sets too early)
  const ext = interpolate(f, [0, 52], [0, 0.85], { ...clamp, easing: ease.out });
  const ctex = useConcreteTex(); ctex.repeat.set(4, 14); ctex.offset.y = ext * 0.6;
  const ktex = useCrackTex();
  const push = interpolate(f, [0, 85], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [lerp(4.4, 3.9, push), 1.7, lerp(3.6, 3.2, push)], target: [-0.9, -0.05, 0], fov: 40 };
  const pipeM = useMemo(() => satin({ color: "#8d949b", metalness: 0.75, roughness: 0.32, side: THREE.DoubleSide }), []);
  const hot = new THREE.Color("#b3aea5").lerp(new THREE.Color("#c98c6e"), heat * (1 - crack * 0.4));
  const concM = satin({ map: ctex, color: hot.getStyle(), roughness: 0.85, metalness: 0, emissive: new THREE.Color(C.crimson), emissiveIntensity: 0.16 * heat * (1 - crack) });
  const crackM = useMemo(() => new THREE.MeshBasicMaterial({ map: ktex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), [ktex]);
  crackM.opacity = crack;
  const L = 9;
  return (
    <Stage3D id="s219" cam={cam} seed={39}
      overlay={<Thermometer x={1700} y={230} level={0.3 + 0.62 * heat} start={2} />}>
      <group rotation={[0, 0, Math.PI / 2]}>
        {/* steel pipe: open end at x = 0, running to x = -L */}
        <mesh material={pipeM} position={[0, L / 2, 0]}><cylinderGeometry args={[0.84, 0.84, L, 64, 1, true]} /></mesh>
        <mesh material={pipeM} position={[0, L / 2, 0]}><cylinderGeometry args={[0.76, 0.76, L, 64, 1, true]} /></mesh>
        <mesh material={pipeM} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[0.76, 0.84, 64]} /></mesh>
        {/* concrete plug: side + end face with cracks */}
        <mesh material={concM} position={[0, (L - ext) / 2 - ext / 2 + ext / 2 + (-ext) / 2 + ext / 2, 0]}><cylinderGeometry args={[0.745, 0.745, L + ext, 64]} /></mesh>
        <mesh material={crackM} position={[0, -ext - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.745, 64]} /></mesh>
      </group>
    </Stage3D>
  );
};
const Thermometer: React.FC<{ x: number; y: number; level: number; start: number }> = ({ x, y, level, start }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.back });
  const H = 520, W = 54;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${k})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, borderRadius: W, background: "rgba(255,255,255,.14)", border: "5px solid #fff", boxShadow: "0 10px 30px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: 12, top: 12 + (H - 24) * (1 - level), width: W - 24, height: (H - 24) * level + 40, borderRadius: W, background: `linear-gradient(180deg, ${C.crimsonBright}, ${C.crimson})` }} />
      <div style={{ position: "absolute", left: -21, top: H - 30, width: W + 42, height: W + 42, borderRadius: "50%", background: C.crimson, border: "5px solid #fff", boxShadow: "0 10px 30px rgba(0,0,0,.5)" }} />
      {[0.2, 0.4, 0.6, 0.8].map((t) => <div key={t} style={{ position: "absolute", left: W + 8, top: H * (1 - t), width: 26, height: 4, background: "#fff", opacity: 0.8 }} />)}
    </div>
  );
};

/* ---------------- 2.21 three objects on graphite: steel beam, pile, rope coil; the beam slides back and fades ---------------- */
export const S2Objects: React.FC = () => {
  const f = useCurrentFrame();
  const back = interpolate(f, [18, 34], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [0, 2.1, lerp(9.2, 8.9, f / 48)], target: [0, 0.55, 0], fov: 32 };
  const beamGeo = useMemo(() => {
    const s = new THREE.Shape(); const w = 0.55, h = 0.75, tf = 0.09, tw = 0.07;
    s.moveTo(-w, -h); s.lineTo(w, -h); s.lineTo(w, -h + tf); s.lineTo(tw, -h + tf); s.lineTo(tw, h - tf); s.lineTo(w, h - tf); s.lineTo(w, h); s.lineTo(-w, h); s.lineTo(-w, h - tf); s.lineTo(-tw, h - tf); s.lineTo(-tw, -h + tf); s.lineTo(-w, -h + tf); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 2.6, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 1 }); g.translate(0, 0, -1.3); return g;
  }, []);
  const steelM = satin({ color: new THREE.Color("#7d8a96").lerp(new THREE.Color("#2a2e33"), back * 0.7).getStyle(), metalness: 0.65, roughness: 0.38, transparent: true, opacity: 1 - back * 0.55 });
  const concM = useMemo(() => satin({ color: "#cfd1d2", roughness: 0.78 }), []);
  const pop = (t0: number) => interpolate(f, [t0, t0 + 8], [0, 1], { ...clamp, easing: ease.back });
  return (
    <Stage3D id="s221" cam={cam} bg="graphite" vignette={0.5}>
      <group position={[-2.6, 0.75, -back * 3]} scale={pop(0)} rotation={[0, 0.9, 0]}><mesh geometry={beamGeo} material={steelM} /></group>
      <group position={[0, 1.0, 0]} scale={pop(4)} rotation={[0.1, 0.4, -0.08]}>
        <mesh material={concM}><cylinderGeometry args={[0.42, 0.42, 2.0, 40]} /></mesh>
      </group>
      <group position={[2.6, 0.05, 0]} scale={pop(8)} rotation={[0.25, 0, 0]}><RopeCoil turns={6} radius={0.75} layers={2} /></group>
      <GroundShadow position={[-2.6, 0.0, -back * 3]} size={[3, 3]} opacity={0.6 * (1 - back * 0.6)} />
      <GroundShadow position={[0, 0.0, 0]} size={[2, 2]} opacity={0.6} />
      <GroundShadow position={[2.6, 0.0, 0]} size={[2.6, 2.6]} opacity={0.6} />
    </Stage3D>
  );
};

/* ---------------- 2.23 load profile: thick crimson arrows at the base, thin teal at the top; camera rises ---------------- */
export const S2Loads: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [0, 99], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [0.6, lerp(2.2, 5.6, rise), 12.6], target: [0, lerp(2.6, 5.0, rise), 0], fov: 38 };
  const tint = interpolate(f, [0, 18], [0, 1], clamp);
  const ys = [0.9, 2.1, 3.3, 4.5, 5.7, 6.7];
  return (
    <Stage3D id="s223" cam={cam} seed={43}
      overlay={<>
        {ys.map((y, i) => {
          const k = i / (ys.length - 1);
          const col = new THREE.Color(C.crimson).lerp(new THREE.Color(C.teal), k).getStyle();
          const halfW = lerp(1.15, 0.35, Math.pow(k, 0.8));
          return [-1, 1].map((s) => {
            const a = project([s * (halfW + 0.35), y + 0.55, 0], cam), b = project([s * (halfW + 0.35), y - 0.25, 0], cam);
            return <Arrow2D key={`${i}${s}`} a={a} b={b} start={4 + i * 9} draw={8} w={lerp(14, 4, k)} color={col} />;
          });
        })}
        {(() => { const p = project([1.4, 1.0, 0], cam); return <Pill text="сталь и бетон" x={p.x + 40} y={p.y} start={66} size={42} dot={C.teal} />; })()}
      </>}>
      <BurjB tint={tint} rotationY={0.5} />
      <GroundShadow position={[0, 0.01, 0]} size={[4, 4]} opacity={0.7} />
    </Stage3D>
  );
};

/* ---------------- 2.25 the Burj and a dashed ghost rising above it (no number) ---------------- */
export const S2Ghost: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [34, 66], [0, 1], { ...clamp, easing: ease.inOut });
  const pull = interpolate(f, [0, 108], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [0.4, lerp(4.4, 5.6, pull), lerp(15.6, 17.4, pull)], target: [0.4, lerp(4.6, 5.8, pull), 0], fov: 36 };
  const glow = interpolate(f, [6, 12, 26], [0, 0.5, 0], clamp);
  const a = project([-2.3, 8.28, 0], cam), b = project([3.3, 8.28, 0], cam);
  const g1 = project([1.25, 12.0, 0], cam), g0 = project([1.25, 10.4, 0], cam);
  return (
    <Stage3D id="s225" cam={cam} seed={45}
      overlay={<>
        {f >= 70 && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <line x1={a.x} y1={a.y} x2={lerp(a.x, b.x, interpolate(f, [70, 82], [0, 1], clamp))} y2={b.y} stroke="#fff" strokeWidth={3} strokeDasharray="12 10" opacity={0.8} />
        </svg>}
        <Label text="рекорд сегодня" x={b.x + 14} y={b.y} start={76} size={38} />
        <Arrow2D a={g0} b={g1} start={86} w={8} color="#ffffff" dashed />
      </>}>
      <BurjB position={[-1.1, 0, 0]} rotationY={0.5 + pull * 0.1} emissive={C.lime} emissiveIntensity={glow} />
      <GhostTower position={[1.25, 0, 0]} rotationY={0.5 + pull * 0.1} height={11.2} reveal={Math.max(0.01, rise)} opacity={Math.min(1, rise * 3)} />
      <GroundShadow position={[-1.1, 0.01, 0]} size={[4.5, 3]} opacity={0.75} />
    </Stage3D>
  );
};

/* ---------------- 2.26a the piles under the tower flash lime (foundation) — tilt from below upwards ---------------- */
export const S2PilesFlash: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [0, 42], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [6, lerp(-3.4, -0.6, tilt), 26], target: [1, lerp(-3.6, 1.4, tilt), 0], fov: 42 };
  const glow = 0.9 * (0.45 + 0.55 * Math.abs(Math.sin(f * 0.3))) * interpolate(f, [2, 8], [0, 1], clamp);
  return (
    <Stage3D id="s226a" cam={cam} seed={46} far={600}>
      <BurjB scale={S10} />
      <Foundation S={S10} glow={glow} />
    </Stage3D>
  );
};

/* ---------------- 2.26b a pencil-thin tower sways ---------------- */
export const S2Pencil: React.FC = () => {
  const f = useCurrentFrame();
  const sway = Math.sin(f * 0.26) * 0.06 * interpolate(f, [0, 8], [0, 1], clamp);
  const cam: Cam = { pos: [0, 4.6, 14.8], target: [0, 4.4, 0], fov: 36 };
  const geo = useMemo(() => taperGeo(triLobe(0.32, 0.5, 1.4), 9.0, 80, (t) => Math.max(0.02, 1 - 0.85 * t), 6), []);
  const m = useMemo(() => satin({ color: "#eef1f4", roughness: 0.5 }), []);
  const tp = project([Math.sin(sway) * -9, 8.6, 0], cam);
  return (
    <Stage3D id="s226b" cam={cam} seed={47}
      overlay={<>
        <Arrow2D a={{ x: tp.x - 150, y: tp.y + 20 }} b={{ x: tp.x + 150, y: tp.y + 20 }} start={4} w={9} color={C.crimson} curve={-0.2} />
        <Arrow2D a={{ x: tp.x + 150, y: tp.y + 70 }} b={{ x: tp.x - 150, y: tp.y + 70 }} start={12} w={9} color={C.crimson} curve={-0.2} />
      </>}>
      <group rotation={[0, 0, sway]}><mesh geometry={geo} material={m} /></group>
      <GroundShadow position={[0, 0.01, 0]} size={[2, 2]} opacity={0.7} />
    </Stage3D>
  );
};

/* ---------------- 2.32 light studio: a cup on a saucer tilts, coffee sloshes; red «Подписаться» pops (Г13) ---------------- */
export const S2Cup: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f * 0.2) * 0.11 * interpolate(f, [0, 20], [0.3, 1], clamp);
  const slosh = Math.sin(f * 0.2 - 0.9) * 0.16 * interpolate(f, [0, 20], [0.3, 1], clamp);
  const cam: Cam = { pos: [0.4, 2.3, lerp(6.2, 6.0, f / 77)], target: [0.9, 0.65, 0], fov: 30 };
  const cupGeo = useMemo(() => new THREE.LatheGeometry([
    [0, 0.0], [0.34, 0.0], [0.38, 0.03], [0.46, 0.25], [0.56, 0.62], [0.6, 0.88], [0.6, 0.9], [0.56, 0.9], [0.53, 0.62], [0.44, 0.27], [0.33, 0.07], [0, 0.07],
  ].map(([x, y]) => new THREE.Vector2(x, y)), 64), []);
  const saucerGeo = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.6, 0], [0.9, 0.06], [1.05, 0.14], [1.06, 0.16], [0.98, 0.12], [0.62, 0.06], [0, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)), 64), []);
  const ceramic = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#f7f7f5", roughness: 0.28, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.25, side: THREE.DoubleSide }), []);
  const coffee = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#3a2214", roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }), []);
  return (
    <Stage3D id="s232" cam={cam} bg="studio" exposure={1.05} env={1.1}
      overlay={<SubscribePill x={1330} y={560} start={8} size={64} />}>
      <group position={[-0.2, 0, 0]} rotation={[0, 0, tilt]}>
        <mesh geometry={saucerGeo} material={ceramic} />
        <group position={[0, 0.06, 0]}>
          <mesh geometry={cupGeo} material={ceramic} />
          <mesh material={ceramic} position={[0.62, 0.52, 0]} rotation={[0, 0, -0.15]}><torusGeometry args={[0.17, 0.045, 12, 32, Math.PI * 1.2]} /></mesh>
          <mesh material={coffee} position={[0, 0.72, 0]} rotation={[-Math.PI / 2, slosh * 0.5, -tilt * 0.8 + slosh]}><circleGeometry args={[0.55, 48]} /></mesh>
        </group>
      </group>
      <GroundShadow position={[-0.2, 0.0, 0]} size={[2.8, 2.8]} opacity={0.35} />
    </Stage3D>
  );
};
