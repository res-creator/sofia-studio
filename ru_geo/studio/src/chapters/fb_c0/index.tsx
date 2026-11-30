import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const FbColdOpen: React.FC = () => <ChapterEdit id="fb0" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "FB0-ColdOpen", slug: "fb_c0", component: FbColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
