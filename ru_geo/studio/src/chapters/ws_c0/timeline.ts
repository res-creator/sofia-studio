import type { Shot } from "../../lib/Edit";

// Cold open of «Что если бы солнце зимой вставало в 10 утра?» — film 0.00–61.64 s (card «1 ЧАС, КОТОРОГО НЕТ» at 61.64).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (winter_sun/pauses.txt, silencedetect −38 dB/0.18 s) or just
// before word starts (winter_sun/words.json, faster-whisper small). See winter_sun/SCENE_PLAN.md §ХОЛОДНЫЙ СТАРТ.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 95, name: "frostSun" },        // 0.00–3.17  «Солнце встаёт на втором уроке.»                frost + sun, «2-Й УРОК»
  { id: "0.02", from: 95, to: 204, name: "earthSpb" },      // 3.17–6.80  «Это не шутка, это Петербург, 21 декабря.»      3D Earth, terminator, dive to SPb
  { id: "0.03", from: 204, to: 297, name: "varyaWalk" },    // 6.80–9.90  «Восемь пятнадцать, вы семиклассница Варя.»       diorama, 8:15, tag ВАРЯ
  { id: "0.04", from: 297, to: 420, name: "reflector" },    // 9.90–14.0  «На рюкзаке светоотражатель, его мама пришила…»   car from behind, reflector flares
  { id: "0.05", from: 420, to: 501, name: "lampsReal" },    // 14.0–16.7  «По дороге в школу Варя считает фонари.»          2 real streets, counter 1…6
  { id: "0.06", from: 501, to: 633, name: "lamps23" },      // 16.7–21.1  «Их двадцать три, и все горят. Варю мы придумали.» rise over route, 23; wireframe
  { id: "0.07", from: 633, to: 719, name: "sunrise" },      // 21.1–23.97 «А рассвет настоящий: около десяти.»               real low sun, ≈ 10:00
  { id: "0.08", from: 719, to: 836, name: "spbWord" },      // 23.97–27.87 «…для Петербурга наше название почти не «что если».» spire, «ЧТО ЕСЛИ» struck
  { id: "0.09", from: 836, to: 921, name: "counter11" },    // 27.87–30.7 «И было время, когда солнце вставало в одиннадцать.» plate 10:00→11:00
  { id: "0.10", from: 921, to: 1080, name: "threeWinters" }, // 30.7–36.0 «Три зимы подряд … как опоздавший двоечник.»       pads, timetable, late sun «2»
  { id: "0.11", from: 1080, to: 1248, name: "usSuburb" },   // 36.0–41.6  «А в Америке … законом. Навсегда.»               dark suburb, НАВСЕГДА
  { id: "0.12", from: 1248, to: 1452, name: "billion" },    // 41.6–48.4  «Учёные уже посчитали … больше миллиарда.»         trip field, night sweep, > 1 млрд
  { id: "0.13", from: 1452, to: 1623, name: "split" },      // 48.4–54.1  «Сегодня вы решаете … Обоим не хватит.»            split morning | evening, one sun
  { id: "0.14", from: 1623, to: 1786, name: "mapTeaser" },  // 54.1–59.53 «А в конце будет одно число … после десяти.»       173 cities wake 8:00→10:00
  { id: "0.15", from: 1786, to: 1849, name: "title", out: "flash" }, // 59.53–61.64 (no voice) title over lamps in snow → П2
];
export const TOTAL = 1849;
