import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhRussia: React.FC = () => <ChapterEdit id="nh7" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH7-Russia", slug: "nh_c7", component: NhRussia, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
