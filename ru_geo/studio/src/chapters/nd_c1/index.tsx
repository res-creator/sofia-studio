import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NdPaperCeiling: React.FC = () => <ChapterEdit id="nd1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "ND1-PaperCeiling", slug: "nd_c1", component: NdPaperCeiling, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
