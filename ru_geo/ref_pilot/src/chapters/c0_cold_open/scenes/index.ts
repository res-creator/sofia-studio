import { S16Map } from "./S16Map";
import { S08Doors, S09Indicator } from "./S08S09Elevator";
import { S12Scales } from "./S12Scales";
import { S11Cutaway } from "./S11Cutaway";
import { S07TowerGrows } from "./S07TowerGrows";
import { S17GhostTower } from "./S17GhostTower";
import { S13RopeSnap } from "./S13RopeSnap";
import { S01RopePullback } from "./S01RopePullback";
import { S20Tensile, S21RopeCounter, S22Dubai, S23Question, S24Ropes, S25Atrium, S26Halfway, S27Machine, S28Formula, S30Card } from "./S20S30";
import { S02Concrete, S03Crowd, S04Hoist, S05ShaftWord, S06BurjUp, S10GlassLift, S14Title, S15Dubai, S19Crane } from "./FootageShots";

// shot name (timeline.ts) -> scene component. Each scene runs from its own frame 0.
export const SCENES: Record<string, React.FC> = {
  ropeMacroPullback: S01RopePullback, ropeSnap: S13RopeSnap, ghostTower: S17GhostTower, towerGrows: S07TowerGrows, cutaway: S11Cutaway, scales: S12Scales, map: S16Map, timurDoors: S08Doors, floorIndicator: S09Indicator,
  concrete: S02Concrete, crowd: S03Crowd, hoistRopes: S04Hoist, shaftWord: S05ShaftWord, burjUp: S06BurjUp,
  glassLift: S10GlassLift, title: S14Title, dubai: S15Dubai, crane: S19Crane,
  tensile: S20Tensile, ropeCounter: S21RopeCounter, dubaiDusk: S22Dubai, question: S23Question, ropesCheck: S24Ropes, atriumHalf: S25Atrium,
  halfway: S26Halfway, machine: S27Machine, formula: S28Formula, card1: S30Card,
};
