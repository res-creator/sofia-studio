import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

// Ends at film 180.0 s on a hard cut; chapter 2 (c2_weight) opens with the П2 flash and its card.
export const Rope: React.FC = () => <ChapterEdit id="c1" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "C1-Rope", slug: "c1_rope", component: Rope, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
