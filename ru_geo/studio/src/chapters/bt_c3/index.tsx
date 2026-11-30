import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const BtOurMath: React.FC = () => <ChapterEdit id="bt3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "BT3-OurMath", slug: "bt_c3", component: BtOurMath, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
