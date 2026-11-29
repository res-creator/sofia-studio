import { EggWaits, Gathering, ShellCloses, Subscribe, TapeShot } from "./EggShots";

export const SCENES: Record<string, React.FC> = {
  eggWaits: EggWaits, gathering: Gathering, tape: TapeShot, shellCloses: ShellCloses, subscribe: Subscribe,
};
