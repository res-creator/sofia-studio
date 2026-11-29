import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Meeting: React.FC = () => <ChapterEdit id="c3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C3-Meeting", slug: "c3_meeting", component: Meeting, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
