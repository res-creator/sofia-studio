import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Month: React.FC = () => <ChapterEdit id="c5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C5-Month", slug: "c5_month", component: Month, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
