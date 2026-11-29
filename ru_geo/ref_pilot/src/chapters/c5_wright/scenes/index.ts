import * as G from "./Graphics5";
import * as F from "./Footage5";

// shot name (timeline.ts) -> scene component. Each scene runs from its own frame 0.
export const SCENES: Record<string, React.FC> = {
  card: G.S5Card, city1956: F.S5City, midCentury: F.S5MidCentury, portrait: F.S5Portrait, needleRise: G.S5NeedleRise, chicago: F.S5Chicago,
  lineup: G.S5Lineup, derrick: F.S5Derrick, tripod: G.S5Tripod, desk: F.S5Desk, board: F.S5Board, tower1956: F.S5Tower1956,
  ropeShort: G.S5RopeShort, roof: F.S5Roof, sky: F.S5Sky, limb: F.S5Limb, pullback: G.S5Pullback, ropeJerk: G.S5RopeJerk,
  orbit: F.S5Orbit, thread: G.S5Thread,
};
