import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const AsRubles: React.FC = () => <ChapterEdit id="as3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "AS3-InRubles", slug: "as_c3", component: AsRubles, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
