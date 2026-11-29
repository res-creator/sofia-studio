import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { CameraRig, project, type Cam } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { Hdri } from "../../../lib/three/Hdri";
import { Dice, Felt, TapeBlade, TapeHousing, WoodTable, Wire, dieRest, throwDie, wirePoint, type DieT } from "../../../lib/b3/Props";
import { C, FONT, PAPER, ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type V3 = [number, number, number];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const mixCam = (a: Cam, b: Cam, k: number): Cam => ({ pos: lerp3(a.pos, b.pos, k), target: lerp3(a.target, b.target, k), fov: (a.fov ?? 35) + ((b.fov ?? 35) - (a.fov ?? 35)) * k });
const kf = (f: number, a: number, d: number, e = ease.out) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: e });

// ================================================================================================ 5.02 tape measure
// «Итог: у здоровой пары шанс забеременеть за один цикл по разным исследованиям от одной пятой до трети.»
// A real tape measure (Poly Haven CC0 housing) pulled out across a worn table; the printed blade reads 0…100 % «шанс за цикл»;
// the camera glides down the blade to 20–33 %, two lime clamps snap on at 1/5 and 1/3 and the span between them lights up.
// Voice (local): «Итог:» 11–23 · «у здоровой пары шанс» 34–80 · «забеременеть за один цикл» 80–130 · «по разным исследованиям» 130–175 ·
// «от одной пятой» 175–200 · «до трети» 200–237.
const LEN = 10; // 100 % = 10 units; tip (0 %) at x = 0, housing at x = 10 when fully out
const Clamp: React.FC<{ x: number; k: number }> = ({ x, k }) => (
  <group position={[x, 0.03 + (1 - k) * 0.6, 0]} scale={[1, Math.max(0.001, k), 1]} visible={k > 0.02}>
    <mesh castShadow><boxGeometry args={[0.07, 0.34, 0.56]} /><meshStandardMaterial color={C.lime} emissive={C.lime} emissiveIntensity={0.35} roughness={0.35} /></mesh>
    <mesh position={[0, 0.17, 0]} castShadow><boxGeometry args={[0.16, 0.05, 0.6]} /><meshStandardMaterial color="#20220a" roughness={0.4} metalness={0.6} /></mesh>
  </group>
);
export const Tape: React.FC = () => {
  const f = useCurrentFrame();
  // editor round 2: the tape is already half out and the housing is in frame on the first frame (no empty table)
  const out = interpolate(f, [0, 40], [0.55, 1], { ...clamp, easing: ease.out });
  const c0: Cam = { pos: [9.6, 1.7, 4.4], target: [8.0, 0.25, 0], fov: 38 };
  const c1: Cam = { pos: [4.6, 1.5, 3.9], target: [3.3, 0.05, 0], fov: 32 };
  const c2: Cam = { pos: [2.9, 1.9, 3.5], target: [2.75, 0.5, -0.4], fov: 31 };
  const cam = f < 70 ? mixCam(c0, c1, kf(f, 0, 70, ease.inOut)) : mixCam(c1, c2, kf(f, 70, 110, ease.inOut));
  const x0 = LEN * (1 - out); // tip position while pulling out (housing stays at x = LEN)
  const m5 = kf(f, 176, 10, ease.back), m3 = kf(f, 201, 10, ease.back), zone = kf(f, 206, 16);
  const p5 = project([2, 0.42, 0], cam), p3 = project([LEN / 3, 0.42, 0], cam);
  return (
    <WorldGrade world="warm" id="c5t" amount={0.55} top={<>
      <div style={{ position: "absolute", left: 96, top: 80, fontFamily: FONT.head, filter: "drop-shadow(0 6px 18px rgba(0,0,0,.7))" }}>
        <div style={{ fontWeight: 800, fontSize: 48, color: C.lime, letterSpacing: 6, opacity: kf(f, 0, 8) }}>ИТОГ</div>
        <div style={{ fontWeight: 900, fontSize: 84, lineHeight: 1.0, color: "#fff", opacity: kf(f, 34, 12), transform: `translateY(${(1 - kf(f, 34, 12)) * 18}px)` }}>шанс за один цикл</div>
        <div style={{ fontWeight: 800, fontSize: 44, color: "rgba(255,255,255,.9)", marginTop: 12, opacity: kf(f, 130, 12) }}>у здоровой пары · по разным исследованиям</div>
      </div>
      {m5 > 0 && <OutlineText text="1/5" size={150} x={p5.x - 30} y={p5.y + 250} width={500} start={176} dur={10} color="#F4F7C8" stroke={7} />}
      {m3 > 0 && <OutlineText text="1/3" size={150} x={p3.x + 50} y={p3.y + 250} width={500} start={201} dur={10} color="#F4F7C8" stroke={7} />}
      {zone > 0 && (
        <div style={{ position: "absolute", left: (p5.x + p3.x) / 2, top: p3.y - 130, transform: "translateX(-50%)", opacity: zone, fontFamily: FONT.head, fontWeight: 800, fontSize: 48,
          color: "#fff", whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,.8)" }}>от одной пятой до трети</div>
      )}
    </>}>
      <AbsoluteFill style={{ background: "#120b06" }} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={1.0} />
        <fog attach="fog" args={["#140c06", 7, 22]} />
        <Hdri file="brown_photostudio_02_1k.hdr" intensity={0.55} rotation={2.2} />
        <ambientLight intensity={0.1} />
        <directionalLight position={[-3, 8, 4]} intensity={2.4} color="#ffdcae" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
          shadow-camera-left={-8} shadow-camera-right={14} shadow-camera-top={6} shadow-camera-bottom={-6} shadow-bias={-0.0004} />
        <pointLight position={[2.6, 3.2, 2.2]} intensity={9} distance={9} color="#fff2d6" />
        <WoodTable size={[60, 40]} repeat={[6, 4]} />
        <TapeBlade x0={x0} len={LEN} visible={out} />
        <group position={[LEN + 0.55, 0, 0.05]} rotation={[0, Math.PI / 2, 0]}><TapeHousing size={1.5} /></group>
        <Clamp x={2} k={m5} />
        <Clamp x={LEN / 3} k={m3} />
        {zone > 0 && (
          <mesh position={[(2 + LEN / 3) / 2, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[LEN / 3 - 2, 0.5]} />
            <meshBasicMaterial color={C.lime} transparent opacity={0.32 * zone} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        )}
      </ThreeCanvas>
    </WorldGrade>
  );
};

// ================================================================================================ 5.05 dice
// «Для сравнения возьмите кубик. Один месяц похож на два броска в расчёте на шестёрку: получается примерно у каждого третьего.»
// Real-looking dice on felt (PBR, HDRI): throw 1 lands on 3, throw 2 lands on 6 (lime ring). The camera cranes up: the pair is one cell
// of the full 6×6 table of two throws laid out on the felt; every pair that contains a six lights up (an L of 11 out of 36) ≈ a third.
// Voice (local): «Для сравнения возьмите кубик.» 12–74 · «Один месяц похож» 84–110 · «на два броска в расчёте на шестёрку:» 115–182 ·
// «получается примерно у каждого третьего.» 190–264.
const PITCH_X = 3.0, PITCH_Z = 2.0;
const cellPos = (r: number, c: number): V3 => [(c - 3.5) * PITCH_X, 0, (r - 3.5) * PITCH_Z];
const HERO = cellPos(3, 6);
const gridDice = (() => {
  const out: { a: DieT; b: DieT; r: number; c: number }[] = [];
  for (let r = 1; r <= 6; r++) for (let c = 1; c <= 6; c++) {
    if (r === 3 && c === 6) continue;
    const p = cellPos(r, c);
    out.push({ r, c, a: { pos: [p[0] - 0.62, 0.5, p[2] + 0.05 * (random(`gz${r}${c}`) - 0.5)], q: dieRest(r, 0.25 * (random(`ga${r}${c}`) - 0.5)) },
      b: { pos: [p[0] + 0.62, 0.5, p[2] + 0.05 * (random(`gw${r}${c}`) - 0.5)], q: dieRest(c, 0.25 * (random(`gb${r}${c}`) - 0.5)) } });
  }
  return out;
})();
const RANK = (() => {
  const d = gridDice.map((g, j) => ({ j, d: Math.hypot(cellPos(g.r, g.c)[0] - HERO[0], cellPos(g.r, g.c)[2] - HERO[2]) }));
  d.sort((a, b) => a.d - b.d); const r: number[] = []; d.forEach((x, i) => (r[x.j] = i)); return r;
})();
export const DiceShot: React.FC = () => {
  const f = useCurrentFrame();
  // editor round 2: faster — throw 1 is already in the air on frame 0 and lands at 0.9 s; throw 2 lands on «шестёрку»; the crane
  // to the 6×6 table starts right after, the 35 other pairs rain down quicker.
  const A = throwDie(f, { start: -24, land: 22, from: [HERO[0] - 5.5, 3.2, HERO[2] + 1.2], to: [HERO[0] - 0.62, 0.5, HERO[2]], value: 3, yaw: 0.18, axis: [0.4, 0.3, 1], spins: 2.6 });
  const B = throwDie(f, { start: 116, land: 150, from: [HERO[0] + 5.0, 3.0, HERO[2] + 1.6], to: [HERO[0] + 0.62, 0.5, HERO[2]], value: 6, yaw: -0.12, axis: [-0.5, 0.2, -1], spins: 2.2 });
  const dice: DieT[] = [A];
  if (f >= 112) dice.push(B);
  const crane = kf(f, 160, 48, ease.inOut);
  const show = crane > 0.02;
  // the other 35 pairs rain down onto the table during the crane (nearest to the hero pair first)
  gridDice.forEach((g, j) => {
    const t0 = 162 + RANK[j] * 0.8, u = Math.min(1, Math.max(0, (f - t0) / 11));
    if (f < t0 - 11) return;
    const lift = 16 * (1 - u) * (1 - u), bounce = u >= 1 ? 0.12 * Math.max(0, 1 - (f - t0 - 11) / 6) * Math.abs(Math.sin((f - t0 - 11) * 0.9)) : 0;
    const spin = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0.4, 0.2, 1).normalize(), 2.4 * (1 - u));
    for (const d of [g.a, g.b]) dice.push({ pos: [d.pos[0], d.pos[1] + lift + bounce, d.pos[2]], q: spin.clone().multiply(d.q) });
  });
  // camera: low beauty dolly on throw 1 → reframe on the pair → crane up to the table
  const cA: Cam = { pos: [HERO[0] - 2.4, 1.45, HERO[2] + 3.6], target: [HERO[0] - 0.9, 0.55, HERO[2]], fov: 30 };
  const cB: Cam = { pos: [HERO[0] + 1.6, 2.2, HERO[2] + 4.4], target: [HERO[0] + 0.1, 0.45, HERO[2]], fov: 30 };
  const cC: Cam = { pos: [-1.8, 21, 15.0], target: [-2.6, 0, -1.6], fov: 34 };
  let cam = f < 100 ? mixCam(cA, { ...cA, pos: [cA.pos[0] + 0.5, cA.pos[1] - 0.1, cA.pos[2] - 0.4] }, kf(f, 0, 100, ease.inOut)) : mixCam(cA, cB, kf(f, 96, 24, ease.inOut));
  if (show) cam = mixCam(cB, cC, crane);
  const ring = kf(f, 151, 8, ease.back);
  const hp = project([HERO[0] + 0.62, 0.5, HERO[2]], cam);
  const pxu = 1080 / (2 * Math.hypot(cam.pos[0] - HERO[0], cam.pos[1], cam.pos[2] - HERO[2]) * Math.tan(((cam.fov ?? 30) * Math.PI) / 360));
  const lit = kf(f, 200, 24);
  const t1 = kf(f, 26, 8), t2 = kf(f, 150, 8), t3 = kf(f, 190, 12);
  return (
    <WorldGrade world="warm" id="c5d" amount={0.35} top={<>
      {/* outline every pair that contains a six (projected cell rectangles) */}
      {show && lit > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 0 8px rgba(215,224,18,.55))" }}>
          {[...gridDice.map((g) => [g.r, g.c]), [3, 6]].filter(([r, c]) => r === 6 || c === 6).map(([r, c], i) => {
            const p = cellPos(r, c), w = 1.4, d = 0.75;
            const pts = [[p[0] - w, p[2] - d], [p[0] + w, p[2] - d], [p[0] + w, p[2] + d], [p[0] - w, p[2] + d]].map(([x, z]) => project([x, 0.02, z], cam));
            const k = interpolate(lit, [i * 0.05, i * 0.05 + 0.4], [0, 1], clamp);
            return <polygon key={i} points={pts.map((q) => `${q.x},${q.y}`).join(" ")} fill={`rgba(215,224,18,${0.16 * k})`} stroke={C.lime} strokeWidth={5} opacity={k} strokeLinejoin="round" />;
          })}
        </svg>
      )}
      {!show && ring > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 0 8px rgba(215,224,18,.6))" }}>
          <circle cx={hp.x} cy={hp.y} r={pxu * 0.95 * (1.5 - 0.5 * ring)} fill="none" stroke={C.lime} strokeWidth={7} opacity={ring} />
        </svg>
      )}
      <div style={{ position: "absolute", left: 96, top: 80, fontFamily: FONT.head, filter: "drop-shadow(0 6px 18px rgba(0,0,0,.75))" }}>
        <div style={{ fontWeight: 800, fontSize: 48, color: "rgba(255,255,255,.9)", letterSpacing: 4, opacity: kf(f, 0, 8) * (1 - t3) }}>ОДИН МЕСЯЦ = ДВА БРОСКА</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 10, opacity: 1 - t3 }}>
          <div style={{ fontWeight: 900, fontSize: 70, color: "#fff", opacity: t1 }}>бросок 1</div>
          <div style={{ fontWeight: 900, fontSize: 70, color: "#fff", opacity: t2 }}>бросок 2: <span style={{ color: C.lime }}>6</span></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 96, top: 70, fontFamily: FONT.head, opacity: t3, transform: `translateY(${(1 - t3) * 24}px)`, filter: "drop-shadow(0 6px 18px rgba(0,0,0,.8))" }}>
        <div style={{ fontWeight: 800, fontSize: 50, color: "rgba(255,255,255,.9)", letterSpacing: 3 }}>ШЕСТЁРКА ВЫПАДАЕТ ПРИМЕРНО</div>
        <div style={{ fontWeight: 900, fontSize: 112, lineHeight: 1, color: "#fff" }}>У КАЖДОГО <span style={{ color: C.lime }}>ТРЕТЬЕГО</span></div>
      </div>
    </>}>
      <AbsoluteFill style={{ background: "#0c1418" }} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={1.05} />
        <fog attach="fog" args={["#0c1418", 14, 48]} />
        <Hdri file="studio_small_09_1k.hdr" intensity={0.9} rotation={1.0} />
        <directionalLight position={[-6, 12, 7]} intensity={2.6} color="#ffe6c4" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
          shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-bias={-0.0005} />
        <pointLight position={[HERO[0] + 2, 4, HERO[2] + 3]} intensity={8} distance={14} color="#ffd9a0" />
        <Felt />
        <Dice dice={dice} />
      </ThreeCanvas>
    </WorldGrade>
  );
};

