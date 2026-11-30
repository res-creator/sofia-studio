import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const FbWhereFriendsGo: React.FC = () => <ChapterEdit id="fb4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "FB4-WhereFriendsGo", slug: "fb_c4", component: FbWhereFriendsGo, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
