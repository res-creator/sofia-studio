// Builder B copy of lib/bt/Courier3D.tsx for the c6 finale: the same figurine Миша and street, lit by a low warm SUNRISE
// (sun from the front-left, long shadows, warm hemisphere) and slow deep breaths. Only the scene lighting/props differ.
// SP «МИША» — the fictional courier, ALWAYS this miniature figurine (never a stock face): matte "model figure" materials, orange
// jacket, graphite insulated delivery backpack (no logos), grey helmet, faceless head, on a city bike. He rides toward +x on a
// miniature street (asphalt, curb, pavement, small blocks, lamps) — world units ≈ metres. The bike stays at the ORIGIN and the street
// slides by −x (pass x = distance ridden, e.g. 4.2 m/s · t), so cameras are simple. Pedalling/wheels follow `t`/`x`. Breath puffs
// leave his face every `breathPeriod` s — more often when he works harder (that's the whole point of chapter 3).
//   <ThreeCanvas …><CourierScene t={f/30} x={4 + f/30*4.2} cam={cam} breathPeriod={0.8} /></ThreeCanvas>
//   Headpoint for 2D tags: courierHeadB() → [x, y, z] (project() with the same cam).
import React, { useMemo } from "react";
import * as THREE from "three";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup, StudioEnv } from "../../three/env";
import { BT } from "../theme";
import { BreathPuffs } from "../Breath3D";

const WHEEL_R = 0.34, WHEELBASE = 1.05;
const courierHeadB = (): [number, number, number] => [0.33, 1.6, 0];

const Mat = (c: string, r = 0.7, m = 0) => <meshStandardMaterial color={c} roughness={r} metalness={m} />;
/** Cylinder between two points. */
const Rod: React.FC<{ a: [number, number, number]; b: [number, number, number]; r: number; color: string; metal?: number }> = ({ a, b, r, color, metal = 0.6 }) => {
  const { pos, quat, len } = useMemo(() => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    return { pos: A.add(B).multiplyScalar(0.5), quat: q, len: d.length() };
  }, [a.join(), b.join()]);
  return <mesh position={pos} quaternion={quat} castShadow><cylinderGeometry args={[r, r, len, 12]} />{Mat(color, 0.35, metal)}</mesh>;
};

const Wheel: React.FC<{ x: number; spin: number }> = ({ x, spin }) => (
  <group position={[x, WHEEL_R, 0]} rotation={[0, 0, -spin]}>
    <mesh castShadow><torusGeometry args={[WHEEL_R, 0.035, 12, 48]} />{Mat("#1c1c1e", 0.8)}</mesh>
    <mesh><torusGeometry args={[WHEEL_R - 0.04, 0.012, 8, 48]} />{Mat("#b9bec4", 0.3, 0.9)}</mesh>
    {Array.from({ length: 8 }, (_, i) => <mesh key={i} rotation={[0, 0, (i * Math.PI) / 8]}><boxGeometry args={[WHEEL_R * 2 - 0.08, 0.008, 0.008]} />{Mat("#9aa0a6", 0.3, 0.9)}</mesh>)}
    <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.04, 0.04, 0.08, 16]} />{Mat("#888", 0.3, 0.9)}</mesh>
  </group>
);

