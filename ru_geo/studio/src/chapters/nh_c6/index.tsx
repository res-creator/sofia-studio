import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhJapanAnswer: React.FC = () => <ChapterEdit id="nh6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH6-JapanAnswer", slug: "nh_c6", component: NhJapanAnswer, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
