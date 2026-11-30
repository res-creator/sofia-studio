// Builder A 3D set pieces on the SAME warm wood desk / light as lib/bt/Invoice3D.tsx (read-only; its useTex/useCanvasTex are reused):
//   InvoicePair3D — SP1 in c2/c3: Миша's invoice is a THICK stack, the accountant neighbour's is one sheet; totals print when passed.
//   BreathScale3D — SP4: a tiny brass balance; one exhale (a soft puff) settles on the left pan, two rice grains drop on the right
//                   pan and the beam levels («один выдох ≈ пара рисовых зёрнышек»).
//   TonneCube3D   — SP9: a translucent cube of ONE TONNE of CO2 (≈ 8 m side at 10–15 °C, calc/calc.py «Куб одной тонны») on a
//                   plaza next to the figurine Миша for scale; faint breath vapour swirls inside. Price tag is a 2D overlay (cubeTop()).
import React, { useMemo } from "react";
import * as THREE from "three";
import { interpolate } from "remotion";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup, StudioEnv } from "../../three/env";
import { ease } from "../../theme";
import { BT, clamp } from "../theme";
import { drawInvoice, type InvRow } from "../Invoice";
import { useCanvasTex, useTex } from "../Invoice3D";
import { CourierFigure } from "../Courier3D";

const Paper: React.FC<{ w: number; tex: THREE.Texture; curl?: number }> = ({ w, tex, curl = 0.03 }) => {
  const geo = useMemo(() => {
    const h = w * 1.414; const g = new THREE.PlaneGeometry(w, h, 40, 56); const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const u = x / w + 0.5, v = y / h + 0.5;
      p.setZ(i, curl * (Math.pow(Math.abs(u - 0.5) * 2, 3) * 0.6 + Math.pow(Math.max(0, v - 0.75) * 4, 2) * 0.5 + 0.15 * Math.sin(u * 3.1 + v * 2))); }
    g.computeVertexNormals(); return g;
  }, [w, curl]);
  return <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow><meshStandardMaterial map={tex} roughness={0.85} side={THREE.DoubleSide} /></mesh>;
};

/** Desk, lamp light and env shared by the desk set pieces. */
const DeskWorld: React.FC<{ cam: Cam; exposure?: number }> = ({ cam, exposure = 1.05 }) => {
  const wood = useTex("bt/tex/wood_diff.jpg", true, 2), nor = useTex("bt/tex/wood_nor.jpg", false, 2), rough = useTex("bt/tex/wood_rough.jpg", false, 2);
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} />
      <StudioEnv intensity={0.55} room="room" />
      <ambientLight intensity={0.14} color="#ffe6c8" />
      <spotLight position={[-2.6, 4.4, 1.8]} angle={0.8} penumbra={0.85} intensity={65} distance={14} decay={2} color="#ffd9a8" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={6} />
      <directionalLight position={[3, 2.5, -3]} intensity={0.35} color="#bcd4ff" />
      <mesh rotation={[-Math.PI / 2, 0, 0.12]} receiveShadow position={[0, -0.003, 0]}>
        <planeGeometry args={[16, 10]} />
        <meshStandardMaterial map={wood} normalMap={nor} roughnessMap={rough} roughness={0.8} normalScale={[0.6, 0.6] as any} />
      </mesh>
    </>
  );
};

export const MISHA_ROWS: InvRow[] = [["Плательщик", "Миша, курьер"], ["За что", "выдох (углекислый газ)"], ["Период", "за год"], ["Тариф", "цена тонны CO2 в Европе"]];
export const ACC_ROWS: InvRow[] = [["Плательщик", "сосед-бухгалтер"], ["За что", "выдох (углекислый газ)"], ["Период", "за год"], ["Тариф", "цена тонны CO2 в Европе"]];

