import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NdPriceOfLine: React.FC = () => <ChapterEdit id="nd7" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "ND7-PriceOfLine", slug: "nd_c7", component: NdPriceOfLine, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
