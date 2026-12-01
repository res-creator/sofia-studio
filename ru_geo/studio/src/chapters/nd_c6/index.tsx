import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NdLaw: React.FC = () => <ChapterEdit id="nd6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "ND6-Law", slug: "nd_c6", component: NdLaw, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
