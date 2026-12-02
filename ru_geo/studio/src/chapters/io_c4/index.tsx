import { AbsoluteFill } from "remotion";
import { ChapterEdit } from "../../lib/Edit";
import { IoHud } from "../../lib/io/Hud";
import { SHOTS, TOTAL, FILM_FROM, HUD_HIDE } from "./timeline";
import { SCENES } from "./scenes";

// The film-wide HUD (day clock + 500 ₽ wallet) is mounted ONCE over the edit (as in io_c0).
export const IoAirportClinic: React.FC = () => (
  <AbsoluteFill>
    <ChapterEdit id="io4" shots={SHOTS} scenes={SCENES} />
    <IoHud filmFrom={FILM_FROM} hide={HUD_HIDE} />
  </AbsoluteFill>
);
export const chapter = { id: "IO4-AirportClinic", slug: "io_c4", component: IoAirportClinic, shots: SHOTS, scenes: SCENES, total: TOTAL, filmFrom: FILM_FROM };
