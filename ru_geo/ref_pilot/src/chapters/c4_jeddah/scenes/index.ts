import { S400Card, S404BurjVsTaipei, S407Podium, S409Jeddah1km, S412Stop63, S416Grow100, S421Cab10, S422Path600, S428Piles, S430TwoTowers, S431Section } from "./Jeddah3D";
import { S401Fireworks, S402Plate2010, S403BurjUp, S406Dubai, S408Map, S410Clouds, S411Photo2018, S413Abandoned, S414Resume, S415Plate2025, S417Plate2028, S418Sun, S419Slip2028, S420GlassLift, S423Minute, S424Coffee, S425Doc, S426Doors, S427Piling, S429Roots, S432Shaft } from "./Real";

// shot name (timeline.ts) -> scene component. Each scene runs from its own frame 0.
export const SCENES: Record<string, React.FC> = {
  card: S400Card, fireworks: S401Fireworks, plate2010: S402Plate2010, burjUp: S403BurjUp, burjVsTaipei: S404BurjVsTaipei, dubai: S406Dubai,
  podium: S407Podium, map: S408Map, jeddah1km: S409Jeddah1km, clouds: S410Clouds, photo2018: S411Photo2018, stop63: S412Stop63,
  abandoned: S413Abandoned, resume: S414Resume, plate2025: S415Plate2025, grow100: S416Grow100, plate2028: S417Plate2028, sun: S418Sun,
  slip2028: S419Slip2028, glassLift: S420GlassLift, cab10: S421Cab10, path600: S422Path600, minute: S423Minute, coffee: S424Coffee,
  doc: S425Doc, doors: S426Doors, piling: S427Piling, piles: S428Piles, roots: S429Roots, twoTowers: S430TwoTowers, section: S431Section, shaft: S432Shaft,
};
