import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const WsBillion: React.FC = () => <ChapterEdit id="ws4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "WS4-Billion", slug: "ws_c4", component: WsBillion, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
