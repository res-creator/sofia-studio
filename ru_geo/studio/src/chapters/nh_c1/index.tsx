import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhC1: React.FC = () => <ChapterEdit id="nh1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH1-Record", slug: "nh_c1", component: NhC1, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
