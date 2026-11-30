import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const HgChapter4: React.FC = () => <ChapterEdit id="hg4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "HG4-Price", slug: "hg_c4", component: HgChapter4, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
