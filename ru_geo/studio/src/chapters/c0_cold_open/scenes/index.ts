import { CorralWord, FeetStart, FinishAerial, GoshaRunner, Listener, NoMap, RoadAhead, RouteRuler } from "./RaceShots";
import { MedalShot, SplitFlapShot } from "./Objects";
import { EyepieceShot, GoshaAmong, GoshaMicro, Swarm300, Title } from "./MicroShots";
import { Third } from "./Third";

export const SCENES: Record<string, React.FC> = {
  feetStart: FeetStart, corralWord: CorralWord, finishAerial: FinishAerial, medal: MedalShot, noMap: NoMap, routeRuler: RouteRuler,
  eyepiece: EyepieceShot, goshaRunner: GoshaRunner, goshaMicro: GoshaMicro, swarm300: Swarm300, goshaAmong: GoshaAmong,
  splitFlap: SplitFlapShot, listener: Listener, roadAhead: RoadAhead, third: Third, title: Title,
};
