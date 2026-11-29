// Agent A look-dev lab for shared src/lib parts (not part of the film). Stills: node tools/stills.mjs out/labA LabA-Towers:0
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TowerModel } from "../../lib/three/TowerModel";
import { GroundShadow } from "../../lib/three/GroundShadow";
import { StudioEnv, GLSetup } from "../../lib/three/env";
import { CameraRig, Cam } from "../../lib/three/CameraRig";
import { TechBackground, Grain, Vignette } from "../../lib/Backgrounds";
import { ChapterCard } from "../../lib/ChapterCard";
import { CounterPlate } from "../../lib/CounterPlate";
import { RopeHank } from "../../lib/three/RopeHank";
import { Callout3D, Bracket3D, EdgeDash3D } from "../../lib/Callout3D";

export const Towers: React.FC = () => {
  const f = useCurrentFrame();
  const cam: Cam = { pos: [0, 4.6, 19], target: [0, 4.4, 0], fov: 36 };
  return (
    <AbsoluteFill>
      <TechBackground seed={3} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={0.95} />
        <StudioEnv intensity={0.8} />
        <directionalLight position={[-6, 10, 8]} intensity={3.0} color="#fff4e8" />
        <directionalLight position={[7, 4, -6]} intensity={2.4} color="#9fc6ff" />
        <ambientLight intensity={0.25} color="#9db4d6" />
        <TowerModel variant="taipei" position={[-4, 0, 0]} rotationY={0.6 + f * 0.01} />
        <TowerModel position={[0, 0, 0]} rotationY={0.5 + f * 0.01} />
        <TowerModel variant="jeddah" position={[4, 0, 0]} rotationY={0.3 + f * 0.01} />
        {[-4, 0, 4].map((x) => <GroundShadow key={x} position={[x, 0.01, 0]} size={[3.5, 2.5]} opacity={0.7} />)}
      </ThreeCanvas>
      <Bracket3D cam={cam} a={[6, 0, 0]} b={[6, 10, 0]} text="1 км" start={2} />
      <Callout3D cam={cam} at={[0, 8.28, 0]} text="828 м" start={2} dir={-1} />
      <EdgeDash3D cam={cam} a={[-4.4, 4.5, 0]} b={[-3.6, 4.5, 0]} start={2} />
      <Vignette strength={0.35} />
      <Grain id="lab" />
    </AbsoluteFill>
  );
};
export const TowerClose: React.FC = () => {
  const cam: Cam = { pos: [1.2, 3.2, 3.2], target: [0, 3.6, 0], fov: 40 };
  return (
    <AbsoluteFill>
      <TechBackground seed={4} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} />
        <GLSetup exposure={0.95} />
        <StudioEnv intensity={0.8} />
        <directionalLight position={[-6, 10, 8]} intensity={3.0} color="#fff4e8" />
        <directionalLight position={[7, 4, -6]} intensity={2.4} color="#9fc6ff" />
        <ambientLight intensity={0.25} color="#9db4d6" />
        <TowerModel rotationY={0.5} />
      </ThreeCanvas>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};
export const Card: React.FC = () => <ChapterCard number="1" word="ТРОС" icon={<RopeHank />} />;
export const Plate: React.FC = () => (
  <AbsoluteFill><TechBackground /><CounterPlate x={960} y={400} text="1854" start={0} caption="Нью-Йорк" /><CounterPlate x={960} y={750} value={useCurrentFrame() * 0.37} digits={2} suffix=" км" start={0} /></AbsoluteFill>
);
const SHOTS = [{ id: "L.1", from: 0, to: 60, name: "towers" }, { id: "L.2", from: 60, to: 120, name: "card" }, { id: "L.3", from: 120, to: 180, name: "plate" }, { id: "L.4", from: 180, to: 200, name: "towerClose" }];
const SCENES: Record<string, React.FC> = { towers: Towers, card: Card, plate: Plate, towerClose: TowerClose };
export const chapter = { id: "LabA", slug: "zz_labA", component: () => null, shots: SHOTS, scenes: SCENES, total: 200, filmFrom: 0 };
