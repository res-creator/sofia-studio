import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const WsOthers: React.FC = () => <ChapterEdit id="ws5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "WS5-Others", slug: "ws_c5", component: WsOthers, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
