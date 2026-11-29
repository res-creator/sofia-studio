import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Window: React.FC = () => <ChapterEdit id="c4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C4-Window", slug: "c4_window", component: Window, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
