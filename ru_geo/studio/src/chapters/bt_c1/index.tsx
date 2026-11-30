import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const BtExhale: React.FC = () => <ChapterEdit id="bt1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "BT1-ExhaleOfMankind", slug: "bt_c1", component: BtExhale, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
