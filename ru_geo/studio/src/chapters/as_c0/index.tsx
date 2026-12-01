import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const AsColdOpen: React.FC = () => <ChapterEdit id="as0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "AS0-ColdOpen", slug: "as_c0", component: AsColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
