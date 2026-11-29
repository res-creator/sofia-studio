import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Wright: React.FC = () => <ChapterEdit id="c5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C5-Wright", slug: "c5_wright", component: Wright, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
