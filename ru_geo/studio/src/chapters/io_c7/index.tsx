import { AbsoluteFill } from "remotion";
import { ChapterEdit } from "../../lib/Edit";
import { IoHud } from "../../lib/io/Hud";
import { SHOTS, TOTAL, FILM_FROM, HUD_HIDE } from "./timeline";
import { SCENES } from "./scenes";

export const IoPrice: React.FC = () => (
  <AbsoluteFill>
    <ChapterEdit id="io7" shots={SHOTS} scenes={SCENES} />
    <IoHud filmFrom={FILM_FROM} hide={HUD_HIDE} />
  </AbsoluteFill>
);
export const chapter = { id: "IO7-Price", slug: "io_c7", component: IoPrice, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
