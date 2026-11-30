import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const FbThird: React.FC = () => <ChapterEdit id="fb1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "FB1-ThirdOfFriendships", slug: "fb_c1", component: FbThird, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
