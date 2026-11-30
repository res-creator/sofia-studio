import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const HgChapter7: React.FC = () => <ChapterEdit id="hg7" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "HG7-Thirty", slug: "hg_c7", component: HgChapter7, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
