import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const PnWhoSleeps: React.FC = () => <ChapterEdit id="pn1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "PN1-WhoSleeps", slug: "pn_c1", component: PnWhoSleeps, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
