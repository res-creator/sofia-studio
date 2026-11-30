import { Wait, Shanghai, Keys, Court, Lab, Contract, Exam, Bp, Envelope, Phone, Privacy, SeoulTowers, SeoulNeon } from "./Real";
import { Card, Glyphs, Chat, Terminal, Verdict, Doc, Page12, Page7a, Page7b, Cards } from "./Graphic";

export const SCENES: Record<string, React.FC> = {
  card: Card, glyphs: Glyphs, wait: Wait, chat: Chat, shanghai: Shanghai, keys: Keys, terminal: Terminal, court: Court, lab: Lab, verdict: Verdict,
  doc: Doc, contract: Contract, exam: Exam, page12: Page12, page7a: Page7a, bp: Bp, page7b: Page7b, envelope: Envelope, phone: Phone, cards: Cards,
  privacy: Privacy, seoulTowers: SeoulTowers, seoulNeon: SeoulNeon,
};
