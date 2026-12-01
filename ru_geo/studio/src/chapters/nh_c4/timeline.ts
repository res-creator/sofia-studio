import type { Shot } from "../../lib/Edit";

// Chapter 4 «ДОРОГА В КАЗНУ» — film 242.51–340.57 s (FILM_FROM 7275, TOTAL 2942). Local = round(film s × 30) − 7275.
// Cuts in voice pauses (pauses.txt) or 2–4 frames before word starts (words.json). NO 3D. SP8 the estate path (4 visits, one continuous state:
// stations light on their words, months tick, the green «был рядом» branch, the traveller reaches КАЗНА), SP9 empty houses, ¥200 000 → ≈ 100 000 ₽.
export const FILM_FROM = 7275;
export const SHOTS: Shot[] = [
  { id: "4.01", from: 0, to: 30, name: "card" },          // 242.51–243.51 card «4 ДОРОГА В КАЗНУ» (bg: the estate path)
  { id: "4.02", from: 30, to: 236, name: "path1" },       // 243.51–250.38 «Допустим, наследников у вас нет. Сначала кто-то должен обратиться в суд …» station СУД
  { id: "4.03", from: 236, to: 371, name: "akiya" },      // 250.38–254.85 «Пока этого не случилось, имущество может годами лежать без движения.» 2.5D akiya (Tabuse)
  { id: "4.04", from: 371, to: 488, name: "cases" },      // 254.85–258.75 «Таких дел в японских судах уже больше 7 тысяч в год.» papers + 7 640
  { id: "4.05", from: 488, to: 801, name: "path2" },      // 258.75–269.20 «Суд назначает управляющего … объявление … Ждут не меньше полугода.» stations, notice, 6 мес
  { id: "4.06", from: 801, to: 954, name: "bills" },      // 269.20–274.30 «Потом управляющий платит ваши долги, налоги и расходы на похороны.» 2.5D bills + calculator
  { id: "4.07", from: 954, to: 1078, name: "warm" },      // 274.30–278.43 «И здесь в японском законе есть тёплое исключение.» 2.5D tea by a window
  { id: "4.08", from: 1078, to: 1185, name: "carer" },    // 278.43–282.00 «Представьте соседку, которая годами за вами ухаживала.» 2.5D a young hand holds old hands
  { id: "4.09", from: 1185, to: 1358, name: "near" },     // 282.00–287.78 «По закону она вам никто. Но она может прийти в суд и сказать, я была рядом.» 2.5D hands
  { id: "4.10", from: 1358, to: 1566, name: "path3" },    // 287.78–294.70 «И суд может отдать ей часть … двоюродный брат, который был рядом.» the green branch
  { id: "4.11", from: 1566, to: 1737, name: "months" },   // 294.70–300.40 «Только заявление нужно подать в течение трёх месяцев. И суд сам об этом не напомнит.» planner + 3 месяца
  { id: "4.12", from: 1737, to: 1926, name: "path4" },    // 300.40–306.70 «Всё, что осталось, уходит в казну. С деньгами это просто, с домом сложнее.» КАЗНА; ДЕНЬГИ flies in, ДОМ stays
  { id: "4.13", from: 1926, to: 2052, name: "village" },  // 306.70–310.90 «По обследованию жилья 23-го года в Японии» 2.5D a Japanese village in spring
  { id: "4.14", from: 2052, to: 2208, name: "houses" },   // 310.90–316.10 «пустует каждое 7-ое жильё и почти 4 миллиона домов просто стоят без дела.» SP9 7 houses, 13,8 %, ≈ 3,9 млн
  { id: "4.15", from: 2208, to: 2328, name: "akiya2" },   // 316.10–320.10 «Бывает, что такой дом не нужен и живым наследникам.» 2.5D akiya in bamboo (Yanai)
  { id: "4.16", from: 2328, to: 2489, name: "land" },     // 320.10–325.45 «С 23-го года японцы могут отдать унаследованную землю государству.» 2.5D an empty plot
  { id: "4.17", from: 2489, to: 2588, name: "demolish" }, // 325.45–328.75 «Но дом сначала нужно снести за свой счёт.» an excavator tears down a building
  { id: "4.18", from: 2588, to: 2728, name: "pay" },      // 328.75–333.42 «А потом ещё и доплатить государству за то, что оно эту землю возьмёт.» 2.5D abandoned house (Mikasa)
  { id: "4.19", from: 2728, to: 2942, name: "tag", out: "flash" }, // 333.42–340.57 «Обычно 200 тысяч иен. По тому же курсу около 100 тысяч рублей.» ¥ → ₽ tag over a night street
];
export const TOTAL = 2942;
