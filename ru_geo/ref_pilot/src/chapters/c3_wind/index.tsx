import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Wind: React.FC = () => <ChapterEdit id="c3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C3-Wind", slug: "c3_wind", component: Wind, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
