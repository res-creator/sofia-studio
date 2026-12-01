import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const PnTenAbove: React.FC = () => <ChapterEdit id="pn6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "PN6-TenAbove", slug: "pn_c6", component: PnTenAbove, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
