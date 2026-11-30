// Builder A variants of SP3 «МИША» (lib/bt/Courier3D.tsx is read-only; its CourierFigure is reused, the street is copied here):
//   MishaRide  — the same figurine on the same miniature street, but the world can TILT uphill (`slope`, rad) and the breath is an
//                explicit list of exhales (PuffList3D): fast when climbing, none while he holds his breath, one big burst after.
//   MishaSleep — Миша asleep in a small bedroom at night (figurine head on a pillow, blanket, window with city lights); slow puffs.
//   mishaMouth(slope) → world point of his mouth for 2D tags/leaders (project() with the same cam).
import React, { useMemo } from "react";
import * as THREE from "three";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup, StudioEnv } from "../../three/env";
import { CourierFigure, courierHead } from "../Courier3D";
import { BT } from "../theme";
import { PuffList3D, type Birth } from "./Puffs";

const WHEEL_R = 0.34;
const Mat = (c: string, r = 0.7, m = 0) => <meshStandardMaterial color={c} roughness={r} metalness={m} />;
const rotZ = (p: [number, number, number], a: number): [number, number, number] => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2]];
export const MOUTH: [number, number, number] = [courierHead()[0] + 0.12, courierHead()[1] - 0.04, 0];
export const mishaMouth = (slope = 0) => rotZ(MOUTH, slope);
export const mishaHead = (slope = 0) => rotZ(courierHead(), slope);

/** Copy of the kit's miniature street (asphalt, lane dashes, curb, pavement, blocks with lit windows, lamps). */
const Street: React.FC<{ from: number; to: number; warm?: number }> = ({ from, to, warm = 0.55 }) => {
  const blocks = useMemo(() => { const out: { x: number; w: number; h: number; d: number; c: string }[] = []; let s = 9;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let x = -40; x < 160; x += 3.4 + r() * 2) out.push({ x, w: 2.6 + r() * 1.6, h: 2.5 + r() * 5, d: 2 + r() * 1.5, c: ["#8E7F6E", "#6F7F8F", "#9C8A78", "#76857C", "#8A7466"][Math.floor(r() * 5)] });
    return out; }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[60, 0, 0.5]} receiveShadow><planeGeometry args={[240, 7]} />{Mat("#3b3f45", 0.95)}</mesh>
      {Array.from({ length: 70 }, (_, i) => -40 + i * 3).filter((x) => x > from - 20 && x < to + 30).map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.002, 1.6]}><planeGeometry args={[1.4, 0.1]} />{Mat("#e8e4d8", 0.8)}</mesh>))}
      <mesh position={[60, 0.07, -1.35]} receiveShadow castShadow><boxGeometry args={[240, 0.14, 0.25]} />{Mat("#9a9a96", 0.9)}</mesh>
      <mesh position={[60, 0.07, -2.8]} receiveShadow><boxGeometry args={[240, 0.14, 2.7]} />{Mat("#b5b0a6", 0.95)}</mesh>
      {blocks.filter((b) => b.x > from - 25 && b.x < to + 35).map((b, i) => (
        <group key={i} position={[b.x, 0, -4.2 - b.d / 2]}>
          <mesh position={[0, b.h / 2, 0]} castShadow receiveShadow><boxGeometry args={[b.w, b.h, b.d]} />{Mat(b.c, 0.85)}</mesh>
          {Array.from({ length: Math.floor(b.h / 1.1) }, (_, k) => (
            <mesh key={k} position={[0, 0.9 + k * 1.1, b.d / 2 + 0.005]}><planeGeometry args={[b.w * 0.7, 0.45]} /><meshStandardMaterial color="#2a3a4a" emissive="#ffc27a" emissiveIntensity={(i + k) % 3 === 0 ? warm : 0} roughness={0.2} metalness={0.3} /></mesh>))}
        </group>))}
      {Array.from({ length: 20 }, (_, i) => -30 + i * 10).filter((x) => x > from - 20 && x < to + 30).map((x) => (
        <group key={`l${x}`} position={[x, 0, -1.7]}>
          <mesh position={[0, 1.6, 0]} castShadow><cylinderGeometry args={[0.04, 0.05, 3.2, 10]} />{Mat("#2b2f36", 0.5, 0.4)}</mesh>
          <mesh position={[0, 3.2, 0.25]}><boxGeometry args={[0.18, 0.08, 0.5]} />{Mat("#2b2f36", 0.5, 0.4)}</mesh>
        </group>))}
    </group>
  );
};

export const MishaRide: React.FC<{
  t: number; x: number; cam: Cam; cadence?: number; births?: Birth[]; slope?: number; exposure?: number; puffScale?: number; cheeks?: number; children?: React.ReactNode; street?: boolean;
}> = ({ t, x, cam, cadence = 1.4, births = [], slope = 0, exposure = 1.0, puffScale = 720, cheeks = 0, children, street = true }) => {
  const crank = t * cadence * Math.PI * 2, spin = x / WHEEL_R, bob = Math.sin(crank * 2) * 0.008;
  const h = courierHead();
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} />
      <StudioEnv intensity={0.6} room="room" />
      <hemisphereLight args={["#dbeaff", "#5a5650", 0.55]} />
      <directionalLight position={[-4, 9, 6]} intensity={2.4} color="#fff1dc" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-10} shadow-camera-right={10}
        shadow-camera-top={10} shadow-camera-bottom={-10} shadow-bias={-0.0005} />
      <group rotation={[0, 0, slope]}>
        {street && <group position={[-x, 0, 0]}><Street from={x - 15} to={x + 15} /></group>}
        <CourierFigure crank={crank} spin={spin} bob={bob} />
        {/* puffed cheeks while holding the breath: two small spheres swell at the sides of the faceless head */}
        {cheeks > 0 && <group position={[h[0] + 0.06, h[1] - 0.05, 0]}>
          {[-1, 1].map((s) => <mesh key={s} position={[0.02, 0, s * 0.085]} scale={[0.6 + 0.4 * cheeks, 0.6 + 0.4 * cheeks, 0.6 + 0.4 * cheeks]}><sphereGeometry args={[0.07 * cheeks, 16, 12]} />{Mat("#E3B8A0", 0.8)}</mesh>)}
        </group>}
        <PuffList3D t={t} births={births} scale={puffScale} />
      </group>
      {children}
    </>
  );
};

