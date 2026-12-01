import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const AsHowMuch: React.FC = () => <ChapterEdit id="as2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "AS2-HundredMillion", slug: "as_c2", component: AsHowMuch, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
