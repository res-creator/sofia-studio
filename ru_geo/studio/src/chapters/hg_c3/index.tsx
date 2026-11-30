import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const HgCh3: React.FC = () => <ChapterEdit id="hg3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "HG3-Ch3", slug: "hg_c3", component: HgCh3, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