/** Two invoices side by side: left = Миша (stack of `sheets` pages), right = neighbour (one page). Centres at x = ∓1.25. */
export const InvoicePair3D: React.FC<{ cam: Cam; sheets?: number; stackK?: number; totalA?: string; totalB?: string; exposure?: number; docW?: number }> = ({
  cam, sheets = 14, stackK = 1, totalA, totalB, exposure = 1.05, docW = 1.9,
}) => {
  const pa = useCanvasTex(1000, 1414, `A|${totalA}`, (g, W, H) => drawInvoice(g, W, H, { rows: MISHA_ROWS, total: totalA, name: "МИША" }));
  const pb = useCanvasTex(1000, 1414, `B|${totalB}`, (g, W, H) => drawInvoice(g, W, H, { rows: ACC_ROWS, total: totalB, name: "СОСЕД-БУХГАЛТЕР" }));
  const h = docW * 1.414, th = 0.012;
  const n = Math.round(sheets * stackK);
  return (
    <>
      <DeskWorld cam={cam} exposure={exposure} />
      <group position={[-1.2, 0, 0]} rotation={[0, 0.06, 0]}>
        {Array.from({ length: n }, (_, i) => (
          <mesh key={i} position={[Math.sin(i * 1.7) * 0.025, th * (i + 0.5), Math.cos(i * 2.3) * 0.02]} rotation={[0, Math.sin(i * 0.9) * 0.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[docW, th * 0.9, h]} /><meshStandardMaterial color={i % 2 ? "#efe9dc" : "#e6dfd0"} roughness={0.9} />
          </mesh>))}
        <group position={[0, th * n + 0.004, 0]}><Paper w={docW} tex={pa} curl={0.02} /></group>
      </group>
      <group position={[1.25, 0.004, 0.05]} rotation={[0, -0.08, 0]}><Paper w={docW} tex={pb} /></group>
    </>
  );
};

/** World point above the stack (left) / sheet (right) for 2D tags. */
export const pairTop = (side: "A" | "B", sheets = 14): [number, number, number] => (side === "A" ? [-1.2, 0.012 * sheets + 0.02, -1.4] : [1.25, 0.02, -1.4]);

// ---------- SP4 brass balance ----------
const brass = (r = 0.28) => <meshStandardMaterial color="#C89B3C" roughness={r} metalness={0.95} />;
export const BreathScale3D: React.FC<{ cam: Cam; t: number; tilt: number; puff: number; rice: [number, number]; exposure?: number }> = ({ cam, t, tilt, puff, rice, exposure = 1.05 }) => {
  // beam pivot at (0, 1.25, 0); arms ±0.8; pans hang 0.55 below arm tips
  const arm = 0.8, pivotY = 1.25, hang = 0.55;
  const tipL: [number, number] = [-arm * Math.cos(tilt), pivotY - arm * Math.sin(tilt)], tipR: [number, number] = [arm * Math.cos(tilt), pivotY + arm * Math.sin(tilt)];
  const panL: [number, number, number] = [tipL[0], tipL[1] - hang, 0], panR: [number, number, number] = [tipR[0], tipR[1] - hang, 0];
  const grain = (i: number, k: number) => {
    const dropY = interpolate(k, [0, 1], [1.3, 0], { ...clamp, easing: ease.in });
    return k <= 0 ? null : (
      <mesh key={i} position={[panR[0] + (i ? 0.07 : -0.06), panR[1] + 0.045 + dropY, i ? 0.04 : -0.03]} rotation={[0, i ? 0.9 : -0.4, Math.PI / 2 + (i ? 0.15 : -0.1)]} scale={[1, 2.7, 1]} castShadow>
        <sphereGeometry args={[0.022, 18, 12]} />
        <meshPhysicalMaterial color="#F6F1E4" roughness={0.35} clearcoat={0.6} transmission={0.15} thickness={0.02} />
      </mesh>
    );
  };
  return (
    <>
      <DeskWorld cam={cam} exposure={exposure} />
      {/* base + post */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow><cylinderGeometry args={[0.42, 0.48, 0.06, 48]} />{brass(0.35)}</mesh>
      <mesh position={[0, 0.65, 0]} castShadow><cylinderGeometry args={[0.035, 0.05, 1.2, 24]} />{brass()}</mesh>
      <mesh position={[0, pivotY, 0]} castShadow><sphereGeometry args={[0.06, 24, 16]} />{brass()}</mesh>
      {/* pointer */}
      <mesh position={[0, pivotY + 0.16, 0.0]} rotation={[0, 0, tilt]} castShadow><boxGeometry args={[0.018, 0.3, 0.018]} />{brass(0.2)}</mesh>
      {/* beam */}
      <mesh position={[0, pivotY, 0]} rotation={[0, 0, tilt]} castShadow><boxGeometry args={[arm * 2 + 0.06, 0.035, 0.04]} />{brass()}</mesh>
      {[panL, panR].map((p, i) => {
        const tip = i ? tipR : tipL;
        return (
          <group key={i}>
            {[-1, 1].map((s) => {
              const a = new THREE.Vector3(tip[0], tip[1], 0), b = new THREE.Vector3(p[0] + s * 0.2, p[1] + 0.02, 0);
              const mid = a.clone().add(b).multiplyScalar(0.5), d = b.clone().sub(a);
              const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
              return <mesh key={s} position={mid} quaternion={q}><cylinderGeometry args={[0.004, 0.004, d.length(), 6]} />{brass(0.2)}</mesh>;
            })}
            <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[0.26, 0.2, 0.04, 40]} />{brass(0.3)}</mesh>
          </group>
        );
      })}
      {grain(0, rice[0])}{grain(1, rice[1])}
      {/* the exhale settled on the left pan: a soft breathing cloud of white spheres */}
      {puff > 0 && <group position={[panL[0], panL[1] + 0.13, 0]} scale={[puff, puff, puff]}>
        {[[0, 0, 0, 0.13], [0.09, 0.03, 0.04, 0.09], [-0.08, 0.04, -0.03, 0.1], [0.02, 0.1, 0.0, 0.085], [-0.03, -0.02, 0.08, 0.08]].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x + Math.sin(t * 1.3 + i) * 0.01, y + Math.sin(t * 1.7 + i * 2) * 0.012, z]}>
            <sphereGeometry args={[r * (1 + 0.05 * Math.sin(t * 2 + i)), 24, 18]} />
            <meshStandardMaterial color="#ffffff" emissive="#dff3f6" emissiveIntensity={0.35} transparent opacity={0.32} roughness={1} depthWrite={false} />
          </mesh>))}
      </group>}
    </>
  );
};
export const SCALE_PAN_L = (tilt: number): [number, number, number] => [-0.8 * Math.cos(tilt), 1.25 - 0.8 * Math.sin(tilt) - 0.55 + 0.15, 0];
export const SCALE_PAN_R = (tilt: number): [number, number, number] => [0.8 * Math.cos(tilt), 1.25 + 0.8 * Math.sin(tilt) - 0.55 + 0.05, 0];