/** Figurine rider + bike, origin at the ground under the bottom bracket. `crank` = pedal angle (rad). */
const CourierFigureB: React.FC<{ crank: number; spin: number; lean?: number; bob?: number }> = ({ crank, spin, lean = 0, bob = 0 }) => {
  const bb: [number, number, number] = [0, 0.33, 0];
  const rear: [number, number, number] = [-WHEELBASE / 2, WHEEL_R, 0], front: [number, number, number] = [WHEELBASE / 2, WHEEL_R, 0];
  const seat: [number, number, number] = [-0.14, 0.95, 0], bar: [number, number, number] = [0.42, 1.02, 0];
  const frame = "#2F6F73";
  const pedal = (s: number): [number, number, number] => [bb[0] + Math.cos(crank + s) * 0.17, bb[1] + Math.sin(crank + s) * 0.17, s === 0 ? 0.12 : -0.12];
  const hip: [number, number, number] = [-0.12, 1.02 + bob, 0];
  const leg = (s: number, z: number) => {
    const p = pedal(s); const H = new THREE.Vector3(hip[0], hip[1], z), P = new THREE.Vector3(p[0], p[1], z);
    const d = P.clone().sub(H), L = d.length(), l1 = 0.47, l2 = 0.47; const a = Math.acos(Math.min(1, (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L)));
    const dir = d.clone().normalize(); const perp = new THREE.Vector3(dir.y, -dir.x, 0).multiplyScalar(-1); // knee forward
    const K = H.clone().add(dir.clone().multiplyScalar(Math.cos(a) * l1)).add(perp.multiplyScalar(Math.sin(a) * l1));
    return <group key={s}><Rod a={[H.x, H.y, z]} b={[K.x, K.y, z]} r={0.065} color="#2B3340" metal={0} /><Rod a={[K.x, K.y, z]} b={[P.x, P.y, z]} r={0.055} color="#2B3340" metal={0} />
      <mesh position={[P.x + 0.05, P.y - 0.02, z]} castShadow><boxGeometry args={[0.2, 0.07, 0.09]} />{Mat("#16181c", 0.6)}</mesh></group>;
  };
  return (
    <group rotation={[lean, 0, 0]}>
      <Wheel x={rear[0]} spin={spin} /><Wheel x={front[0]} spin={spin} />
      {/* frame */}
      <Rod a={rear} b={bb} r={0.022} color={frame} /><Rod a={bb} b={[-0.1, 0.88, 0]} r={0.026} color={frame} /><Rod a={rear} b={[-0.1, 0.88, 0]} r={0.02} color={frame} />
      <Rod a={bb} b={[0.36, 0.86, 0]} r={0.028} color={frame} /><Rod a={[-0.1, 0.86, 0]} b={[0.36, 0.86, 0]} r={0.024} color={frame} />
      <Rod a={[0.36, 0.86, 0]} b={front} r={0.022} color="#b9bec4" /><Rod a={[0.36, 0.86, 0]} b={bar} r={0.02} color="#b9bec4" />
      <Rod a={[bar[0], bar[1], -0.24]} b={[bar[0], bar[1], 0.24]} r={0.018} color="#1c1c1e" />
      <mesh position={seat} castShadow><boxGeometry args={[0.24, 0.05, 0.12]} />{Mat("#16181c", 0.6)}</mesh>
      <mesh position={[bb[0], bb[1], 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.09, 0.03, 20]} />{Mat("#9aa0a6", 0.3, 0.9)}</mesh>
      {leg(0, 0.12)}{leg(Math.PI, -0.12)}
      {/* torso (orange jacket), leaning forward */}
      <group position={[hip[0], hip[1], 0]} rotation={[0, 0, -0.62]}>
        <mesh position={[0, 0.3, 0]} castShadow><capsuleGeometry args={[0.17, 0.36, 8, 16]} />{Mat(BT.courier, 0.75)}</mesh>
        {/* delivery backpack: graphite cube with a teal reflective strip, no logos */}
        <mesh position={[-0.27, 0.36, 0]} castShadow><boxGeometry args={[0.3, 0.46, 0.46]} />{Mat(BT.courierBag, 0.6)}</mesh>
        <mesh position={[-0.425, 0.36, 0]}><boxGeometry args={[0.01, 0.06, 0.46]} /><meshStandardMaterial color="#cfe" emissive="#7FD6D9" emissiveIntensity={0.35} roughness={0.3} /></mesh>
        {/* head: faceless matte figurine head + helmet */}
        <mesh position={[0.02, 0.74, 0]} castShadow><sphereGeometry args={[0.13, 24, 16]} />{Mat("#D8C6B0", 0.85)}</mesh>
        <mesh position={[0.0, 0.79, 0]} castShadow><sphereGeometry args={[0.15, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />{Mat("#3a3f47", 0.4)}</mesh>
      </group>
      {/* arms to the bar */}
      <Rod a={[0.17, 1.43 + bob, 0.15]} b={[bar[0], bar[1], 0.2]} r={0.05} color={BT.courier} metal={0} />
      <Rod a={[0.17, 1.43 + bob, -0.15]} b={[bar[0], bar[1], -0.2]} r={0.05} color={BT.courier} metal={0} />
    </group>
  );
};

/** Miniature street along x: asphalt, dashed lane, curb + pavement, small blocks and lamps, repeated every 12 m. */
const Street: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const blocks = useMemo(() => { const out: { x: number; w: number; h: number; d: number; c: string }[] = []; let s = 9;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let x = -40; x < 140; x += 3.4 + r() * 2) out.push({ x, w: 2.6 + r() * 1.6, h: 2.5 + r() * 5, d: 2 + r() * 1.5, c: ["#8E7F6E", "#6F7F8F", "#9C8A78", "#76857C", "#8A7466"][Math.floor(r() * 5)] });
    return out; }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[50, 0, 0.5]} receiveShadow><planeGeometry args={[220, 7]} />{Mat("#3b3f45", 0.95)}</mesh>
      {Array.from({ length: 60 }, (_, i) => -40 + i * 3).filter((x) => x > from - 20 && x < to + 30).map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.002, 1.6]}><planeGeometry args={[1.4, 0.1]} />{Mat("#e8e4d8", 0.8)}</mesh>))}
      <mesh position={[50, 0.07, -1.35]} receiveShadow castShadow><boxGeometry args={[220, 0.14, 0.25]} />{Mat("#9a9a96", 0.9)}</mesh>
      <mesh position={[50, 0.07, -2.8]} receiveShadow><boxGeometry args={[220, 0.14, 2.7]} />{Mat("#b5b0a6", 0.95)}</mesh>
      {blocks.filter((b) => b.x > from - 25 && b.x < to + 35).map((b, i) => (
        <group key={i} position={[b.x, 0, -4.2 - b.d / 2]}>
          <mesh position={[0, b.h / 2, 0]} castShadow receiveShadow><boxGeometry args={[b.w, b.h, b.d]} />{Mat(b.c, 0.85)}</mesh>
          {Array.from({ length: Math.floor(b.h / 1.1) }, (_, k) => (
            <mesh key={k} position={[0, 0.9 + k * 1.1, b.d / 2 + 0.005]}><planeGeometry args={[b.w * 0.7, 0.45]} /><meshStandardMaterial color="#2a3a4a" emissive="#ffc27a" emissiveIntensity={(i + k) % 3 === 0 ? 0.55 : 0} roughness={0.2} metalness={0.3} /></mesh>))}
        </group>))}
      {Array.from({ length: 16 }, (_, i) => -30 + i * 10).filter((x) => x > from - 20 && x < to + 30).map((x) => (
        <group key={`l${x}`} position={[x, 0, -1.7]}>
          <mesh position={[0, 1.6, 0]} castShadow><cylinderGeometry args={[0.04, 0.05, 3.2, 10]} />{Mat("#2b2f36", 0.5, 0.4)}</mesh>
          <mesh position={[0, 3.2, 0.25]}><boxGeometry args={[0.18, 0.08, 0.5]} />{Mat("#2b2f36", 0.5, 0.4)}</mesh>
        </group>))}
    </group>
  );
};

