import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const HgCh1: React.FC = () => <ChapterEdit id="hg1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "HG1-Ch1", slug: "hg_c1", component: HgCh1, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
