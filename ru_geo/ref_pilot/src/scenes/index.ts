import { S12Scales } from "./S12Scales";
import { S11Cutaway } from "./S11Cutaway";
import { S07TowerGrows } from "./S07TowerGrows";
import { S17GhostTower } from "./S17GhostTower";
import { S13RopeSnap } from "./S13RopeSnap";
import { S01RopePullback } from "./S01RopePullback";
import { S02Concrete, S03Crowd, S04Hoist, S05ShaftWord, S06BurjUp, S10GlassLift, S14Title, S15Dubai, S19Crane } from "./FootageShots";

// shot name (timeline.ts) -> scene component. Each scene runs from its own frame 0.
export const SCENES: Record<string, React.FC> = {
  ropeMacroPullback: S01RopePullback, ropeSnap: S13RopeSnap, ghostTower: S17GhostTower, towerGrows: S07TowerGrows, cutaway: S11Cutaway, scales: S12Scales,
  concrete: S02Concrete, crowd: S03Crowd, hoistRopes: S04Hoist, shaftWord: S05ShaftWord, burjUp: S06BurjUp,
  glassLift: S10GlassLift, title: S14Title, dubai: S15Dubai, crane: S19Crane,
};
