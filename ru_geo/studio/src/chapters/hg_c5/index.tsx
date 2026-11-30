import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const HgChapter5: React.FC = () => <ChapterEdit id="hg5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "HG5-RedLines", slug: "hg_c5", component: HgChapter5, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
