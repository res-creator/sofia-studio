import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const AsCrutch: React.FC = () => <ChapterEdit id="as5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "AS5-Crutch", slug: "as_c5", component: AsCrutch, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
