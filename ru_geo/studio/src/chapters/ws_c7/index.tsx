import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const WsFinale: React.FC = () => <ChapterEdit id="ws7" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "WS7-Finale", slug: "ws_c7", component: WsFinale, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
