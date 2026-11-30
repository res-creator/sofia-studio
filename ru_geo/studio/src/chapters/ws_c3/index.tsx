import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const WsCh3: React.FC = () => <ChapterEdit id="ws3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "WS3-InnerClock", slug: "ws_c3", component: WsCh3, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