// ---------- SP9 tonne cube ----------
export const CUBE = { side: 8.1, x: 2.0, z: -2.5 };
export const cubeTop = (): [number, number, number] => [CUBE.x - CUBE.side / 2 + 0.6, CUBE.side, CUBE.z + CUBE.side / 2];
export const TonneCube3D: React.FC<{ cam: Cam; t: number; grow?: number; exposure?: number }> = ({ cam, t, grow = 1, exposure = 1.0 }) => {
  const s = CUBE.side;
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(s, s, s)), [s]);
  const motes = useMemo(() => { let q = 21; const r = () => ((q = (q * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: 34 }, () => [r() - 0.5, r(), r() - 0.5, 0.6 + r() * 1.1, r() * 6.28] as const); }, []);
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} />
      <StudioEnv intensity={0.7} room="room" />
      <hemisphereLight args={["#dbeaff", "#6a6258", 0.7]} />
      <directionalLight position={[-12, 18, 10]} intensity={2.3} color="#fff1dc" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={16} shadow-camera-bottom={-16} shadow-bias={-0.0005} />
      {/* plaza: concrete slabs */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[120, 120]} /><meshStandardMaterial color="#a8a39a" roughness={0.95} /></mesh>
      {Array.from({ length: 25 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-24 + i * 2, 0.003, 0]}><planeGeometry args={[0.03, 60]} /><meshStandardMaterial color="#8d887f" roughness={1} /></mesh>)}
      {/* far city blocks for scale */}
      {Array.from({ length: 9 }, (_, i) => <mesh key={`b${i}`} position={[-22 + i * 6, 5 + (i % 3) * 3, -26]} castShadow><boxGeometry args={[5, 10 + (i % 3) * 6, 5]} /><meshStandardMaterial color={["#8E7F6E", "#6F7F8F", "#9C8A78"][i % 3]} roughness={0.9} /></mesh>)}
      {/* the cube grows up from the ground (grow 0..1) */}
      <group position={[CUBE.x, (s * grow) / 2, CUBE.z]} scale={[1, Math.max(0.001, grow), 1]}>
        <mesh renderOrder={2}><boxGeometry args={[s, s, s]} /><meshStandardMaterial color={BT.breathTint} transparent opacity={0.16} roughness={0.2} metalness={0} depthWrite={false} side={THREE.DoubleSide} /></mesh>
        <lineSegments geometry={edges} renderOrder={3}><lineBasicMaterial color="#ffffff" transparent opacity={0.85} /></lineSegments>
        {motes.map(([x, y, z, r, ph], i) => (
          <mesh key={i} position={[x * s * 0.85 + Math.sin(t * 0.4 + ph) * 0.3, (y - 0.5) * s * 0.85, z * s * 0.85]} renderOrder={1}>
            <sphereGeometry args={[r, 16, 12]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.07} depthWrite={false} />
          </mesh>))}
      </group>
      {/* Миша on his bike for scale, stopped next to the cube */}
      <group position={[CUBE.x - s / 2 - 2.2, 0, CUBE.z + s / 2 + 0.6]} rotation={[0, 0.5, 0]}><CourierFigure crank={0.6} spin={0} /></group>
    </>
  );
};
export const MISHA_BY_CUBE: [number, number, number] = [CUBE.x - CUBE.side / 2 - 2.2, 1.6, CUBE.z + CUBE.side / 2 + 0.6];
