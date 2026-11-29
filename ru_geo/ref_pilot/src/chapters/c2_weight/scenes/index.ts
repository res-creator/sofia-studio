import * as G from "./Graphics2";
import * as F from "./Footage2";

// shot name (timeline.ts) -> scene component. Each scene runs from its own frame 0.
export const SCENES: Record<string, React.FC> = {
  card: G.S2Card, slabs: G.S2Slabs, drill: F.S2Drill, piles: G.S2Piles, pileCage: F.S2PileCage, mixer: F.S2Mixer, soil: G.S2Soil,
  burjDown: F.S2BurjDown, yPlan: G.S2YPlan, column: G.S2Column, spire: F.S2Spire, pump: F.S2Pump, year2008: F.S2Year2008,
  pipe606: G.S2Pipe606, record: F.S2Record, heat: F.S2Heat, ice: F.S2Ice, setPipe: G.S2SetPipe, cranes: F.S2Cranes,
  objects: G.S2Objects, burjTop: F.S2BurjTop, loads: G.S2Loads, plans: F.S2Plans, ghost: G.S2Ghost, pilesFlash: G.S2PilesFlash,
  pencil: G.S2Pencil, weld: F.S2Weld, worker: F.S2Worker, deck: F.S2Deck, mug: F.S2Mug, wind: F.S2Wind, cup: G.S2Cup, storm: F.S2Storm,
};
