import type { Shot } from "../../lib/Edit";

// Chapter 4 «ЦЕНА ЗАБОТЫ» of «Что если бы к врачу вас водил наёмный «внук»?» — film 288.17–366.30 s (card at 288.16).
// 30 fps, local frame 0 = film frame FILM_FROM. Cuts on voice pauses (hired_grandchild/pauses.txt) and faster-whisper word starts.
// ONE strong comparison: the 3D balance on the desk (4.05/4.06/4.08/4.10 = one continuous scene, 4 camera set-ups, each ≤ 8 s).
export const FILM_FROM = 8645;
export const SHOTS: Shot[] = [
  { id: "4.01", from: 0, to: 31, name: "card" },          // 288.17–289.20 card «4 ЦЕНА ЗАБОТЫ» over the desk
  { id: "4.02", from: 31, to: 193, name: "receipt" },     // 289.20–294.60 «В агентстве, где работает Ли Суюй, два часа стоят 188 юаней.»
  { id: "4.03", from: 193, to: 355, name: "cash" },       // 294.60–300.00 «По курсу ноября 26 года это примерно 2300 рублей.»
  { id: "4.04", from: 355, to: 531, name: "calc" },       // 300.00–305.87 «Много это или мало? Мы посчитали сами, по данным за 25 год.»
  { id: "4.05", from: 531, to: 646, name: "balA" },       // 305.87–309.70 «День работы в крупной городской организации» 3D
  { id: "4.06", from: 646, to: 783, name: "balB" },       // 309.70–314.27 «…около 520 юаней, в частной фирме около 280.» 3D
  { id: "4.07", from: 783, to: 859, name: "office" },     // 314.27–316.80 «Короткий визит с внучкой дешевле.»
  { id: "4.08", from: 859, to: 981, name: "bal2" },       // 316.80–320.87 «Если он затянется на полдня, разница почти исчезнет.» 3D
  { id: "4.09", from: 981, to: 1084, name: "rail" },      // 320.87–324.30 «А Вэю за 1000 км нужен не один день,»
  { id: "4.10", from: 1084, to: 1155, name: "tickets" },  // 324.30–326.67 «а ещё и билеты туда и обратно.» 3D
  { id: "4.11", from: 1155, to: 1222, name: "street" },   // 326.67–328.90 «А сколько получает сама внучка?»
  { id: "4.12", from: 1222, to: 1435, name: "earnings" }, // 328.90–336.00 «Разброс огромный, пишет «Ицай»: от пары тысяч … до 10 000.»
  { id: "4.13", from: 1435, to: 1575, name: "hustle" },   // 336.00–340.67 «Если работать много, выходит не меньше средней зарплаты в частной фирме.»
  { id: "4.14", from: 1575, to: 1693, name: "crowd" },    // 340.67–344.60 «Одна исследовательская компания оценила, что за 25 год»
  { id: "4.15", from: 1693, to: 1792, name: "feet" },     // 344.60–347.90 «таких услуг было больше 7 миллионов.»
  { id: "4.16", from: 1792, to: 1967, name: "dots" },     // 347.90–353.73 «По грубой оценке, это примерно один визит из 1500. Пока редкость.»
  { id: "4.17", from: 1967, to: 2129, name: "door" },     // 353.73–359.13 «Но где спрос и деньги, там … притворяется.»
  { id: "4.18", from: 2129, to: 2344, name: "unPlate", out: "flash" }, // 359.13–366.30 «А число из прогноза ООН касается и России. До него ещё две главы.»
];
export const TOTAL = 2344;
/** Local frame inside shot `name` for film time `s` (whisper word start). */
export const at = (s: number, name: string) => Math.round(s * 30) - FILM_FROM - SHOTS.find((x) => x.name === name)!.from;
