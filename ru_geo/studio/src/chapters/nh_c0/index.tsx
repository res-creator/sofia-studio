import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NhColdOpen: React.FC = () => <ChapterEdit id="nh0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "NH0-ColdOpen", slug: "nh_c0", component: NhColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
