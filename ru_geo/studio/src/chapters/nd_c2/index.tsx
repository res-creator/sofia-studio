import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const NdExperiment: React.FC = () => <ChapterEdit id="nd2" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "ND2-Experiment", slug: "nd_c2", component: NdExperiment, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
