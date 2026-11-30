import type { Shot } from "../../lib/Edit";

// Chapter 3 «НАШ РАСЧЁТ» — film 231.28–305.62 s (frames 6938–9169). Local frame = film frame − FILM_FROM. Cuts in real voice pauses
// (breath_tax/pauses.txt) or 2–4 frames before a word start (words.json). Number ↔ footage alternate (danger zone, SCENE_PLAN §4 ch.3).
export const FILM_FROM = 6938;
export const SHOTS: Shot[] = [
  { id: "3.01", from: 0, to: 34, name: "card" },            // 231.28–232.40 card «3 НАШ РАСЧЁТ» over a blurred power plant
  { id: "3.02", from: 34, to: 98, name: "price" },          // 232.40–234.55 «Цену тонны придумывать не нужно.»         real power plant over a lake
  { id: "3.03", from: 98, to: 199, name: "plants" },        // 234.55–237.90 «В Европе заводы и электростанции уже покупают» real cooling towers
  { id: "3.04", from: 199, to: 306, name: "permits" },      // 237.90–241.45 «…на бирже разрешения на каждую тонну CO2.»   real smoking stacks + permit plate
  { id: "3.05", from: 306, to: 505, name: "cube" },         // 241.45–248.10 «В конце ноября 2026 года тонна стоила около 85 евро.» ★ SP9 tonne cube + price tag
  { id: "3.06", from: 505, to: 694, name: "average" },      // 248.10–254.40 «Средний человек, считая детей, выдыхает за год около 275 кг.» real family walk
  { id: "3.07", from: 694, to: 888, name: "convert" },      // 254.40–260.85 «По европейской цене и курсу ЦБ … около 2 100 рублей.» real coins: 23 € → 2 100 ₽
  { id: "3.08", from: 888, to: 1111, name: "twoInvoices" }, // 260.85–268.30 «У Миши своя квитанция: около 3 600. У соседа-бухгалтера около 2 300.» ★ desk
  { id: "3.09", from: 1111, to: 1216, name: "pedalsMore" }, // 268.30–271.80 «Миша весь день крутит педали, а платит больше.» real cyclist legs
  { id: "3.10", from: 1216, to: 1324, name: "coinClock" },  // 271.80–275.40 «В среднем рубль набегает примерно за 4 часа.» SP10 clock fills a coin
  { id: "3.11", from: 1324, to: 1441, name: "kopecks" },    // 275.40–279.30 «Пока идёт это видео, вы надышали примерно на 4 копейки.» real phone at night
  { id: "3.12", from: 1441, to: 1556, name: "russia" },     // 279.30–283.15 «А вся Россия выдыхает около 40 млн т в год.» real Moscow skyline
  { id: "3.13", from: 1556, to: 1696, name: "share" },      // 283.15–287.80 «Это чуть больше 2 % от её выбросов от топлива и цемента.» share strip
  { id: "3.14", from: 1696, to: 1888, name: "canCount" },   // 287.80–294.20 «Выходит, налог посчитать можно. Осталось понять, за что…» real hand writing
  { id: "3.15", from: 1888, to: 2034, name: "caveat" },     // 294.20–299.05 «И тут есть главная оговорка … авторы и климатологи.» real scientists
  { id: "3.16", from: 2034, to: 2140, name: "earthNot" },   // 299.05–302.60 «Углекислый газ из нашего выдоха планету не греет.» ★ Earth + flat thermometer
  { id: "3.17", from: 2140, to: 2231, name: "why", out: "flash" }, // 302.60–305.62 «Почему?» real leaves against the sun → flash into ch.4
];
export const TOTAL = 2231;
