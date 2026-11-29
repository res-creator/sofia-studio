import { Locks, ReelsNo } from "./ReelShots";
import { Age, DiceShot, Tape } from "./PropShots";
import { Couple, Crowd, Dandelion, DiceReal, Embryo, Fields, Implant, Question, Runner, Six, Third, Year } from "./LifeShots";

export const SCENES: Record<string, React.FC> = {
  locks: Locks, tape: Tape, reelsNo: ReelsNo, runner: Runner, dice: DiceShot, diceReal: DiceReal, age: Age, crowd: Crowd, embryo: Embryo,
  implant: Implant, third: Third, dandelion: Dandelion, couple: Couple, fields: Fields, year: Year, six: Six, question: Question,
};
