import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const WsCh1: React.FC = () => <ChapterEdit id="ws1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "WS1-HourThatIsNot", slug: "ws_c1", component: WsCh1, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
