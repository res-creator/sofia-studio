import type { Shot } from "../../lib/Edit";

// Chapter 3 «ЧАСЫ ВНУТРИ» — film 198.12–256.39 s. 30 fps; local frame = film frame − FILM_FROM.
// Cuts in real voice pauses (winter_sun/pauses.txt) or just before word starts (winter_sun/words.json).
export const FILM_FROM = 5944; // 198.12 s
export const SHOTS: Shot[] = [
  { id: "3.01", from: 0, to: 29, name: "card" },             // 198.12–199.10 card «3 ЧАСЫ ВНУТРИ»
  { id: "3.02", from: 29, to: 101, name: "morningLight" },   // 199.10–201.50 «Внутри у вас свои часы,»                       real morning sun on a windowsill
  { id: "3.03", from: 101, to: 299, name: "headClock" },     // 201.50–208.10 «…и каждый день их подводит свет. Утренний … раньше, вечерний позже.» SP7
  { id: "3.04", from: 299, to: 358, name: "darkMorning" },   // 208.10–210.05 «Если утром темно,»                              real dark snowy street
  { id: "3.05", from: 358, to: 503, name: "laterClock" },    // 210.05–214.90 «а вечером светло, внутренние часы уезжают на более позднее время.» evening light + clocks
  { id: "3.06", from: 503, to: 580, name: "alarm" },         // 214.90–217.45 «Будильник у Вари звонит в семь,»                 real alarm clock, 7:00
  { id: "3.07", from: 580, to: 704, name: "deepNight" },     // 217.45–221.60 «а её внутренние часы уверены, что сейчас глубокая ночь.» SP1 street at night
  { id: "3.08", from: 704, to: 797, name: "jetlag" },        // 221.60–224.70 «Учёные называют это социальным джетлагом:»      real plane window at night, 3D words
  { id: "3.09", from: 797, to: 917, name: "monday" },        // 224.70–228.70 «будто каждый понедельник вы прилетаете из другого пояса.» real wing over clouds
  { id: "3.10", from: 917, to: 1028, name: "gap" },          // 228.70–232.40 «Это не болезнь, а разница между вами и будильником.» two clocks, lime gap
  { id: "3.11", from: 1028, to: 1185, name: "komi" },        // 232.40–237.62 «Учёные из Коми изучали школьников и студентов Европейского Севера.» real northern town
  { id: "3.12", from: 1185, to: 1397, name: "bars" },        // 237.62–244.70 «Самый большой разрыв … в годы вечного летнего времени.» two bars, no values
  { id: "3.13", from: 1397, to: 1475, name: "students" },    // 244.70–247.30 «Разница небольшая, но заметная.»                 real students
  { id: "3.14", from: 1475, to: 1595, name: "darkLaw" },     // 247.30–251.30 «А что будет с детьми, если тёмное утро сделать законом?» real people in snow
  { id: "3.15", from: 1595, to: 1748, name: "earthUsa", out: "flash" }, // 251.30–256.39 «В Америке это посчитали по каждой школе.» SP2 swing to the USA
];
export const TOTAL = 1748;