// ================================================================================================ 5.07 age as bent wire
// «Эти цифры зависят от возраста: у женщин шанс за цикл выше всего в двадцатые и начале тридцатых, затем понемногу снижается.
//  Возраст мужчин тоже влияет, только мягче.» — warm paper world: a graph printed on paper, and the curve is a real bent copper wire
// standing on it (casting its shadow onto the paper); the men's curve is a steel wire with a gentler slope. No invented numbers on y.
// Voice (local): «Эти цифры зависят от возраста:» 11–71 · «у женщин … в двадцатые» 78–169 · «и начале тридцатых,» 175–207 ·
// «затем понемногу снижается.» 212–259 · «Возраст мужчин тоже влияет,» 266–320 · «только мягче.» 326–350.
const ageX = (a: number) => ((a - 20) / 25) * 10 - 5;
const WOMEN: [number, number][] = [[ageX(19.5), 1.55], [ageX(23), 1.72], [ageX(27), 1.74], [ageX(31), 1.66], [ageX(34), 1.42], [ageX(37), 1.06], [ageX(40), 0.7], [ageX(43), 0.42], [ageX(45.3), 0.3]];
const MEN: [number, number][] = [[ageX(19.5), 1.36], [ageX(25), 1.34], [ageX(30), 1.27], [ageX(35), 1.17], [ageX(40), 1.05], [ageX(45.3), 0.93]];
function paperTexture() {
  const c = document.createElement("canvas"); c.width = 4096; c.height = 2048; const g = c.getContext("2d")!;
  g.fillStyle = "#EFE4CF"; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(120,90,50,${Math.random() * 0.05})`; g.fillRect(Math.random() * c.width, Math.random() * c.height, 2, 2); }
  // paper spans x ∈ [-8, 8], z ∈ [-4, 4] → 256 px / unit
  const X = (x: number) => (x + 8) * 256, Z = (z: number) => (z + 4) * 256;
  g.strokeStyle = "rgba(90,120,140,.22)"; g.lineWidth = 2;
  for (let x = -8; x <= 8; x += 0.4) { g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), c.height); g.stroke(); }
  for (let z = -4; z <= 4; z += 0.4) { g.beginPath(); g.moveTo(0, Z(z)); g.lineTo(c.width, Z(z)); g.stroke(); }
  // highlight band «20-е и начало 30-х» (age 20–34) in front of the wire
  g.fillStyle = "rgba(215,224,18,.28)"; g.fillRect(X(ageX(20)), Z(0.15), X(ageX(34)) - X(ageX(20)), Z(1.35) - Z(0.15));
  // age axis along z = 0.9
  g.strokeStyle = PAPER.ink; g.lineWidth = 7; g.beginPath(); g.moveTo(X(-5.3), Z(1.6)); g.lineTo(X(5.4), Z(1.6)); g.stroke();
  g.fillStyle = PAPER.ink; g.font = "800 92px Montserrat, sans-serif"; g.textAlign = "center"; g.textBaseline = "top";
  for (let a = 20; a <= 45; a += 5) { g.fillRect(X(ageX(a)) - 4, Z(1.6) - 26, 8, 52); g.fillText(String(a), X(ageX(a)), Z(1.6) + 44); }
  g.textAlign = "left"; g.font = "800 78px Montserrat, sans-serif"; g.fillText("ВОЗРАСТ, ЛЕТ", X(-5.3), Z(2.45));
  g.fillStyle = "rgba(43,29,16,.85)"; g.font = "700 64px Montserrat, sans-serif"; g.fillText("20-е и начало 30-х", X(ageX(20.4)), Z(0.32));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
const Paper: React.FC = () => {
  const tex = useMemo(() => paperTexture(), []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
      <planeGeometry args={[16, 8, 32, 16]} />
      <meshStandardMaterial map={tex} roughness={0.92} />
    </mesh>
  );
};
export const Age: React.FC = () => {
  // editor round 2: the graph is complete in frame from the first frame (the women's wire is already standing and finishes
  // drawing within 0.8 s), the camera holds a wide frame with a slow push, labels are pinned inside the safe area.
  const f = useCurrentFrame();
  const gw = interpolate(f, [0, 24], [0.55, 1], { ...clamp, easing: ease.out });
  const gm = interpolate(f, [262, 300], [0, 1], { ...clamp, easing: ease.inOut });
  const A: Cam = { pos: [0.2, 3.6, 9.6], target: [0.2, 0.75, 0.2], fov: 34 };
  const B: Cam = { pos: [-0.2, 3.3, 9.0], target: [-0.1, 0.85, 0.2], fov: 34 };
  const W2: Cam = { pos: [1.0, 3.8, 10.0], target: [0.3, 0.7, 0.2], fov: 34 };
  let cam = mixCam(A, B, kf(f, 0, 250, ease.inOut));
  cam = mixCam(cam, W2, kf(f, 250, 70, ease.inOut));
  const pin = (p: { x: number; y: number }) => ({ x: Math.min(1700, Math.max(240, p.x)), y: Math.min(980, Math.max(330, p.y)) });
  const tW = pin(project([ageX(25), 1.85, 0], cam)), tM = pin(project([ageX(41), 1.06, -0.6], cam));
  const band = project([ageX(27), 0.05, 1.0], cam);
  const lw = kf(f, 80, 10), lm = kf(f, 270, 10), soft = kf(f, 328, 12), b2 = kf(f, 120, 12), dn = kf(f, 212, 12);
  return (
    <WorldGrade world="paper" id="c5g" amount={0.55} top={<>
      <div style={{ position: "absolute", right: 96, top: 76, textAlign: "right", fontFamily: FONT.head, filter: "drop-shadow(0 6px 18px rgba(0,0,0,.7))", opacity: kf(f, 0, 8) }}>
        <div style={{ fontWeight: 800, fontSize: 46, color: PAPER.warm, letterSpacing: 4 }}>ШАНС ЗА ЦИКЛ</div>
        <div style={{ fontWeight: 900, fontSize: 92, lineHeight: 1, color: "#FFF4E2" }}>зависит от возраста</div>
      </div>
      <div style={{ position: "absolute", left: tW.x, top: tW.y - 40, transform: "translate(-50%,-100%)", opacity: lw, fontFamily: FONT.head, fontWeight: 900, fontSize: 56,
        color: "#fff", background: "#B4612A", padding: "6px 18px", borderRadius: 6, boxShadow: "0 8px 20px rgba(60,30,5,.35)", whiteSpace: "nowrap" }}>женщины</div>
      <div style={{ position: "absolute", left: Math.min(1200, Math.max(110, band.x - 300)), top: Math.min(960, band.y + 40), opacity: b2, fontFamily: FONT.head, fontWeight: 900, fontSize: 48,
        color: "#1A0E06", background: C.lime, padding: "6px 16px", borderRadius: 6, whiteSpace: "nowrap" }}>выше всего: 20-е и начало 30-х</div>
      <div style={{ position: "absolute", left: 1450, top: 560, opacity: dn * (1 - lm), fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: "#fff", whiteSpace: "nowrap",
        textShadow: "0 6px 18px rgba(0,0,0,.8)", transform: "translateX(-50%)" }}>понемногу ↘</div>
      <div style={{ position: "absolute", left: tM.x, top: tM.y - 36, transform: "translate(-50%,-100%)", opacity: lm, fontFamily: FONT.head, fontWeight: 900, fontSize: 56,
        color: "#fff", background: "#4E6470", padding: "6px 18px", borderRadius: 6, boxShadow: "0 8px 20px rgba(20,30,40,.35)", whiteSpace: "nowrap" }}>
        мужчины <span style={{ opacity: soft, color: "#E6F2F6", fontWeight: 700 }}>· мягче</span></div>
    </>}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 80% at 50% 40%, #3b2a1a 0%, #140d07 100%)" }} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={1.0} />
        <fog attach="fog" args={["#1a110a", 12, 30]} />
        <Hdri file="brown_photostudio_02_1k.hdr" intensity={0.65} rotation={0.4} />
        <directionalLight position={[-4, 9, 6]} intensity={2.3} color="#fff0d8" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
          shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-0.0004} />
        <WoodTable size={[60, 40]} repeat={[6, 4]} y={-0.01} />
        <Paper />
        <Wire pts={WOMEN} grow={gw} color="#C7743A" radius={0.05} />
        <Wire pts={MEN} z={-0.6} grow={gm} color="#AEB8BF" radius={0.045} rough={0.25} />
        {/* the two wires stand in little brass feet on the paper */}
        {[[WOMEN[0][0], 0], [WOMEN[WOMEN.length - 1][0], 0], [MEN[0][0], -0.6], [MEN[MEN.length - 1][0], -0.6]].map(([x, z], i) => {
          const vis = i < 2 ? (i === 0 ? gw > 0 : gw > 0.99) : (i === 2 ? gm > 0 : gm > 0.99);
          if (!vis) return null;
          const top = i < 2 ? (i === 0 ? WOMEN[0][1] : WOMEN[WOMEN.length - 1][1]) : (i === 2 ? MEN[0][1] : MEN[MEN.length - 1][1]);
          return <mesh key={i} position={[x, top / 2, z]} castShadow><cylinderGeometry args={[0.02, 0.02, top, 8]} /><meshStandardMaterial color="#8a6a3a" metalness={1} roughness={0.35} /></mesh>;
        })}
      </ThreeCanvas>
    </WorldGrade>
  );
};
