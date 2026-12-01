import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NdNotMean: React.FC = () => <ChapterEdit id="nd3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "ND3-NotMean", slug: "nd_c3", component: NdNotMean, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
