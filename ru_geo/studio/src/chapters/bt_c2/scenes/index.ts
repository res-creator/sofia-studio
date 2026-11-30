import { Burst, Misha, Sleep, Stack, Uphill } from "./Three";
import { Athletes, Card, Cells, FromOil, Liner, Marathon, Night, Office, Pedal, Rubles, Sofa, Stadium, Subscribe, Waiting, Why } from "./Real";
import { Balance, LungsOut } from "./Graphic";
export const SCENES: Record<string, React.FC> = {
  card: Card, misha: Misha, office: Office, stack: Stack, why: Why, cells: Cells, lungs: LungsOut, pedal: Pedal, uphill: Uphill, waiting: Waiting,
  burst: Burst, subscribe: Subscribe, sleep: Sleep, night: Night, balance: Balance, marathon: Marathon, stadium: Stadium, liner: Liner, fromOil: FromOil,
  athletes: Athletes, sofa: Sofa, rubles: Rubles,
};
