import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhCatGrave: React.FC = () => <ChapterEdit id="nh5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH5-CatGrave", slug: "nh_c5", component: NhCatGrave, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
