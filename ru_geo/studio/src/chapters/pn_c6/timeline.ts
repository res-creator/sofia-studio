import type { Shot } from "../../lib/Edit";

// Chapter 6 «ДЕСЯТЬ НАД ВСЕМИ» — film 433.76–489.47 s (FILM_FROM 13013, TOTAL 1671; card «7 ВЫ В ЭТОМ КАДРЕ» at 489.47). Builder B.
// Orbit footage = REAL NASA ISS video (public domain): «Earth in 4K» Expedition 65 / 67-68 editions; no insignia, no astronaut faces.
// The Chinese station is a 2D icon only. NO 3D. Local frame = round(film s × 30) − 13013.
export const FILM_FROM = 13013;
export const SHOTS: Shot[] = [
  { id: "6.00", from: 0, to: 30, name: "card" },          // 433.76–434.76 card «6 ДЕСЯТЬ НАД ВСЕМИ» over Earth from the ISS (blurred)
  { id: "6.01", from: 30, to: 137, name: "iss" },         // 434.76–438.35 «Выше всех в нашем стоп-кадре всего 10 человек.» real ISS over Earth (NASA); «10»
  { id: "6.02", from: 137, to: 436, name: "ten" },        // 438.35–448.30 «Семеро на МКС, трое на … Тяньгун. На каждого … 130 тысяч человек в самолётах.» SP18 orbit dots / sky field
  { id: "6.03", from: 436, to: 550, name: "armrest" },    // 448.30–452.10 «И только у этих десяти никто не спорит за подлокотник.» real cabin rows (photo)
  { id: "6.04", from: 550, to: 718, name: "russians" },   // 452.10–457.70 «Трое из них россияне: Пётр Дубров, Анна Кикина и Сергей Тетерятников.» real ISS arrays (NASA); name tags, «3 из 10»
  { id: "6.05", from: 718, to: 801, name: "commander" },  // 457.70–460.45 «И командует станцией сейчас Дубров.» real ISS (other trim)
  { id: "6.06", from: 801, to: 1030, name: "tiangong" },  // 460.45–468.10 «А на китайской станции космонавт Чжу Янчжу … целый год, впервые для Китая.» 2D station icon + 365-day ring
  { id: "6.07", from: 1030, to: 1139, name: "orbit" },    // 468.10–471.75 «Станция облетает Землю примерно за полтора часа.» real Earth from orbit; «≈ 1,5 ч»
  { id: "6.08", from: 1139, to: 1267, name: "sunrise" },  // 471.75–476.00 «За сутки экипаж видит около 16 рассветов и закатов,» real sunrise from orbit; 16 ticks
  { id: "6.09", from: 1267, to: 1395, name: "terminator" }, // 476.00–480.25 «и они видят своими глазами всю линию, которая делит наш стоп-кадр —» real night lights → dawn line
  { id: "6.10", from: 1395, to: 1671, name: "line", out: "flash" }, // 480.25–489.47 «день … и ночь, где спит почти миллиард, почти весь в обеих Америках.» MATCH-CUT to our map line → П2
];
export const TOTAL = 1671;
