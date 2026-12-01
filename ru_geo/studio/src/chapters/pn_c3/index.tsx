import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const PnUnderWater: React.FC = () => <ChapterEdit id="pn3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "PN3-UnderWater", slug: "pn_c3", component: PnUnderWater, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
