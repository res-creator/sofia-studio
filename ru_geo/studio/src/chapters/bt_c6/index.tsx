import { ChapterEdit } from "../../lib/Edit";
import { SHOTS, TOTAL, FILM_FROM } from "./timeline";
import { SCENES } from "./scenes";

export const BtWhatToPay: React.FC = () => <ChapterEdit id="bt6" shots={SHOTS} scenes={SCENES} />;
export const chapter = { id: "BT6-WhatToPay", slug: "bt_c6", component: BtWhatToPay, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
