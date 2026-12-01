import type { Shot } from "../../lib/Edit";

// Chapter 1 «РЕКОРД КАЗНЫ» — film 58.87–109.10 s (FILM_FROM 1766, TOTAL 1507). Local = round(film s × 30) − 1766.
// Cuts sit in voice pauses (no_heirs/pauses.txt) or 2–4 frames before a word start (no_heirs/words.json). NO 3D. SP4 bars / day ring / 0,1 % grid,
// SP5 three causes. Real 9 of 13 (2.5D 7, footage 3), 2D 3, card 1.
export const FILM_FROM = 1766;
export const SHOTS: Shot[] = [
  { id: "1.01", from: 0, to: 30, name: "card" },        // 58.87–59.87 card «1 РЕКОРД КАЗНЫ» (bg: Tokyo, blurred)
  { id: "1.02", from: 30, to: 85, name: "court" },      // 59.87–61.70 «В 13 финансовом году,» 2.5D Supreme Court of Japan (architecture)
  { id: "1.03", from: 85, to: 307, name: "bars" },      // 61.70–69.10 «когда это начали считать … 34 миллиардов иен, теперь почти вчетверо больше.» SP4 bars
  { id: "1.04", from: 307, to: 535, name: "day" },      // 69.10–76.70 «Если разложить по дням … 180 миллионов рублей в сутки, по тому же курсу.» Tokyo + 24-h ring
  { id: "1.05", from: 535, to: 709, name: "budget" },   // 76.70–82.50 «Для бюджета Японии это капля – около 0,1 % его расходов за год.» 1 000-cell grid
  { id: "1.06", from: 709, to: 759, name: "why" },      // 82.50–84.15 «Откуда столько?» 2.5D Kyoto street at night
  { id: "1.07", from: 759, to: 822, name: "long" },     // 84.15–86.25 «Японцы живут очень долго,» 2.5D elderly couple from behind · ЖИВУТ ДОЛГО
  { id: "1.08", from: 822, to: 873, name: "kids" },     // 86.25–87.95 «детей рождается мало,» empty swing at dusk · ДЕТЕЙ МАЛО
  { id: "1.09", from: 873, to: 942, name: "single" },   // 87.95–90.25 «всё больше людей не вступают в брак.» 2.5D a few lit windows · НЕ ВСТУПАЮТ В БРАК
  { id: "1.10", from: 942, to: 1060, name: "elders" },  // 90.25–94.20 «А бывает, что родные есть, но сами уже пожилые.» 2.5D two elderly people's hands
  { id: "1.11", from: 1060, to: 1139, name: "refuse" }, // 94.20–96.83 «Некоторые отказываются от наследства.» 2.5D boxes in a room, stamp ОТКАЗ
  { id: "1.12", from: 1139, to: 1261, name: "papers" }, // 96.83–100.90 «Разбирать дом и бумаги родственника им уже не по силам.» papers on the floor (from behind)
  { id: "1.13", from: 1261, to: 1507, name: "branches", out: "flash" }, // 100.90–109.10 «Но есть и причина … спрятана в семейном дереве.» 2.5D branches → tree lines
];
export const TOTAL = 1507;