/** Миша asleep: small bedroom at night. Head at HEAD_SLEEP; slow puffs drift up from it. */
export const HEAD_SLEEP: [number, number, number] = [-0.95, 0.78, 0];
export const MishaSleep: React.FC<{ t: number; cam: Cam; births?: Birth[]; breath?: number; exposure?: number }> = ({ t, cam, births = [], breath = 0, exposure = 1.0 }) => (
  <>
    <CameraRig {...cam} />
    <GLSetup exposure={exposure} />
    <StudioEnv intensity={0.18} room="room" />
    <ambientLight intensity={0.12} color="#9fb8ff" />
    {/* moonlight through the window + warm night lamp */}
    <directionalLight position={[2, 4, -4]} intensity={1.3} color="#9db8ff" castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} />
    <pointLight position={[-2.1, 1.25, 1.1]} intensity={4.5} distance={6} decay={2} color="#ffb46a" />
    {/* floor + walls */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[12, 12]} />{Mat("#4a3a2e", 0.85)}</mesh>
    <mesh position={[0, 2.5, -1.6]} receiveShadow><planeGeometry args={[12, 5]} />{Mat("#3c4656", 0.95)}</mesh>
    <mesh position={[-3.2, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow><planeGeometry args={[12, 5]} />{Mat("#353e4d", 0.95)}</mesh>
    {/* window with a night city (emissive dots) */}
    <group position={[0.9, 1.75, -1.59]}>
      <mesh><planeGeometry args={[1.9, 1.3]} /><meshBasicMaterial color="#0b1a33" toneMapped={false} /></mesh>
      {Array.from({ length: 46 }, (_, i) => { const s = Math.sin(i * 91.7) * 0.5 + 0.5, s2 = Math.sin(i * 37.3) * 0.5 + 0.5;
        return <mesh key={i} position={[-0.9 + s * 1.8, -0.6 + s2 * 0.55, 0.003]}><planeGeometry args={[0.03, 0.03]} /><meshBasicMaterial color={i % 4 ? "#ffcf8a" : "#cfe6ff"} toneMapped={false} /></mesh>; })}
      <mesh position={[0, 0, 0.01]}><boxGeometry args={[1.98, 0.05, 0.04]} />{Mat("#d8d4cc", 0.6)}</mesh>
      <mesh position={[0, 0, 0.01]}><boxGeometry args={[0.05, 1.36, 0.04]} />{Mat("#d8d4cc", 0.6)}</mesh>
      <mesh position={[0, -0.69, 0.04]}><boxGeometry args={[2.1, 0.06, 0.12]} />{Mat("#d8d4cc", 0.6)}</mesh>
    </group>
    {/* bed */}
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow><boxGeometry args={[2.3, 0.3, 1.25]} />{Mat("#6b4a33", 0.7)}</mesh>
      <mesh position={[-1.2, 0.55, 0]} castShadow><boxGeometry args={[0.08, 0.95, 1.3]} />{Mat("#6b4a33", 0.7)}</mesh>
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow><boxGeometry args={[2.2, 0.18, 1.15]} />{Mat("#e9e6df", 0.9)}</mesh>
      <mesh position={[-0.88, 0.6, 0]} castShadow><boxGeometry args={[0.42, 0.14, 0.8]} />{Mat("#f1efe9", 0.9)}</mesh>
      {/* blanket over the body: rises and falls with the breath */}
      <mesh position={[0.25, 0.62 + 0.02 * breath, 0]} rotation={[0, 0, Math.PI / 2]} castShadow scale={[1 + 0.12 * breath, 1, 1]}><capsuleGeometry args={[0.2, 1.3, 8, 16]} /><meshStandardMaterial color="#3f5d7a" roughness={0.9} /></mesh>
      <mesh position={[0.25, 0.56, 0]} castShadow><boxGeometry args={[1.75, 0.12, 1.12]} />{Mat("#3f5d7a", 0.9)}</mesh>
      {/* orange sleeve over the blanket */}
      <mesh position={[-0.45, 0.8, 0.22]} rotation={[0, 0.3, Math.PI / 2]} castShadow><capsuleGeometry args={[0.055, 0.4, 6, 12]} />{Mat(BT.courier, 0.75)}</mesh>
      {/* faceless figurine head on the pillow */}
      <mesh position={HEAD_SLEEP} castShadow><sphereGeometry args={[0.13, 24, 16]} />{Mat("#D8C6B0", 0.85)}</mesh>
    </group>
    {/* bedside table + lamp */}
    <group position={[-2.1, 0, 1.0]}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow><boxGeometry args={[0.5, 0.6, 0.45]} />{Mat("#5b4232", 0.7)}</mesh>
      <mesh position={[0, 0.85, 0]}><cylinderGeometry args={[0.13, 0.2, 0.28, 20, 1, true]} /><meshStandardMaterial color="#ffd7a0" emissive="#ffb46a" emissiveIntensity={1.4} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.66, 0]}><cylinderGeometry args={[0.02, 0.02, 0.16, 8]} />{Mat("#333", 0.5)}</mesh>
    </group>
    <PuffList3D t={t} births={births} scale={560} opacity={0.42} />
  </>
);
