import type { Shot } from "../../lib/Edit";

// Chapter 4 «РАБОЧИЙ ПОЛДЕНЬ» — film 305.85–398.00 s (FILM_FROM 9176, TOTAL 2764; card «5 САМЫЕ ТИХИЕ ЦИФРЫ» at 398.00). Builder B.
// Cuts sit in voice pauses (people_now/pauses.txt) or 2–4 frames before a word (words.json). Local frame = round(film s × 30) − 9176.
// Events inside scenes are written in FILM seconds via atOf(). NO 3D. See people_now/SCENE_PLAN.md §4 ch.4.
export const FILM_FROM = 9176;
export const SHOTS: Shot[] = [
  { id: "4.00", from: 0, to: 27, name: "card" },          // 305.85–306.78 card «4 РАБОЧИЙ ПОЛДЕНЬ» over the market from above (blurred)
  { id: "4.01", from: 27, to: 95, name: "works" },        // 306.78–309.02 «А остальная планета работает.» real montage: port cranes / market from above / office
  { id: "4.02", from: 95, to: 404, name: "zone" },        // 309.02–319.32 «По нашему расчёту … восемь человек из десяти … рабочие часы.» SP14 map work zone, 24-bar chart, 84 %, 8 из 10
  { id: "4.03", from: 404, to: 516, name: "lagos" },      // 319.32–323.05 «В Лагосе десять утра, офисы и рынки уже работают.» real Lagos aerial + ЛАГОС 10:00
  { id: "4.04", from: 516, to: 572, name: "moscow" },     // 323.05–324.95 «В Москве скоро обед.» real Moscow + МОСКВА 12:00
  { id: "4.05", from: 572, to: 682, name: "shanghai" },   // 324.95–328.60 «В Шанхае пять вечера, рабочий день подходит к концу.» real Shanghai sunset + 17:00
  { id: "4.06", from: 682, to: 811, name: "americas" },   // 328.60–332.90 «И только обе Америки ещё спят или просыпаются.» map: Americas in the night, clocks 04:00 / 06:00
  { id: "4.07", from: 811, to: 930, name: "farmer" },     // 332.90–336.85 «Но для большинства работа совсем не похожа на офис.» real farmer in a maize field (far)
  { id: "4.08", from: 930, to: 1012, name: "vendor" },    // 336.85–339.60 «По оценке Международной организации труда,» real street vendor (hands) + tag МОТ
  { id: "4.09", from: 1012, to: 1090, name: "build" },    // 339.60–342.20 «больше половины работающих людей мира заняты» real building site from above; «58 %»
  { id: "4.10", from: 1090, to: 1228, name: "nocontract" }, // 342.20–346.80 «неофициально: без договора, отпуска и больничного.» 3 chips struck on the words
  { id: "4.11", from: 1228, to: 1339, name: "field" },    // 346.80–350.50 «Особенно часто так работают в сельском хозяйстве.» real field (other trim)
  { id: "4.12", from: 1339, to: 1456, name: "class" },    // 350.50–354.40 «А сколько детей сейчас за партой, точно не скажет никто.» real classroom (wide)
  { id: "4.13", from: 1456, to: 1672, name: "pupils" },   // 354.40–361.60 «В школах мира, по данным ЮНЕСКО, в 2024 году учились 1,4 млрд…» 2D citation + 1,4 млрд
  { id: "4.14", from: 1672, to: 1742, name: "india" },    // 361.60–363.95 «В Индии сейчас половина третьего.» real Indian street + ИНДИЯ 14:30
  { id: "4.15", from: 1742, to: 1938, name: "lessons" },  // 363.95–370.45 «Если уроки там ещё идут, … около 900 миллионов,» real hand writing at a desk; «≈ 900 млн»
  { id: "4.16", from: 1938, to: 2035, name: "bell" },     // 370.45–373.70 «если уже закончились, чуть больше полумиллиарда.» real feet streaming out; «≈ 0,55 млрд»
  { id: "4.17", from: 2035, to: 2239, name: "usa" },      // 373.70–380.50 «Разница больше 300 млн, почти целые Соединённые Штаты, …» SP16 2 bars, gap → USA dots
  { id: "4.18", from: 2239, to: 2394, name: "outschool" }, // 380.50–385.65 «А 273 миллиона детей и подростков не ходят в школу вовсе.» real empty swing; «273 млн»
  { id: "4.19", from: 2394, to: 2518, name: "seven" },    // 385.65–389.80 «По данным ЮНЕСКО, их число растёт уже седьмой год подряд.» 7 rising bars
  { id: "4.20", from: 2518, to: 2620, name: "growth" },   // 389.80–393.20 «Одна из главных причин: быстрый рост населения,» real busy West African street
  { id: "4.21", from: 2620, to: 2764, name: "sahara", out: "flash" }, // 393.20–398.00 «особенно в Африке к югу от Сахары.» real green hills, village → П2 flash
];
export const TOTAL = 2764;
