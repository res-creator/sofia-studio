// SP9 «4-2-1» (builder A, chapter 2): ceramic figurines on an inverted glass-shelf pyramid in the light studio. Top shelf: 4 elders
// (amber glaze), middle: 2 parents (white), bottom pedestal: 1 child (coral). The whole stack rests on the child's small pedestal
// through one steel pole. Each row drops in on its cue with a bounce; the stack wobbles when the heavy top row lands.
import React, { useMemo } from "react";
import * as THREE from "three";
import { interpolate } from "remotion";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup, StudioEnv } from "../../three/env";
import { ease } from "../../theme";
import { PERSONA, clamp } from "../theme";

const bodyPts = [[0, 0], [0.16, 0], [0.17, 0.03], [0.12, 0.08], [0.1, 0.3], [0.13, 0.5], [0.11, 0.56], [0.06, 0.6], [0, 0.6]];
/** Figurine: lathe body + head; `old` = stooped (head forward), `small` = child scale. */
export const Figurine: React.FC<{ color: string; old?: boolean; scale?: number; glaze?: number }> = ({ color, old, scale = 1, glaze = 0.25 }) => {
  const body = useMemo(() => new THREE.LatheGeometry(bodyPts.map(([a, b]) => new THREE.Vector2(a, b)), 40), []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color, roughness: glaze, clearcoat: 0.8, clearcoatRoughness: 0.15 }), [color, glaze]);
  return (
    <group scale={[scale, scale, scale]}>
      <mesh geometry={body} material={mat} castShadow receiveShadow />
      <mesh position={[0, 0.72, old ? 0.04 : 0]} material={mat} castShadow><sphereGeometry args={[0.1, 28, 20]} /></mesh>
      {old && <mesh position={[0.13, 0.28, 0.05]} rotation={[0, 0, -0.08]} castShadow><cylinderGeometry args={[0.012, 0.012, 0.56, 8]} /><meshStandardMaterial color="#6b4b2e" roughness={0.5} /></mesh>}
    </group>
  );
};

const Shelf: React.FC<{ y: number; w: number }> = ({ y, w }) => (
  <mesh position={[0, y, 0]} castShadow receiveShadow>
    <boxGeometry args={[w, 0.05, 0.62]} />
    <meshPhysicalMaterial color="#e9f3f7" roughness={0.08} transmission={0.55} thickness={0.05} metalness={0} clearcoat={1} />
  </mesh>
);

export const SHELF = { top: 1.9, mid: 0.95, ped: 0.34 };

export const Pyramid421: React.FC<{ f: number; cam: Cam; at: [number, number, number]; sway?: number }> = ({ f, cam, at, sway = 1 }) => {
  const drop = (t: number) => {
    const k = interpolate(f, [t, t + 10], [0, 1], { ...clamp, easing: ease.back });
    return { y: (1 - k) * 1.6, o: k > 0 ? 1 : 0 };
  };
  const top = drop(at[0]), mid = drop(at[1]), low = drop(at[2]);
  const w = f > at[0] + 8 ? Math.sin((f - at[0] - 8) / 4.5) * Math.exp(-(f - at[0] - 8) / 22) * 0.05 * sway : 0;
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={1.0} />
      <StudioEnv intensity={0.9} room="room" />
      <ambientLight intensity={0.35} />
      <spotLight position={[-3, 6, 4]} angle={0.5} penumbra={0.9} intensity={90} distance={20} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={8} />
      <directionalLight position={[4, 3, -3]} intensity={0.8} color="#cfe0ff" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#dfe2e5" roughness={0.85} /></mesh>
      <mesh position={[0, 0, -6]} receiveShadow><planeGeometry args={[40, 20]} /><meshStandardMaterial color="#e4e7ea" roughness={1} /></mesh>
      {/* pedestal (child) */}
      <mesh position={[0, SHELF.ped / 2, 0]} castShadow receiveShadow><cylinderGeometry args={[0.3, 0.34, SHELF.ped, 48]} /><meshStandardMaterial color="#f3f4f5" roughness={0.35} /></mesh>
      <group rotation={[0, 0, w]} position={[0, SHELF.ped, 0]}>
        <group position={[0, -SHELF.ped, 0]}>
          <mesh position={[0.42, (SHELF.top + SHELF.ped) / 2, -0.18]} castShadow><cylinderGeometry args={[0.025, 0.025, SHELF.top - SHELF.ped, 12]} /><meshStandardMaterial color="#b9c0c7" metalness={0.9} roughness={0.25} /></mesh>
          <mesh position={[-0.42, (SHELF.top + SHELF.ped) / 2, -0.18]} castShadow><cylinderGeometry args={[0.025, 0.025, SHELF.top - SHELF.ped, 12]} /><meshStandardMaterial color="#b9c0c7" metalness={0.9} roughness={0.25} /></mesh>
          <Shelf y={SHELF.mid} w={1.5} />
          <Shelf y={SHELF.top} w={2.7} />
          {[-0.98, -0.33, 0.33, 0.98].map((x, i) => (
            <group key={i} position={[x, SHELF.top + 0.025 + top.y + (i % 2) * 0.0, 0.02]} visible={top.o > 0} rotation={[0, (i - 1.5) * 0.12, 0]}>
              <Figurine color={PERSONA.zhao} old scale={0.95} />
            </group>
          ))}
          {[-0.3, 0.3].map((x, i) => (
            <group key={i} position={[x, SHELF.mid + 0.025 + mid.y, 0.02]} visible={mid.o > 0}><Figurine color="#f4f1ec" scale={1.0} /></group>
          ))}
        </group>
      </group>
      <group position={[0, SHELF.ped + low.y, 0.05]} visible={low.o > 0}><Figurine color={PERSONA.lin} scale={0.62} /></group>
    </>
  );
};
