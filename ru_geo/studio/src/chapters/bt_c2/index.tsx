import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const BtCourier: React.FC = () => <ChapterEdit id="bt2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "BT2-CourierPaysMore", slug: "bt_c2", component: BtCourier, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