export const courierHeadSun = (): [number, number, number] => [0.33, 1.6, 0];
export const CourierSunrise: React.FC<{ t: number; x: number; cam: Cam; cadence?: number; breathPeriod?: number; sun?: number; exposure?: number; puffScale?: number }> = ({
  t, x, cam, cadence = 0.9, breathPeriod = 2.2, sun = 1, exposure = 1.0, puffScale = 1,
}) => {
  const crank = t * cadence * Math.PI * 2, spin = x / WHEEL_R;
  const bob = Math.sin(crank * 2) * 0.006;
  const head = courierHeadSun();
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} />
      <StudioEnv intensity={0.45} room="room" />
      <hemisphereLight args={["#ffd9b0", "#4a3a40", 0.55]} />
      <directionalLight position={[14, 3.2, 7]} intensity={3.2 * sun} color="#ffb070" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-12} shadow-camera-right={12}
        shadow-camera-top={10} shadow-camera-bottom={-10} shadow-bias={-0.0005} />
      <directionalLight position={[-6, 6, -4]} intensity={0.5} color="#9fb8ff" />
      <group position={[-x, 0, 0]}><Street from={x - 15} to={x + 15} /></group>
      <CourierFigureB crank={crank} spin={spin} bob={bob} />
      <BreathPuffs t={t} n={22} scale={900 * puffScale} opacity={0.5} maxPuffs={2} color="#FFF4E6" emitters={[{ pos: [head[0] + 0.12, head[1] - 0.04, 0], dir: [-1.1, 0.35, 0.1], period: breathPeriod, phase: 0.6, spread: 0.25, size: 1.2, life: breathPeriod * 1.5 }]} />
    </>
  );
};
