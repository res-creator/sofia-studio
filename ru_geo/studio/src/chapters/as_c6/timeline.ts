import type { Shot } from "../../lib/Edit";

// Chapter 6 «РЕПЕТИТОР» — film 465.55–529.56 s (FILM_FROM 13966, TOTAL 1921). Local = round(film s × 30) − 13966.
// Cuts in voice pauses (ai_stipend/pauses.txt) or 2–4 frames before a word (words.json). NO 3D.
export const FILM_FROM = 13966;
export const SHOTS: Shot[] = [
  { id: "6.01", from: 0, to: 31, name: "card" },          // 465.55–466.58 card «6 РЕПЕТИТОР» over a blurred tutor chat
  { id: "6.02", from: 31, to: 77, name: "library" },      // 466.58–468.10 «Но бывает и по-другому.» student at a laptop, sunny room, far
  { id: "6.03", from: 77, to: 268, name: "harvard" },     // 468.10–474.47 «В Гарварде первокурсникам на физике дали репетитора-нейросеть …» chalkboard + citation card
  { id: "6.04", from: 268, to: 347, name: "steps" },      // 474.47–477.10 «Он вёл по шагам и не выдавал ответ.» our chat: step 1 → 2 → 3, no answer
  { id: "6.05", from: 347, to: 632, name: "x23" },        // 477.10–486.60 «… усвоили больше чем вдвое против живого занятия … И быстрее.» 2D bars × 2,3 vs active class
  { id: "6.06", from: 632, to: 773, name: "caveat" },     // 486.60–491.30 «Правда, это гарвардские студенты, и проверяли всего два занятия.» lecture seats (other trim) + caveat card
  { id: "6.07", from: 773, to: 979, name: "nigeria" },    // 491.30–498.17 «В Нигерии школьникам дали нейросеть на шесть недель … вместе с учителем.» two people at a laptop (hands)
  { id: "6.08", from: 979, to: 1208, name: "calendar" },  // 498.17–505.80 «По оценке самого Всемирного банка … как за полтора-два года обычной учёбы,» 2D weeks → years
  { id: "6.09", from: 1208, to: 1334, name: "sum" },      // 505.80–510.00 «если сложить английский, работу с нейросетью и цифровые навыки.» laptop from above + 3 chips
  { id: "6.10", from: 1334, to: 1424, name: "report" },   // 510.00–513.00 «Но это пока рабочий доклад, без рецензии.» crumpled paper + card + stamp
  { id: "6.11", from: 1424, to: 1625, name: "rules" },    // 513.00–519.70 «Разница в одном … её заранее настроили учителя и задали правила.» our chat + teacher's rules card
  { id: "6.12", from: 1625, to: 1782, name: "calc" },     // 519.70–524.93 «Нейросеть похожа на калькулятор: если вы знаете математику, она вас ускоряет.» hand writing in a notebook
  { id: "6.13", from: 1782, to: 1921, name: "blank", out: "flash" }, // 524.93–529.57 «Если нет, она решает за вас.» calculator keys macro → flash
];
export const TOTAL = 1921;
