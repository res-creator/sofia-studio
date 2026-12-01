import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const AsSpend: React.FC = () => <ChapterEdit id="as4" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "AS4-WhatTheySpendOn", slug: "as_c4", component: AsSpend, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
