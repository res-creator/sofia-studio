import type { Shot } from "../../lib/Edit";

// Chapter 7 «ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ» — film 542.30–616.33 s (end of narration). 30 fps, local 0 = film frame FILM_FROM.
// SP14 «Весы поколений» (3D, light studio): 7.07 China > 4,5 → ≈ 1,5, 7.09 Russia 3,5 → ≈ 2,25; 7.08 pays off the cold-open frosted
// plate with the ONE number «1,5». Finale = exactly three beats (7.18 Чжао, 7.19 Сяо Линь, 7.20 Вэй) + the question / end card (7.21).
export const FILM_FROM = 16269;
export const SHOTS: Shot[] = [
  { id: "7.01", from: 0, to: 30, name: "card" },          // card «7 ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ»
  { id: "7.02", from: 30, to: 163, name: "role" },        // «Вернёмся к первой роли, только теперь вам на тридцать лет больше.»
  { id: "7.03", from: 163, to: 217, name: "hands" },      // «Кто поведёт к врачу вас?»
  { id: "7.04", from: 217, to: 291, name: "stroll" },     // «По прогнозу ООН мы посчитали,»
  { id: "7.05", from: 291, to: 399, name: "crowd" },      // «сколько людей от 15 до 64»
  { id: "7.06", from: 399, to: 522, name: "taichi" },     // «приходится на одного человека старше 65.»
  { id: "7.07", from: 522, to: 744, name: "china" },      // «В Китае сейчас больше 4,5. Через 30 лет … останется примерно полтора.» 3D
  { id: "7.08", from: 744, to: 822, name: "reveal" },     // «Вот оно, это число: полтора.»
  { id: "7.09", from: 822, to: 961, name: "russia" },     // «А в России из 3,5 станет примерно 2,25.» 3D
  { id: "7.10", from: 961, to: 1038, name: "measure" },   // «Это прогноз и грубая мера:»
  { id: "7.11", from: 1038, to: 1104, name: "notAll" },   // «не всем пожилым нужна помощь.»
  { id: "7.12", from: 1104, to: 1263, name: "loads" },    // «Но у этих полутора своя работа, свои дети и свои родители.»
  { id: "7.13", from: 1263, to: 1451, name: "honest" },   // «Так кто поведёт вас к врачу? Честный ответ: скорее всего, не тот, кого вы сейчас представили.»
  { id: "7.14", from: 1451, to: 1595, name: "notBad" },   // «Иногда внука нанимают не потому, что дети плохие. А потому, что они»
  { id: "7.15", from: 1595, to: 1620, name: "far" },      // «далеко,»
  { id: "7.16", from: 1620, to: 1650, name: "work" },     // «на работе,»
  { id: "7.17", from: 1650, to: 1691, name: "few" },      // «и их мало.»
  { id: "7.18", from: 1691, to: 1739, name: "zhao" },     // beat 1 «Бабушка Чжао дома.»
  { id: "7.19", from: 1739, to: 1847, name: "bus" },      // beat 2 «Сяо Линь уже в автобусе, у неё ещё два заказа.»
  { id: "7.20", from: 1847, to: 1919, name: "ticket" },   // beat 3 «А Вэй вечером купил билет домой.»
  { id: "7.21", from: 1919, to: 2221, name: "question" }, // «Если завтра нужно к врачу, кто пойдёт с вами? Одно слово в комментариях…» → end card
];
export const TOTAL = 2221;
export const at = (s: number, name: string) => Math.round(s * 30) - FILM_FROM - SHOTS.find((x) => x.name === name)!.from;
