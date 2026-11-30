import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const BtDebt: React.FC = () => <ChapterEdit id="bt4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "BT4-Debt", slug: "bt_c4", component: BtDebt, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
