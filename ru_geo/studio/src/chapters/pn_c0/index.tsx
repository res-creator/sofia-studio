import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const PnColdOpen: React.FC = () => <ChapterEdit id="pn0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "PN0-ColdOpen", slug: "pn_c0", component: PnColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
