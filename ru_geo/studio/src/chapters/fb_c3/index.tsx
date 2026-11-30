import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const FbNotSaid: React.FC = () => <ChapterEdit id="fb3" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "FB3-WhatItDoesNotSay", slug: "fb_c3", component: FbNotSaid, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
