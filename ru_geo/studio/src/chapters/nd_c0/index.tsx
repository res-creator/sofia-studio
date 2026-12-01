import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NdColdOpen: React.FC = () => <ChapterEdit id="nd0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "ND0-ColdOpen", slug: "nd_c0", component: NdColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
