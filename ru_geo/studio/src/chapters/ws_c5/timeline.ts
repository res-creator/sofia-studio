import type { Shot } from "../../lib/Edit";

// Ch.5 КАК ЖИВУТ ДРУГИЕ — film 360.17–408.86 s (card at 360.17; next card «6 НАШ РАСЧЁТ» at 408.86).
// Local frame = film frame − FILM_FROM; cuts on pauses (winter_sun/pauses.txt) / before word starts (words.json). SCENE_PLAN §5.
export const FILM_FROM = 10805; // round(360.17 * 30)
export const SHOTS: Shot[] = [
  { id: "5.01", from: 0, to: 33, name: "card" },            // 360.17–361.27 card «5 КАК ЖИВУТ ДРУГИЕ»
  { id: "5.02", from: 33, to: 273, name: "spainEarth" },    // 361.27–369.25 «В Испании солнце тоже опаздывает … ближе Лондон.»  SP2 CET strip over Spain
  { id: "5.03", from: 273, to: 496, name: "madrid" },       // 369.25–376.70 «В Мадриде … около половины девятого … Ла-Корунье около девяти.» SP10 cards
  { id: "5.04", from: 496, to: 814, name: "dinner" },       // 376.70–387.30 «Испанская Варя ужинает в десять вечера … длинный обед.»
  { id: "5.05", from: 814, to: 1054, name: "chinaEarth" },  // 387.30–395.30 «В Китае … одно время на всю страну, а в Кашгаре …» SP2 one strip
  { id: "5.06", from: 1054, to: 1239, name: "kashgar" },    // 395.30–401.45 «… встаёт в 10:12 по пекинским часам. Вот оно, наше название …» SP10 + title callback
  { id: "5.07", from: 1239, to: 1356, name: "ourMap" },     // 401.45–405.35 «А как у нас? Такой карты для России мы не нашли»
  { id: "5.08", from: 1356, to: 1461, name: "calc", out: "flash" }, // 405.35–408.86 «и посчитали сами.»
];
export const TOTAL = 1461; // round(408.86 * 30) − FILM_FROM
