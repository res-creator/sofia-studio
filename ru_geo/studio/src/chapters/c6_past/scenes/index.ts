import { Card, Delft, Drawing, Letter, Portrait } from "./History";
import { LensMap, Microscope } from "./Objects";
import { Homunculus, Matryoshka, NotSeen } from "./Homunculus";
import { Meeting, Tale } from "./Meeting";
import { Answer, BatonDrop, Board400, BoardJump, LookBack, Relay, RelayFar } from "./Relay";

export const SCENES: Record<string, React.FC> = {
  card: Card, delft: Delft, portrait: Portrait, drawing: Drawing, letter: Letter, microscope: Microscope, lensMap: LensMap,
  homunculus: Homunculus, matryoshka: Matryoshka, notSeen: NotSeen, meeting: Meeting, tale: Tale, lookBack: LookBack,
  relay: Relay, relayFar: RelayFar, board400: Board400, boardJump: BoardJump, batonDrop: BatonDrop, answer: Answer,
};
