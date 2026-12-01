import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhC4: React.FC = () => <ChapterEdit id="nh4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH4-Road", slug: "nh_c4", component: NhC4, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
