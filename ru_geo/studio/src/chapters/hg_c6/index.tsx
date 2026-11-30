import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const HgChapter6: React.FC = () => <ChapterEdit id="hg6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "HG6-Others", slug: "hg_c6", component: HgChapter6, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
