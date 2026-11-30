import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const HgCh2: React.FC = () => <ChapterEdit id="hg2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "HG2-Ch2", slug: "hg_c2", component: HgCh2, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
