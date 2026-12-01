import type { Shot } from "../../lib/Edit";

// Chapter 3 «СКОЛЬКО ЭТО В РУБЛЯХ» — film 191.69–279.41 s (FILM_FROM 5751, TOTAL 2631). Local = round(film s × 30) − 5751.
// Cuts in voice pauses (pauses.txt) or 2–4 frames before word starts (words.json). NO 3D. SCENE_PLAN §4.3. Numbers: calc/calc_out.txt.
export const FILM_FROM = 5751;
export const SHOTS: Shot[] = [
  { id: "3.01", from: 0, to: 30, name: "card" },          // 191.69–192.69 card (bg: the coin on a table, blurred)
  { id: "3.02", from: 30, to: 207, name: "calc" },        // 192.69–198.59 «Цены на токены открыты. Мы всё посчитали по прайсам на 30 ноября этого года.» calculator + tag
  { id: "3.03", from: 207, to: 392, name: "split" },      // 198.59–204.76 «Скидки за повторно прочитанный текст не считаем, поэтому реальный счёт обычно меньше.» ¾ / ¼ meter
  { id: "3.04", from: 392, to: 632, name: "night" },      // 204.76–212.76 «На одной из самых дешёвых китайских моделей … примерно в 2000 рублей, если … ночью по льготному тарифу.»
  { id: "3.05", from: 632, to: 682, name: "day" },        // 212.76–214.43 «Днём вдвое дороже. А» city by day × 2
  { id: "3.06", from: 682, to: 930, name: "flagship" },   // 214.43–222.69 «на флагманской модели одной американской компании больше 130 тысяч … Разница в 60 раз.» SP8 tags
  { id: "3.07", from: 930, to: 1001, name: "bus" },       // 222.69–225.06 «Как одна и та же дорога на автобусе» city bus (real)
  { id: "3.08", from: 1001, to: 1055, name: "heli" },     // 225.06–226.86 «или на вертолёте.» helicopter far (real)
  { id: "3.09", from: 1055, to: 1165, name: "hefei" },    // 226.86–230.52 «Студентам в Хэфэе, например, дают китайские модели.» city at dusk + tag
  { id: "3.10", from: 1165, to: 1310, name: "chongqing" },// 230.52–235.36 «А разработчик из Чунцина по фамилии Се показал журналистам свой счёт.» Chongqing night
  { id: "3.11", from: 1310, to: 1562, name: "receipt" },  // 235.36–243.76 «14 миллионов токенов обошлись ему меньше, чем в 50 рублей. Почти весь текст шёл со скидкой …» our receipt
  { id: "3.12", from: 1562, to: 1735, name: "coin" },     // 243.76–249.53 «Недельная норма стоила бы около 300, но это счёт одного человека.» coin on a table + ≈ 300 ₽
  { id: "3.13", from: 1735, to: 1998, name: "stipend" },  // 249.53–258.29 «А теперь ваша стипендия. Минимальная академическая с 1 сентября … 2296 рублей в месяц.» winter walk + gold tag
  { id: "3.14", from: 1998, to: 2280, name: "fill" },     // 258.29–267.69 «На дешёвой китайской модели по ночному тарифу это примерно одна шанхайская неделя. … Днём … полнедели.» SP9
  { id: "3.15", from: 2280, to: 2395, name: "sliver" },   // 267.69–271.53 «А на американском флагмане меньше, чем на 2 %.» calculator (2nd trim) + a sliver of the meter
  { id: "3.16", from: 2395, to: 2480, name: "rich" },     // 271.53–274.36 «Выходит, студенты в Шанхае богачи.» Shanghai river (2nd trim) + hexes rain
  { id: "3.17", from: 2480, to: 2631, name: "what", out: "flash" }, // 274.36–279.41 «Вопрос, что они делают с этим богатством.» feet on a plaza + «?» → flash
];
export const TOTAL = 2631;
