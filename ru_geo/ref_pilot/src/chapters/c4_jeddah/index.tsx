import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Jeddah: React.FC = () => <ChapterEdit id="c4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C4-Jeddah", slug: "c4_jeddah", component: Jeddah, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
