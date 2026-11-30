import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const WsCh2: React.FC = () => <ChapterEdit id="ws2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "WS2-ThreeWinters", slug: "ws_c2", component: WsCh2, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
