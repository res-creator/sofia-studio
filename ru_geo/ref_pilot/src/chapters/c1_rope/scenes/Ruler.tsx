import { interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { useMemo } from "react";
import { random } from "remotion";
import { TowerModel } from "../../../lib/three/TowerModel";
import { Cam, project } from "../../../lib/three/CameraRig";
import { Bracket3D } from "../../../lib/Callout3D";
import { CounterPlate } from "../../../lib/CounterPlate";
import { useStrandTexture } from "../../../lib/three/RopeHank";
import { C, ease } from "../../../lib/theme";
import { Stage, clamp, lerp, ramp } from "./common";

// World scale of the «линейка» scene: 1 unit = 100 m. Burj Khalifa = 8.28, rope A = 13 km, rope B = 26 km.
const A = 130, B = 260, BX = 6, BURJ_X = -5;

/** Camera that frames heights 0..h around x≈mid (fov 30): distance grows with h. */
const frameH = (h: number, yMid = h / 2, side = 0.25): Cam => {
  const d = Math.max(14, h * 2.05);
  return { pos: [d * side + 2, yMid + h * 0.04, d], target: [2 + 0, yMid, 0], fov: 30 };
};
const mixCam = (a: Cam, b: Cam, t: number): Cam => ({
  pos: a.pos.map((v, i) => lerp(v, b.pos[i], t)) as any, target: a.target.map((v, i) => lerp(v, b.target[i], t)) as any, fov: lerp(a.fov ?? 30, b.fov ?? 30, t),
});

/** A hanging rope drawn at kilometre scale: steel cylinder with strand texture + top clamp. Radius grows with view distance. */
const BigRope: React.FC<{ x: number; top: number; len: number; r: number; broken?: number }> = ({ x, top, len, r, broken = 0 }) => {
  const tex = useStrandTexture("#8d959d", "#e6eaee", 2);
  const t = useMemo(() => { const c = tex.clone(); c.needsUpdate = true; c.repeat.set(2, Math.max(1, len / (r * 6))); return c; }, [tex, len, r]);
  const gap = broken * r * 6;
  const L = Math.max(0.01, len - gap);
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, top - gap - L / 2, 0]}>
        <cylinderGeometry args={[r, r, L, 20, 1, true]} />
        <meshStandardMaterial map={t} metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, top + r * 1.2, 0]}><boxGeometry args={[r * 6, r * 2.4, r * 3]} /><meshStandardMaterial color="#59636e" metalness={0.85} roughness={0.35} /></mesh>
      {broken > 0 && <pointLight position={[0, top - gap / 2, r * 3]} color="#ff7a40" intensity={40 * Math.max(0, 1 - broken)} distance={r * 40} />}
    </group>
  );
};

/** Soft cloud sprites in a layer (cheap volumetric impression). */
const Clouds: React.FC<{ y0: number; y1: number; n?: number; spread?: number; opacity?: number }> = ({ y0, y1, n = 26, spread = 60, opacity = 0.5 }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!;
    for (let i = 0; i < 9; i++) {
      const x = 30 + random(`cx${i}`) * 68, y = 44 + random(`cy${i}`) * 40, r = 20 + random(`cr${i}`) * 26;
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(220,232,245,.55)"); gr.addColorStop(1, "rgba(220,232,245,0)");
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const s = 14 + random(`cs${i}`) * 24;
        return (
          <sprite key={i} position={[(random(`px${i}`) - 0.5) * spread, y0 + random(`py${i}`) * (y1 - y0), (random(`pz${i}`) - 0.6) * spread * 0.6]} scale={[s * 1.6, s, 1]}>
            <spriteMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
          </sprite>
        );
      })}
    </group>
  );
};

const Ground: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}><circleGeometry args={[400, 64]} /><meshStandardMaterial color="#0a1824" roughness={0.95} /></mesh>
    <gridHelper args={[400, 80, "#1d3a52", "#132a3c"]} position={[0, 0, 0]} />
  </group>
);

/**
 * 1.16–1.18 «…на какой длине канат оборвётся под собственным весом. Для такой прочности получается от тринадцати до
 * двадцати шести километров.» Continuous plan (228 f): camera falls along rope A from its clamp at 13 km (counter spins
 * km), reaches the ground next to a tiny Burj model; pulls back to the whole rope, bracket «13 км», the rope snaps at
 * the top; rope B (twice as long) rises beside it, bracket «26 км», Burj shrinks to a dot. П1 out.
 */
