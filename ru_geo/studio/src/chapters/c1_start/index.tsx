import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Start: React.FC = () => <ChapterEdit id="c1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C1-Start", slug: "c1_start", component: Start, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
