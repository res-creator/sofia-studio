import type { Shot } from "../../lib/Edit";

// Cold open of «Почему почти невозможно стать папой?» — film 0.00–50.63 s (chapter «СТАРТ» card starts at 50.64).
// Frames at 30 fps, local = film (FILM_FROM 0). Cuts sit on real voice pauses of vo_clone/vo.mp3 (silencedetect -38 dB):
// 1.06 | 4.85–5.09 | 7.86–8.21 | 9.48–9.90 | 10.65–10.94 | 11.89 | 14.62–14.95 | 15.89–16.18 | 19.28–20.00 | 21.16–21.37 | 22.66 |
// 24.19 | 25.24 | 26.87–27.16 | 29.14–29.36 | 31.36–32.10 | 37.28–37.68 | 39.57–39.76 | 41.59–41.82 | 43.33–43.52 | 46.29–46.62 |
// 47.51–47.70 | 48.38 → silence to 51.70. Set pieces: SP1 «Забег» (race world, 0–15 s) → SP2 «Окуляр» (race → micro, 15–20 s)
// → SP3 «Знакомьтесь, Гоша» (label match cut, 20–32 s) → teaser «Число в конце» (32–41 s) → «Треть» (warm data world, 41–48.5 s) → title.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 69, name: "feetStart" },        // 0.00–2.30  «Представьте забег,»                       race HUD bug, clock starts
  { id: "0.02", from: 69, to: 129, name: "corralWord" },     // 2.30–4.30  «где на старте стоят миллионы»            МИЛЛИОНЫ standing inside the crowd (depth matte)
  { id: "0.03", from: 129, to: 250, name: "finishAerial" },  // 4.30–8.33  «участников, а до финиша … сотен.»        drone over the finish arch, tracked ФИНИШ tag, HUD stats
  { id: "0.04", from: 250, to: 298, name: "medal" },         // 8.33–9.93  «Приз получает один.»                     PBR gold medal (HDRI) over the race, DOF
  { id: "0.05", from: 298, to: 355, name: "noMap" },         // 9.93–11.83 «Карты нет, подсказок нет,»                navigation panel: rows struck out
  { id: "0.06", from: 355, to: 450, name: "routeRuler" },    // 11.83–15.00 «а путь в тысячи раз длиннее …»          ruler from one runner to the arch, pull-back, ×1000
  { id: "0.07", from: 450, to: 590, name: "eyepiece" },      // 15.00–19.67 «Это не выдумка: … каждого из нас.»       crowd from above → microscope eyepiece → swarm
  { id: "0.08", from: 590, to: 634, name: "goshaRunner" },   // 19.67–21.13 «Знакомьтесь, Гоша.»                       OpenCV-tracked name plate on a real runner
  { id: "0.09", from: 634, to: 727, name: "goshaMicro" },    // 21.13–24.23 «У него один хвост, ни карты, ни навигатора,»  SAME plate, now on the cell (match cut)
  { id: "0.10", from: 727, to: 882, name: "swarm300" },      // 24.23–29.40 «и против него триста миллионов … единицы.»  pull-back to the swarm, 300 МЛН, thinning
  { id: "0.11", from: 882, to: 958, name: "goshaAmong" },    // 29.40–31.93 «Гоша не знает, что он среди них.»
  { id: "0.12", from: 958, to: 1040, name: "splitFlap" },    // 31.93–34.67 «В конце я назову число, которое объясняет,»  split-flap board scrambling
  { id: "0.13", from: 1040, to: 1112, name: "listener" },    // 34.67–37.07 «почему вы вообще слушаете эти слова.»
  { id: "0.14", from: 1112, to: 1247, name: "roadAhead" },   // 37.07–41.57 «А по дороге вы узнаете цифру, о которой…»   route strip: ВЫ → «?» → ФИНИШ
  { id: "0.15", from: 1247, to: 1455, name: "third", out: "cut" }, // 41.57–48.50 «около трети беременностей … очень рано.»  warm data world
  { id: "0.16", from: 1455, to: 1519, name: "title", out: "flash" }, // 48.50–50.63 (no voice) episode title over the swarm → П2 into «1 СТАРТ»
];
export const TOTAL = 1519;
