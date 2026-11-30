import type { Shot } from "../../lib/Edit";

// Chapter 1 «ЧАС, КОТОРОГО НЕТ» — film 61.64–112.84 s. 30 fps; local frame = film frame − FILM_FROM.
// Cuts sit in real voice pauses (winter_sun/pauses.txt) or just before word starts (winter_sun/words.json).
export const FILM_FROM = 1849; // 61.64 s
export const SHOTS: Shot[] = [
  { id: "1.01", from: 0, to: 32, name: "card" },            // 61.64–62.70 card «1 ЧАС, КОТОРОГО НЕТ» (bg: clock tower in haze)
  { id: "1.02", from: 32, to: 208, name: "clockSun" },      // 62.70–68.55 «Когда полдень? Часы говорят: в 12. Солнце говорит: когда я выше всего.»  SP3 3D clock
  { id: "1.03", from: 208, to: 295, name: "noonShadow" },   // 68.55–71.45 «И эти двое редко договариваются.»                     real low noon sun, long shadow
  { id: "1.04", from: 295, to: 487, name: "earthTurn" },    // 71.45–77.85 «Земля поворачивается на градус за 4 минуты…»           SP2 Earth from the pole, 1° wedge
  { id: "1.05", from: 487, to: 623, name: "zones" },        // 77.85–82.40 «А часы делят страну на пояса…»                         map: wide strips, one time
  { id: "1.06", from: 623, to: 806, name: "earthNoon" },    // 82.40–88.50 «В Москве … 12:30. В Петербурге почти в час дня.»       SP2 Earth, clock faces on cities
  { id: "1.07", from: 806, to: 893, name: "siberia" },      // 88.50–91.40 «А в Новосибирске в 13:26.»                             real Siberian city, BigNumber
  { id: "1.08", from: 893, to: 1046, name: "decree" },      // 91.40–96.50 «Почему так поздно? В 30-м году … на час вперёд.»       2.5D paper 1930, stamp +1 ЧАС
  { id: "1.09", from: 1046, to: 1190, name: "decreeLife" }, // 96.50–101.30 «С коротким перерывом так и живём … декретным временем.» real tram/blocks in snow, 3D words
  { id: "1.10", from: 1190, to: 1244, name: "padsPreview" },// 101.30–103.10 «Дальше будут три зимы,»                               pads, the sun rising late behind
  { id: "1.11", from: 1244, to: 1339, name: "frostWindow" },// 103.10–106.25 «…приходило к третьему уроку.»                          real frosty window, «3-Й УРОК»
  { id: "1.12", from: 1339, to: 1536, name: "canal", out: "flash" }, // 106.25–112.84 «Подпишитесь, пока светло … ненадолго.»     real canal at dusk, light goes, lamps on
];
export const TOTAL = 1536;
