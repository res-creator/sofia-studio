import { Card, Role, Hands, Stroll, Crowd, Taichi, Measure, NotAll, Loads, Honest, NotBad, Far, Work, Few, Zhao, Bus, Ticket, Question } from "./Scenes";
import { China, Reveal, Russia } from "./Gen";

export const SCENES: Record<string, React.FC> = {
  card: Card, role: Role, hands: Hands, stroll: Stroll, crowd: Crowd, taichi: Taichi, china: China, reveal: Reveal, russia: Russia, measure: Measure,
  notAll: NotAll, loads: Loads, honest: Honest, notBad: NotBad, far: Far, work: Work, few: Few, zhao: Zhao, bus: Bus, ticket: Ticket, question: Question,
};
