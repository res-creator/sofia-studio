import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const FbForecast: React.FC = () => <ChapterEdit id="fb6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "FB6-Forecast", slug: "fb_c6", component: FbForecast, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
