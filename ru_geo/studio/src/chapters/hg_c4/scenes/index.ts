import { Cash, Calc, Office, Rail, Street, Earnings, Hustle, Crowd, Feet, Door } from "./Real";
import { Card, Receipt, Dots, UnPlate } from "./Graphic";
import { BalA, BalB, Bal2, Tickets } from "./Bal";

export const SCENES: Record<string, React.FC> = {
  card: Card, receipt: Receipt, cash: Cash, calc: Calc, balA: BalA, balB: BalB, office: Office, bal2: Bal2, rail: Rail, tickets: Tickets,
  street: Street, earnings: Earnings, hustle: Hustle, crowd: Crowd, feet: Feet, dots: Dots, door: Door, unPlate: UnPlate,
};
