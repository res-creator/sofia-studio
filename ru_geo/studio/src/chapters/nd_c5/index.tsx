import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NdRussia: React.FC = () => <ChapterEdit id="nd5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "ND5-Russia", slug: "nd_c5", component: NdRussia, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
