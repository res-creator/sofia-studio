import { AbsoluteFill } from "remotion";
import { ChapterEdit } from "../../lib/Edit";
import { IoHud } from "../../lib/io/Hud";
import { SHOTS, TOTAL, FILM_FROM, HUD_HIDE } from "./timeline";
import { SCENES } from "./scenes";

// Every io chapter mounts the film-wide HUD (day clock + 500 ₽ wallet) ONCE over its edit, like this.
export const IoColdOpen: React.FC = () => (
  <AbsoluteFill>
    <ChapterEdit id="io0" shots={SHOTS} scenes={SCENES} />
    <IoHud filmFrom={FILM_FROM} hide={HUD_HIDE} />
  </AbsoluteFill>
);
export const chapter = { id: "IO0-ColdOpen", slug: "io_c0", component: IoColdOpen, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
