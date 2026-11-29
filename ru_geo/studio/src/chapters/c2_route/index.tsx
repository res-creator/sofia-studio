import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const Route: React.FC = () => <ChapterEdit id="c2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C2-Route", slug: "c2_route", component: Route, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
