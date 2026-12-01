import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NdOneIn700: React.FC = () => <ChapterEdit id="nd4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "ND4-OneIn700", slug: "nd_c4", component: NdOneIn700, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
