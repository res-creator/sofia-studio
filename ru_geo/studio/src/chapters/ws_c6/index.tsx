import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const WsCalc: React.FC = () => <ChapterEdit id="ws6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "WS6-Calc", slug: "ws_c6", component: WsCalc, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
