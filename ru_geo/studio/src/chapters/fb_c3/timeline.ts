import type { Shot } from "../../lib/Edit";

// Chapter 3 «ЧЕГО ИССЛЕДОВАНИЕ НЕ ГОВОРИТ» — film 245.72–318.62 s (FILM_FROM 7372, TOTAL 2187). Local = round(film s × 30) − 7372.
// Cuts in voice pauses (pauses.txt) or 2–4 frames before word starts (words.json). NO 3D (one DepthPhoto 2.5D shot).
export const FILM_FROM = 7372;
export const SHOTS: Shot[] = [
  { id: "3.01", from: 0, to: 31, name: "card" },            // 245.72–246.75 card over blurred rain on glass
  { id: "3.02", from: 31, to: 121, name: "notOwn" },        // 246.75–249.75 «В этом опыте никто не судил о своей дружбе,» hands writing
  { id: "3.03", from: 121, to: 299, name: "study" },        // 249.75–255.70 «но есть другой опыт … 2016 года.» hand at a bookshelf + citation card
  { id: "3.04", from: 299, to: 611, name: "arrows" },       // 255.70–266.10 «Студенты почти всегда, в 94 … взаимной оказалась примерно половина» SP3: 100 arrows, 94 % / ≈ 53 %
  { id: "3.05", from: 611, to: 680, name: "outside" },      // 266.10–268.40 «Чужую дружбу видно со стороны.» 2.5D: a group on a beach, seen from afar
  { id: "3.06", from: 680, to: 833, name: "inside" },       // 268.40–273.50 «Свою видно только изнутри … что всё нормально.» rain on glass + «ВЫ» node
  { id: "3.07", from: 833, to: 1028, name: "notCompared" }, // 273.50–280.00 «Напрямую, правда, никто не сравнивал … про себя или про других.» street, low
  { id: "3.08", from: 1028, to: 1381, name: "triangles" },  // 280.00–291.77 «Второе … сколько у двоих общих друзей … тем дружба хрупче.» SP8
  { id: "3.09", from: 1381, to: 1465, name: "remember" },   // 291.77–294.57 «Запомните это, пригодится.» a pencil draws a box
  { id: "3.10", from: 1465, to: 1769, name: "odds" },       // 294.57–304.70 «Третье … кто именно уйдёт. Это вероятности в сети, а не гадание …» network + struck fortune card
  { id: "3.11", from: 1769, to: 1886, name: "campus" },     // 304.70–308.60 «И да, это одна сеть американских первокурсников.» generic campus lawn (not captioned as any university)
  { id: "3.12", from: 1886, to: 2026, name: "adults" },     // 308.60–313.27 «У взрослых с работой и детьми дружбы, скорее всего, меняются медленнее,» adults walking in a park
  { id: "3.13", from: 2026, to: 2187, name: "unknown", out: "flash" }, // 313.27–318.62 «и повторится ли этот результат у них, пока неизвестно.» stroller, low → flash
];
export const TOTAL = 2187;
