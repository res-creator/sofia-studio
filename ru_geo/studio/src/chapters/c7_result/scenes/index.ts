import { Card, Doctor, OneMonth, OneRunner, OneYear, Question } from "./Scales";
import { Almost, EndCard, Family, GoshaLost, MainNumber, Patience, Queue, SixDials, Triptych, YouWon } from "./Ending";

export const SCENES: Record<string, React.FC> = {
  card: Card, question: Question, oneRunner: OneRunner, oneMonth: OneMonth, oneYear: OneYear, doctor: Doctor, almost: Almost,
  triptych: Triptych, sixDials: SixDials, patience: Patience, queue: Queue, goshaLost: GoshaLost, youWon: YouWon,
  mainNumber: MainNumber, family: Family, endCard: EndCard,
};
