import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const FbSelfCheck: React.FC = () => <ChapterEdit id="fb5" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "FB5-SelfCheck", slug: "fb_c5", component: FbSelfCheck, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
