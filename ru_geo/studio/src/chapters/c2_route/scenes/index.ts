import { Card, MapCounts, MapFork, MapSieve, MapStart, MapUnknown } from "./Map";
import { Finish, Hairpin, PhStrip, Sift, Sources, Tent } from "./World";
import { Acid, GoshaTube, Mucus, Shelter } from "./Micro";
import { DiceShot, StopwatchShot } from "./Props";

export const SCENES: Record<string, React.FC> = {
  card: Card, mapStart: MapStart, phStrip: PhStrip, acid: Acid, mapSieve: MapSieve, sift: Sift, mucus: Mucus, mapFork: MapFork, hairpin: Hairpin,
  mapCounts: MapCounts, sources: Sources, tent: Tent, shelter: Shelter, stopwatch: StopwatchShot, goshaTube: GoshaTube, dice: DiceShot, mapUnknown: MapUnknown, finish: Finish,
};
