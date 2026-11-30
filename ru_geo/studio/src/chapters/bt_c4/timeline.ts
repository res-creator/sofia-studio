import type { Shot } from "../../lib/Edit";

// Chapter 4 «ДОЛГ, КОТОРЫЙ ВОЗВРАЩАЕТСЯ» — film 305.62–394.74 s (Builder B). Local frame = round(film s × 30) − FILM_FROM.
// Cuts sit in voice pauses (breath_tax/pauses.txt) or 2–4 frames before a word start (breath_tax/words.json).
export const FILM_FROM = 9169;
export const SHOTS: Shot[] = [
  { id: "4.01", from: 0, to: 30, name: "card" },              // 305.62–306.62 card «4 ДОЛГ, КОТОРЫЙ ВОЗВРАЩАЕТСЯ» over blurred wheat
  { id: "4.02", from: 30, to: 86, name: "bun" },              // 306.62–308.50 «Утром Миша съел булку.»                          real bun, tag
  { id: "4.03", from: 86, to: 190, name: "wheatSky" },        // 308.50–311.98 «Углерод в этой булке ещё летом летал в воздухе.»   real wheat + green C dots in the air
  { id: "4.04", from: 190, to: 297, name: "wheatEars" },      // 311.98–315.55 «Его поймала пшеница на поле, сделала из него зерно.» dots fly into the ears
  { id: "4.05", from: 297, to: 343, name: "mill" },           // 315.55–317.05 «Зерно стало мукой.»                               real stone mill, → МУКА
  { id: "4.06", from: 343, to: 538, name: "loop" },           // 317.05–323.58 «Миша выдохнул … одолженное прошлым летом.»         ★ CarbonLoop, green dot closes the loop
  { id: "4.07", from: 538, to: 640, name: "fuels" },          // 323.58–326.97 «С нефтью, газом и углём иначе.»                   real triptych НЕФТЬ / ГАЗ / УГОЛЬ
  { id: "4.08", from: 640, to: 740, name: "coal" },           // 326.97–330.29 «Их углерод лежал под землёй миллионы лет.»         real coal
  { id: "4.09", from: 740, to: 892, name: "fossil" },         // 330.29–335.37 «Сжигая их, мы добавляем в воздух углерод…»       ★ CarbonLoop: orange dots pile up
  { id: "4.10", from: 892, to: 993, name: "chimney" },        // 335.37–338.75 «Это главная причина нынешнего потепления.»        real chimney at dawn, thermometer RISES
  { id: "4.11", from: 993, to: 1131, name: "scientists" },    // 338.75–343.32 «Учёные так и пишут: мы не говорим…»               real notes (hands) + quote card
  { id: "4.12", from: 1131, to: 1227, name: "notAdvise" },    // 343.32–346.54 «И не советуют меньше двигаться или менять еду.»    real runner, two struck lines
  { id: "4.13", from: 1227, to: 1403, name: "forest" },       // 346.54–352.40 «Им нужен точный учёт…»                             real forest aerial + circling dots
  { id: "4.14", from: 1403, to: 1499, name: "twoSides" },     // 352.40–355.60 «Но у истории есть честная вторая сторона.»         real bun (trim B)
  { id: "4.15", from: 1499, to: 1573, name: "freeBreath" },   // 355.60–358.05 «Для климата выдох бесплатный.»                    real exhale + БЕСПЛАТНО
  { id: "4.16", from: 1573, to: 1645, name: "bunRoad" },      // 358.05–360.45 «А вот дорога булки до тарелки нет.»               real bread cut
  { id: "4.17", from: 1645, to: 1801, name: "foodMontage" },  // 360.45–365.66 «Тракторы, удобрения, фуры, холодильники, вырубка…» 5 real shots, one word each
  { id: "4.18", from: 1801, to: 2065, name: "times89" },      // 365.66–374.45 «В 2015 году вся система питания … в 8–9 больше…»   real harvest + two bars + ≈ × 8–9
  { id: "4.19", from: 2065, to: 2191, name: "cattle" },       // 374.45–378.68 «А ещё есть коровы. Они тоже выдыхают углерод из травы.» real cattle breathing steam
  { id: "4.20", from: 2191, to: 2360, name: "methaneCow" },   // 378.68–384.30 «Но в желудке … корова выпускает метан.»          real cow, ORANGE wisps
  { id: "4.21", from: 2360, to: 2497, name: "methane" },      // 384.30–388.85 «Он греет планету в десятки раз сильнее…»          CO2 vs CH4 molecules + thermometers
  { id: "4.22", from: 2497, to: 2673, name: "oneCountry", out: "flash" }, // 388.85–394.74 «…одна страна уже решила брать деньги.» real herd → flash
];
export const TOTAL = 2673;
/** Shot-local frame of a film time (s) inside shot `name`. */
export const at = (name: string, film: number) => Math.round(film * 30) - FILM_FROM - SHOTS.find((s) => s.name === name)!.from;
