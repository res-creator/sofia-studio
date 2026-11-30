import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const BtColdOpen: React.FC = () => <ChapterEdit id="bt0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "BT0-ColdOpen", slug: "bt_c0", component: BtColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
