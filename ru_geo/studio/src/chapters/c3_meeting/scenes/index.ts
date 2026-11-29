import { EggWaits, Gathering, ShellCloses, Subscribe, TapeShot } from "./EggShots";
import { CalendarOne, JarHeap, NotSpeed } from "./TableShots";
import { PhotoFinish, Steps } from "./RaceShots";

export const SCENES: Record<string, React.FC> = {
  eggWaits: EggWaits, calendarOne: CalendarOne, jarHeap: JarHeap, gathering: Gathering, tape: TapeShot, shellCloses: ShellCloses,
  photoFinish: PhotoFinish, steps: Steps, subscribe: Subscribe, notSpeed: NotSpeed,
};
