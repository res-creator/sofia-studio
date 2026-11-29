// Registry of episode chapters (one folder per STORYBOARD_REF.md chapter). Add c1_rope, c2_weight, … here.
import { chapter as c0 } from "./c0_cold_open";
import { chapter as c1 } from "./c1_rope"; // agent A
import { chapter as labA } from "./zz_labA"; // agent A look-dev lab (not in the film)
import { chapter as c6 } from "./c6_limit"; // agent D
import { chapter as c3 } from "./c3_wind"; // agent C
import { chapter as c4 } from "./c4_jeddah"; // agent C
import { chapter as c2 } from "./c2_weight"; // agent B
import { chapter as c5 } from "./c5_wright"; // agent B

export const CHAPTERS = [labA, c0, c1, c2, c3, c4, c5, c6];
