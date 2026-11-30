import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const FbErrors: React.FC = () => <ChapterEdit id="fb2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "FB2-ErrorsComeTrue", slug: "fb_c2", component: FbErrors, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
