import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const PnQuiet: React.FC = () => <ChapterEdit id="pn5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "PN5-Quiet", slug: "pn_c5", component: PnQuiet, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