export const RulerA: React.FC = () => {
  const f = useCurrentFrame();
  const fall = ramp(f, 4, 92, ease.inOut);
  const camY = lerp(A - 3, 7, fall);
  const camFall: Cam = { pos: [9, camY + 2, 20], target: [0, camY - 2, 0], fov: 34 };
  const pull1 = ramp(f, 100, 138, ease.inOut);
  const pull2 = ramp(f, 158, 212, ease.inOut);
  let cam = camFall;
  if (pull1 > 0) cam = mixCam(camFall, frameH(A + 10, (A + 10) / 2), pull1);
  if (pull2 > 0) cam = mixCam(frameH(A + 10, (A + 10) / 2), frameH(B + 16, (B + 16) / 2), pull2);
  const dist = Math.hypot(cam.pos[0] - cam.target[0], cam.pos[2] - cam.target[2]);
  const r = Math.max(0.35, dist * 0.0042);
  const growB = ramp(f, 150, 196, ease.inOut);
  const snap = interpolate(f, [142, 150], [0, 1], clamp);
  const km = f < 132 ? interpolate(f, [6, 128], [0, 13], { ...clamp, easing: ease.inOut }) : lerp(13, 26, ramp(f, 150, 196, ease.inOut));
  const speed = interpolate(f, [4, 20, 80, 92], [0, 1, 1, 0], clamp);
  return (
    <Stage cam={cam} id="ra" seed={116} drift={[0, -fall * 200]} smear={speed * 12 + interpolate(f, [100, 115, 138], [0, 5, 0], clamp)}
      overlay={
        <>
          <Bracket3D cam={cam} a={[BX + 4 + r * 4, 0, 0]} b={[BX + 4 + r * 4, A, 0]} start={134} text="13 км" size={92} />
          {f >= 188 && <Bracket3D cam={cam} a={[BX + 10 + r * 6, 0, 0]} b={[BX + 10 + r * 6, B, 0]} start={190} text="26 км" size={92} labelAt={0.75} />}
          <CounterPlate x={1560} y={190} value={km} digits={2} suffix=" км" start={2} size={96} />
        </>
      }>
      <Ground />
      <Clouds y0={22} y1={70} n={30} spread={110} opacity={0.28} />
      <BigRope x={0} top={A} len={A - 0.6} r={r} broken={snap} />
      {growB > 0 && <BigRope x={BX} top={B * growB} len={Math.max(0.1, B * growB - 0.6)} r={r} />}
      <TowerModel position={[BURJ_X, 0, 0]} rotationY={0.5} />
    </Stage>
  );
};

/**
 * 1.25 «Тогда честная длина падает до одного-двух километров.»: back in the ruler: both ropes shorten (counter spins down
 * 26 → 2), the camera sinks to the tower; bracket «1–2 км»; rope A's tip now just above the Burj model.
 */
export const RulerB: React.FC = () => {
  const f = useCurrentFrame();
  const sh = ramp(f, 6, 70, ease.inOut);
  const lenA = lerp(A, 10, sh), lenB = lerp(B, 20, sh);
  const cam = mixCam(frameH(B + 16, (B + 16) / 2), frameH(26, 12.5, 0.4), ramp(f, 10, 84, ease.inOut));
  const dist = Math.hypot(cam.pos[0] - cam.target[0], cam.pos[2] - cam.target[2]);
  const r = Math.max(0.12, dist * 0.0042);
  const km = lerp(26, 2, sh);
  const done = f >= 74;
  return (
    <Stage cam={cam} id="rb" seed={125} smear={interpolate(f, [10, 40, 84], [0, 4, 0], clamp)}
      overlay={
        <>
          {done && <Bracket3D cam={cam} a={[BX + 2.5, 0, 0]} b={[BX + 2.5, 20, 0]} start={76} text="1–2 км" size={92} labelAt={0.6} />}
          {!done ? <CounterPlate x={1560} y={190} value={km} digits={2} suffix=" км" start={-20} size={96} />
            : <CounterPlate x={1560} y={190} text="1–2 км" start={-20} size={96} />}
        </>
      }>
      <Ground />
      <Clouds y0={30} y1={70} n={20} spread={70} opacity={0.35} />
      <BigRope x={0} top={lenA} len={lenA - 0.3} r={r} />
      <BigRope x={BX} top={lenB} len={lenB - 0.3} r={r} />
      <TowerModel position={[BURJ_X + 1.5, 0, 0]} rotationY={0.5} />
    </Stage>
  );
};
