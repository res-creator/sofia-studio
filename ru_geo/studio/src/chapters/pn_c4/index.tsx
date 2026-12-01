import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const PnWorkNoon: React.FC = () => <ChapterEdit id="pn4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "PN4-WorkNoon", slug: "pn_c4", component: PnWorkNoon, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
