import type { Shot } from "../../lib/Edit";

// Ch.4 МИЛЛИАРД ПОХОДОВ В ШКОЛУ — film 256.39–360.17 s (card at 256.39; next card «5 КАК ЖИВУТ ДРУГИЕ» at 360.17).
// Local frame = film frame − FILM_FROM. Cuts sit in real voice pauses (winter_sun/pauses.txt) or 2–4 frames before word starts
// (winter_sun/words.json). See winter_sun/SCENE_PLAN.md §4.
export const FILM_FROM = 7692; // round(256.39 * 30)
export const SHOTS: Shot[] = [
  { id: "4.01", from: 0, to: 36, name: "card" },              // 256.39–257.60 card «4 МИЛЛИАРД ПОХОДОВ В ШКОЛУ»
  { id: "4.02", from: 36, to: 218, name: "journal" },         // 257.60–263.65 «Исследование вышло … «Каррент Байолоджи».»   own journal-page mock
  { id: "4.03", from: 218, to: 452, name: "usEarth" },        // 263.65–271.45 «Учёные из Вашингтонского университета … 14 штатов …»  SP2 Earth → USA
  { id: "4.04", from: 452, to: 687, name: "schoolAerial" },   // 271.45–279.30 «Для каждой школы учли адрес … около восьми.»   school aerial, tags, ≈ 8:00
  { id: "4.05", from: 687, to: 798, name: "busNight" },       // 279.30–283.00 «Сами авторы говорят, что оценка скорее занижена.»
  { id: "4.06", from: 798, to: 927, name: "walkers" },        // 283.00–287.30 «Один поход в школу здесь — один ребёнок в одно утро.»
  { id: "4.07", from: 927, to: 1185, name: "tripField" },     // 287.30–295.90 «… больше миллиарда … не меньше двух миллиардов.»  SP8
  { id: "4.08", from: 1185, to: 1577, name: "mississippi" },  // 295.90–308.95 «Представьте американскую Варю в Миссисипи …»  SP10 card
  { id: "4.09", from: 1577, to: 1982, name: "risk" },         // 308.95–322.45 «Ещё ориентир от авторов … вдвое … подробностей нет.»
  { id: "4.10", from: 1982, to: 2073, name: "coinIntro" },    // 322.45–325.50 «Но у монеты есть вторая сторона.»  SP9 coin flips
  { id: "4.11", from: 2073, to: 2291, name: "britain" },      // 325.50–332.75 «С 68-го по 71-й Британия три зимы …»  SP10 card
  { id: "4.12", from: 2291, to: 2525, name: "coinFaces" },    // 332.75–340.55 «Утром … больше, вечером меньше, а погибших … немного меньше.»
  { id: "4.13", from: 2525, to: 2645, name: "drunk" },        // 340.55–344.55 «Правда, тогда же ужесточили наказание за пьяную езду,»
  { id: "4.14", from: 2645, to: 2736, name: "coinWobble" },   // 344.55–347.60 «так что вклад часов спорят до сих пор.»  coin never settles
  { id: "4.15", from: 2736, to: 2889, name: "capitol" },      // 347.60–352.70 «Американский закон уже прошёл нижнюю палату … Сенат.»
  { id: "4.16", from: 2889, to: 3113, name: "toAsia", out: "flash" }, // 352.70–360.17 «А есть место, где солнце встаёт после десяти …» Earth → Asia
];
export const TOTAL = 3113; // round(360.17 * 30) − FILM_FROM
