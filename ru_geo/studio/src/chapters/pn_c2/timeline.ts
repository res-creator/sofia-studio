import type { Shot } from "../../lib/Edit";

// Chapter 2 «ГОРОД В НЕБЕ» — film 156.20–222.42 s (FILM_FROM 4686, TOTAL 1987). Local = round(film s × 30) − 4686.
// Cuts in voice pauses (people_now/pauses.txt). NO 3D. SP8 plane field ≈ 1,3 млн (2.04), SP9 Москва → Сочи (2.06), SP10 160 в секунду (2.09).
export const FILM_FROM = 4686;
export const SHOTS: Shot[] = [
  { id: "2.00", from: 0, to: 30, name: "card" },           // 156.20–157.20 card «2 ГОРОД В НЕБЕ» over blurred sky («Теперь» starts at 18)
  { id: "2.01", from: 30, to: 62, name: "contrail" },      // 157.20–158.27 «…небо.» real: a jet's contrail across a blue sky (tiny, no livery)
  { id: "2.02", from: 62, to: 303, name: "iata" },         // 158.27–166.30 «Международная ассоциация воздушного транспорта, ИАТА, считает …» real: gate silhouettes; source card; 799 млрд
  { id: "2.03", from: 303, to: 450, name: "formula" },     // 166.30–171.20 «Делим на часы и на скорость самолёта, около восьмисот километров в час.» real: wing over clouds; formula chips
  { id: "2.04", from: 450, to: 795, name: "planes" },      // 171.20–182.70 «Скорость мы взяли сами … Примерно один из шести тысяч жителей Земли.» SP8
  { id: "2.05", from: 795, to: 945, name: "queue" },       // 182.70–187.70 «Представьте, что все они встали в очередь на посадку, по метру на человека.» real: gate silhouettes
  { id: "2.06", from: 945, to: 1060, name: "sochi" },      // 187.70–191.53 «Очередь протянулась бы от Красной площади почти до Сочи.» SP9
  { id: "2.07", from: 1060, to: 1177, name: "estonia" },   // 191.53–195.43 «И эта летающая Эстония всё время меняет жителей.» real: airport walkway
  { id: "2.08", from: 1177, to: 1327, name: "forecast" },  // 195.43–200.43 «В двадцать шестом году ИАТА ждёт пять миллиардов сто миллионов перевозок.» real: gate; 5,1 млрд
  { id: "2.09", from: 1327, to: 1518, name: "flow" },      // 200.43–206.80 «Каждую секунду в самолёт садятся примерно сто шестьдесят человек, а другие сто шестьдесят выходят.» SP10
  { id: "2.10", from: 1518, to: 1737, name: "landing" },   // 206.80–214.10 «Как раз сейчас в Лондоне и Париже … садятся многие ночные рейсы из Америки.» real: a jet on approach; 2 clocks
  { id: "2.11", from: 1737, to: 1987, name: "wake", out: "flash" }, // 214.10–222.43 «Кто-то проснулся прямо в кресле … не самая большая толпа.» real: cabin window → П2 flash
];
export const TOTAL = 1987;
