import { Locks, ReelsNo } from "./ReelShots";
import { Age, DiceShot, Tape } from "./PropShots";

export const SCENES: Record<string, React.FC> = {
  locks: Locks, tape: Tape, reelsNo: ReelsNo, dice: DiceShot, age: Age,
};
