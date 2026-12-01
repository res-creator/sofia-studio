import type { Shot } from "../../lib/Edit";

// Chapter 7 «ЦЕНА ОДНОЙ СТРОЧКИ» — film 523.46–567.70 s (FILM_FROM 15704, TOTAL 1327 → film ends at frame 17031). Builder B. FINALE.
// Cuts sit in voice pauses (no_diploma/pauses.txt) or 2–4 frames before a word (words.json). Local frame = film frame − 15704. Voice starts at
// 524.51 (local 31; ASR «Так@523.96» is early). Last word «слово» ends 566.98 (local 1305); the last image holds 0.73 s. NO 3D.
export const FILM_FROM = 15704;
export const SHOTS: Shot[] = [
  { id: "7.00", from: 0, to: 30, name: "card" },          // 523.46–524.47 card «7 ЦЕНА ОДНОЙ СТРОЧКИ» over the sunrise city (blurred)
  { id: "7.01", from: 30, to: 133, name: "laptop" },      // 524.47–527.90 «Так что было бы, если бы на работу брали без диплома?» real: hands on a laptop at night (other trim than c0)
  { id: "7.02", from: 133, to: 458, name: "recap" },      // 527.90–538.73 «Те, кого правда взяли … на тысячи долларов больше… Но лишних … меньше одного на 700 наймов.» recap «+ тысячи $» / 700 dots
  { id: "7.03", from: 458, to: 515, name: "key" },        // 538.73–540.63 «Строчку из объявления стирают» real: a finger on a keyboard (other trim than c0)
  { id: "7.04", from: 515, to: 700, name: "erase" },      // 540.63–546.80 «одной клавишей. Из головы того, кто читает ваше резюме, так быстро её не сотрёшь.» SP18: the c0 ad + ⌫; the outline stays and glows
  { id: "7.05", from: 700, to: 818, name: "hands" },      // 546.80–550.73 «Выходит, бумага не всё, но и не пустое место.» real: carpenter's hands (other trim than c0)
  { id: "7.06", from: 818, to: 937, name: "bars" },       // 550.73–554.70 «На одной и той же должности выпускнику пока платят больше.» two bars, the graduate's a little higher
  { id: "7.07", from: 937, to: 1013, name: "stairs" },    // 554.70–557.23 «А путь наверх без диплома есть.» real: a man climbing a long staircase (aerial)
  { id: "7.08", from: 1013, to: 1084, name: "sunrise" },  // 557.23–559.60 «Он просто уже и дольше.» real: sunrise over a city
  { id: "7.09", from: 1084, to: 1327, name: "ask" },      // 559.60–567.70 «А в вашей профессии диплом сегодня пропуск или просто бумага? Напишите … профессию и одно слово.» ПРОПУСК / БУМАГА
];
export const TOTAL = 1327;
