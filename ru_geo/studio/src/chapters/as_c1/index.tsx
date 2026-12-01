import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const AsSalary: React.FC = () => <ChapterEdit id="as1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "AS1-SalaryInTokens", slug: "as_c1", component: AsSalary, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
