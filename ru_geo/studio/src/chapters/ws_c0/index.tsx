import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const WsColdOpen: React.FC = () => <ChapterEdit id="ws0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "WS0-ColdOpen", slug: "ws_c0", component: WsColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
