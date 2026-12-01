import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhC3: React.FC = () => <ChapterEdit id="nh3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH3-Silence", slug: "nh_c3", component: NhC3, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
