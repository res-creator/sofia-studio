import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const HgColdOpen: React.FC = () => <ChapterEdit id="hg0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "HG0-ColdOpen", slug: "hg_c0", component: HgColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
