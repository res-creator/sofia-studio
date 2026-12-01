import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const AsMoneyOrAi: React.FC = () => <ChapterEdit id="as7" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "AS7-MoneyOrAi", slug: "as_c7", component: AsMoneyOrAi, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
