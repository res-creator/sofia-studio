import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const ColdOpen: React.FC = () => <ChapterEdit id="c0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C0-ColdOpen", slug: "c0_cold_open", component: ColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
