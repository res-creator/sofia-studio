import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Limit: React.FC = () => <ChapterEdit id="c6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C6-Limit", slug: "c6_limit", component: Limit, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
