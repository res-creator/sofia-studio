import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Result: React.FC = () => <ChapterEdit id="c7" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C7-Result", slug: "c7_result", component: Result, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
