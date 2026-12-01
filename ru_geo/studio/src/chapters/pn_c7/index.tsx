import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const PnYouInFrame: React.FC = () => <ChapterEdit id="pn7" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "PN7-YouInFrame", slug: "pn_c7", component: PnYouInFrame, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
