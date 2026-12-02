import { Sleeper, Servers, Country, Silent, Airport } from "./Real";
import { Bed, Day24, Wallet, Question, Title } from "./Graphic";
export const SCENES: Record<string, React.FC> = {
  sleeper: Sleeper, bed: Bed, servers: Servers, country: Country, day24: Day24, silent: Silent, wallet: Wallet, airport: Airport, question: Question, title: Title,
};
