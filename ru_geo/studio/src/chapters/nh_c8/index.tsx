import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhFinale: React.FC = () => <ChapterEdit id="nh8" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH8-Finale", slug: "nh_c8", component: NhFinale, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
