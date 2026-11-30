import { Earth, Scale } from "./Three";
import { Ages, Card, Count, Country, Difference, Lab, Mankind, MoreOfUs, NotDegrees, Sleep, TwoBillion, Water, WhoPays } from "./Real";
import { PerPerson, Rank, Tracer } from "./Graphic";
export const SCENES: Record<string, React.FC> = {
  card: Card, scale: Scale, count: Count, sleep: Sleep, mankind: Mankind, lab: Lab, ages: Ages, water: Water, tracer: Tracer, difference: Difference,
  earth: Earth, twoBillion: TwoBillion, perPerson: PerPerson, moreOfUs: MoreOfUs, country: Country, rank: Rank, notDegrees: NotDegrees, whoPays: WhoPays,
};
