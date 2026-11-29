import { Bibs, Card, CorralBoard, Debate, EasyPart, Gauge, OneIn20, RangeRoad, RoadSpare, Track39, WhyMany } from "./Race";
import { CraneGraph } from "./Graph";
import { NoAsk, Tail, Teardown } from "./Micro";

export const SCENES: Record<string, React.FC> = {
  card: Card, corralBoard: CorralBoard, rangeRoad: RangeRoad, bibs: Bibs, track39: Track39, oneIn20: OneIn20, craneGraph: CraneGraph,
  whyMany: WhyMany, roadSpare: RoadSpare, gauge: Gauge, debate: Debate, teardown: Teardown, tail: Tail, noAsk: NoAsk, easyPart: EasyPart,
};
