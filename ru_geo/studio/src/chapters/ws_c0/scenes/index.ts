import { EarthSpb, Lamps23, Reflector, VaryaWalk } from "./Three";
import { Counter11, FrostSun, LampsReal, SpbWord, Sunrise, Title, UsSuburb } from "./Real";
import { Billion, MapTeaser, Split, ThreeWinters } from "./Graphic";
export const SCENES: Record<string, React.FC> = {
  frostSun: FrostSun, earthSpb: EarthSpb, varyaWalk: VaryaWalk, reflector: Reflector, lampsReal: LampsReal, lamps23: Lamps23,
  sunrise: Sunrise, spbWord: SpbWord, counter11: Counter11, threeWinters: ThreeWinters, usSuburb: UsSuburb, billion: Billion,
  split: Split, mapTeaser: MapTeaser, title: Title,
};
