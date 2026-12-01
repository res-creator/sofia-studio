import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const AsTutor: React.FC = () => <ChapterEdit id="as6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "AS6-Tutor", slug: "as_c6", component: AsTutor, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
