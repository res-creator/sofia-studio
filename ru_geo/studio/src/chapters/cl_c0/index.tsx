import { AbsoluteFill } from "remotion";
import { ChapterEdit } from "../../lib/Edit";
import { ChequeHud } from "../../lib/cl/Receipt";
import { SHOTS, TOTAL, FILM_FROM, HUD_HIDE } from "./timeline";
import { SCENES } from "./scenes";

// Every cl chapter mounts the film-wide «ЧЕК» HUD ONCE over its edit, like this.
export const ClColdOpen: React.FC = () => (
  <AbsoluteFill>
    <ChapterEdit id="cl0" shots={SHOTS} scenes={SCENES} />
    <ChequeHud filmFrom={FILM_FROM} hide={HUD_HIDE} />
  </AbsoluteFill>
);
export const chapter = { id: "CL0-ColdOpen", slug: "cl_c0", component: ClColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
