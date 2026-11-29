import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Weight: React.FC = () => <ChapterEdit id="c2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C2-Weight", slug: "c2_weight", component: Weight, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
