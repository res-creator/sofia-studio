import type { Shot } from "../../lib/Edit";

// Chapter 5 «САМЫЕ ТИХИЕ ЦИФРЫ» — film 398.00–433.76 s (FILM_FROM 11940, TOTAL 1073; card «6 ДЕСЯТЬ НАД ВСЕМИ» at 433.76). Builder B.
// Cuts in voice pauses (people_now/pauses.txt). Local frame = round(film s × 30) − 11940. Medical: no patients, no faces, no procedures.
export const FILM_FROM = 11940;
export const SHOTS: Shot[] = [
  { id: "5.00", from: 0, to: 30, name: "card" },       // 398.00–399.00 card «5 САМЫЕ ТИХИЕ ЦИФРЫ» over the dark corridor (blurred)
  { id: "5.01", from: 30, to: 165, name: "corridor" }, // 399.00–403.50 «Есть люди, которые сейчас ни в дороге, ни на работе.» real empty corridor, slow push
  { id: "5.02", from: 165, to: 348, name: "drip" },    // 403.50–409.60 «По нашей грубой оценке, от 18 до 20 миллионов человек лежат в больнице.» real IV drips (no people); «≈ 18–20 млн»
  { id: "5.03", from: 348, to: 508, name: "calc" },    // 409.60–414.95 «Мы взяли число коек в мире и заполняемость, как в развитых странах.» real night window; calc tags
  { id: "5.04", from: 508, to: 774, name: "beds" },    // 414.95–423.80 «И койки … неровно. В Японии больше 12 на тысячу жителей, а в Чаде и Нигере меньше одной.» SP17 bars
  { id: "5.05", from: 774, to: 1073, name: "split", out: "flash" }, // 423.80–433.76 «В Чикаго три часа ночи … А в Дели половина третьего дня и дневной обход.» split night/day → П2
];
export const TOTAL = 1073;
