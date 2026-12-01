import type { Shot } from "../../lib/Edit";

// Chapter 1 «БУМАЖНЫЙ ПОТОЛОК» — film 65.41–138.73 s (FILM_FROM 1962, TOTAL 2200). Local = round(film s × 30) − 1962.
// Cuts sit in voice pauses (no_diploma/pauses.txt) or 2–4 frames before a word start (no_diploma/words.json). NO 3D.
// SP2 dots + crimson ceiling (1.02, 1.04), SP3 logistics bars + 3 of 4 ads ✕ (1.09, 1.11), SP4 US tile map (1.13), SP5 the channel's own ad (1.18).
// See no_diploma/SCENE_PLAN.md §4 (plan rows 1.00–1.15; split here into 20 shots).
export const FILM_FROM = 1962;
export const SHOTS: Shot[] = [
  { id: "1.00", from: 0, to: 30, name: "card" },          // 65.41–66.41 card «1 БУМАЖНЫЙ ПОТОЛОК» (bg: crowd from above, blurred)
  { id: "1.01", from: 30, to: 99, name: "crowd" },        // 66.41–68.70 «Почти две трети взрослых американцев,» real: crowd from above
  { id: "1.02", from: 99, to: 209, name: "dots" },        // 68.70–72.37 «62 %, не имеют диплома бакалавра.» SP2: 100 dots, 62 turn white
  { id: "1.03", from: 209, to: 359, name: "door" },       // 72.37–77.37 «Для них одна строчка … может закрыть дверь ещё до собеседования.» real: a lit door closes
  { id: "1.04", from: 359, to: 465, name: "ceiling" },    // 77.37–80.90 «В США это прозвали «бумажным потолком».» SP2: the crimson ceiling drops on the 62
  { id: "1.05", from: 465, to: 542, name: "racks" },      // 80.90–83.47 «Иногда он висит ниже, чем нужно.» real: warehouse racks from below
  { id: "1.06", from: 542, to: 612, name: "plan" },       // 83.47–85.80 «Возьмём логистов, которые планируют,» real: hands planning on paper
  { id: "1.07", from: 612, to: 658, name: "forklift" },   // 85.80–87.33 «как грузы едут по складам» real: forklift in a warehouse
  { id: "1.08", from: 658, to: 684, name: "trucks" },     // 87.33–88.20 «и дорогам.» real: highway from above
  { id: "1.09", from: 684, to: 924, name: "bars" },       // 88.20–96.20 «Диплом требовали в 76 % объявлений. А у самих логистов … только у 46 %.» SP3 bars
  { id: "1.10", from: 924, to: 956, name: "aisle" },      // 96.20–97.27 «Выходит,» real: warehouse aisle
  { id: "1.11", from: 956, to: 1223, name: "ads" },       // 97.27–106.17 «больше половины … не прошли бы по 3 объявлениям из 4. Потом строчку начали стирать.» 4 ads, 3 ✕, one erased
  { id: "1.12", from: 1223, to: 1289, name: "capitol" },  // 106.17–108.37 «В 2022 году первым стал» real: a state-house chamber (architecture only); «2022»
  { id: "1.13", from: 1289, to: 1614, name: "map" },      // 108.37–119.20 «штат Мэриленд … больше 20 штатов.» SP4 tile map
  { id: "1.14", from: 1614, to: 1674, name: "lobby" },    // 119.20–121.20 «И крупные частные компании, от» real: a lobby, blurred
  { id: "1.15", from: 1674, to: 1702, name: "server" },   // 121.20–122.13 «айти» real: server racks
  { id: "1.16", from: 1702, to: 1731, name: "hall" },     // 122.13–123.10 «до банков.» real: a stone colonnade
  { id: "1.17", from: 1731, to: 1863, name: "window" },   // 123.10–127.50 «Убрать строчку легко. Но изменилось ли что-то для людей?» real: a man at a window, from behind
  { id: "1.18", from: 1863, to: 2133, name: "channel" },  // 127.50–136.50 «Ответ сейчас будет. А пока … строчки … нет. Подписаться может любой.» SP5 the channel's ad + button
  { id: "1.19", from: 2133, to: 2200, name: "street", out: "flash" }, // 136.50–138.73 (no voice) a US street → П2 flash into the ch.2 card
];
export const TOTAL = 2200;
