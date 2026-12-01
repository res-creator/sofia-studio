import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const PnSkyCity: React.FC = () => <ChapterEdit id="pn2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "PN2-SkyCity", slug: "pn_c2", component: PnSkyCity, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
