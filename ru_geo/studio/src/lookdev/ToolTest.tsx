// Tiny capability tests (kept as look-dev compositions): micro world + HDRI PBR with transmission under software WebGL.
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useMemo } from "react";
import { CameraRig } from "../lib/three/CameraRig";
import { GLSetup } from "../lib/three/env";
import { Hdri } from "../lib/three/Hdri";
import { Bokeh, MicroBackdrop, Sperm, SpermSwarm, makeSwarm } from "../lib/micro/MicroScene";
import { ChapterCardV2 } from "../lib/ChapterCardV2";
import { Footage } from "../lib/Footage";
import { CutoutCard } from "../lib/CutoutCard";
import { WorldGrade } from "../lib/Grade";

export const MicroTest: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const sw = useMemo(() => makeSwarm(1500, "tt", { x: [-40, 40], y: 14, z: [-40, -2] }), []);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>
        <CameraRig pos={[0, 0.6, 9]} target={[0, 0, 0]} fov={32} />
        <MicroBackdrop t={t} />
        <SpermSwarm swarm={sw} t={t} />
        <Sperm t={t} pos={[0.5, 0, 0]} dir={[1, 0.08, 0.15]} scale={1} />
        <Bokeh t={t} focus={9} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

export const PbrTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#202326" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>
        <CameraRig pos={[0, 0.5, 6]} target={[0, 0, 0]} fov={30} />
        <GLSetup exposure={1.1} />
        <Hdri file="studio_small_09_1k.hdr" intensity={1.2} rotation={f * 0.02} />
        <mesh position={[-1.3, 0, 0]}><sphereGeometry args={[0.9, 64, 32]} /><meshPhysicalMaterial color="#ffd27a" metalness={1} roughness={0.22} /></mesh>
        <mesh position={[1.3, 0, 0]}><sphereGeometry args={[0.9, 64, 32]} /><meshPhysicalMaterial color="#cfefff" transmission={1} thickness={1.2} roughness={0.08} ior={1.4} /></mesh>
        <mesh position={[0, -0.9, -1.5]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[10, 10]} /><meshStandardMaterial color="#555" roughness={0.6} /></mesh>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

/** Chapter card v2 example (chapter 1 «Старт» over its own world) + a rembg cut-out card in the paper world. */
export const CardTest: React.FC = () => <ChapterCardV2 number="1" title="Старт" bg={<Footage src="c0_corral.mp4" vignette={0} />} />;
export const CutoutTest: React.FC = () => (
  <WorldGrade world="paper">
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 70% at 55% 45%, #8a6a44 0%, #3a2814 70%, #1a1008 100%)" }} />
    <CutoutCard src="img/ph_lw_replica_cut.png" x={1150} y={960} h={820} floor={0} start={0} />
  </WorldGrade>
);
