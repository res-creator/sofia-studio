import { ChanceLabels, ChanceRise, CeilingShot, DialEgg, GoshaDay, OnTime, WindowShot } from "./DialShots";
import { Coin, Couple, Leader, Waiting } from "./FootageShots";
import { EggArrives, Patience, TubeWait } from "./TubeShots";
import { Drift, Together, UnknownDay } from "./PaperShots";

export const SCENES: Record<string, React.FC> = {
  leader: Leader, onTime: OnTime, dialEgg: DialEgg, waiting: Waiting, window: WindowShot, goshaDay: GoshaDay, tubeWait: TubeWait,
  patience: Patience, eggArrives: EggArrives, chanceRise: ChanceRise, chanceLabels: ChanceLabels, ceiling: CeilingShot, coin: Coin,
  unknownDay: UnknownDay, drift: Drift, couple: Couple, together: Together,
};
