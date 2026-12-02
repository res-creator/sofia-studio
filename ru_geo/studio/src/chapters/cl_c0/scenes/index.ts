import { Basket, Queue, Spain, Sweden, Bars2, Why, Russia } from "./Real";
import { Till, PhoneNoCash, Stopped, EnvelopeKr, Calc, Title } from "./Graphic";
export const SCENES: Record<string, React.FC> = {
  basket: Basket, till: Till, queue: Queue, phone: PhoneNoCash, spain: Spain, stopped: Stopped, sweden: Sweden, bars: Bars2, envelope: EnvelopeKr,
  why: Why, russia: Russia, calc: Calc, title: Title,
};
