import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const BtTaxedAir: React.FC = () => <ChapterEdit id="bt5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "BT5-TaxedAir", slug: "bt_c5", component: BtTaxedAir, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
