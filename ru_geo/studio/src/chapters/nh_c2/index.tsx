import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhC2: React.FC = () => <ChapterEdit id="nh2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH2-Kin", slug: "nh_c2", component: NhC2, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
