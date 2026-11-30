import type { Shot } from "../../lib/Edit";

// Chapter 5 «ВОЗДУХ УЖЕ ОБЛАГАЛИ» — film 394.74–485.64 s (Builder B). Local frame = round(film s × 30) − FILM_FROM.
// Cuts sit in voice pauses (breath_tax/pauses.txt) or 2–4 frames before a word start (breath_tax/words.json).
// History beats (window tax, «от дыма», 1724, Luftkurort) stay fast: ≤ 7 s per graphic, real shot between graphics.
export const FILM_FROM = 11842;
export const SHOTS: Shot[] = [
  { id: "5.01", from: 0, to: 30, name: "card" },              // 394.74–395.74 card «5 ВОЗДУХ УЖЕ ОБЛАГАЛИ» over the blurred Danish meadow
  { id: "5.02", from: 30, to: 196, name: "denmark" },         // 395.74–401.28 «Это Дания. С 2030 года фермеры будут платить за выбросы скота.» ★ Earth → Denmark pin
  { id: "5.03", from: 196, to: 297, name: "dkFarm" },         // 401.28–404.62 «По словам датчан, это первый такой налог в мире.» real flat Danish pasture
  { id: "5.04", from: 297, to: 440, name: "refund" },         // 404.62–409.40 «Деньги за первые годы обещают вернуть фермерам на новые технологии.» real Holsteins
  { id: "5.05", from: 440, to: 616, name: "cowEq" },          // 409.40–415.26 «Одна датская корова за год даёт … двадцать человек.» balance 1 cow = 20 people
  { id: "5.06", from: 616, to: 716, name: "warms" },          // 415.26–418.60 «Только её тонны греют планету, а наши нет.» real cows + orange wisps + thermometer
  { id: "5.07", from: 716, to: 852, name: "nz" },             // 418.60–423.12 «В Новой Зеландии коров и овец в 6 с лишним раз больше…» ★ Earth whip → NZ pin
  { id: "5.08", from: 852, to: 984, name: "nzSheep" },        // 423.12–427.55 «А почти половина выбросов страны идёт от ферм…»    real sheep pasture + half bar
  { id: "5.09", from: 984, to: 1113, name: "proposed" },      // 427.55–431.82 «Сбор на метан скота там предложили ещё в 2003.»       real flock + year rolls
  { id: "5.10", from: 1113, to: 1254, name: "newspaper" },    // 431.82–436.52 «Газеты прозвали его налогом на пуки, хотя точнее … на отрыжку.» our invented paper
  { id: "5.11", from: 1254, to: 1353, name: "tractor" },      // 436.52–439.84 «Фермеры возмутились, к парламенту приехал трактор,» real tractor on a road
  { id: "5.12", from: 1353, to: 1437, name: "refused" },      // 439.84–442.62 «и к концу года от сбора отказались.»                  tractor (trim B) + generic building line art
  { id: "5.13", from: 1437, to: 1642, name: "windowTax" },    // 442.62–449.48 «А в Англии 155 лет брали налог с окон…»               ★ miniature Georgian house, 1696–1851
  { id: "5.14", from: 1642, to: 1736, name: "lightAir" },     // 449.48–452.60 «Многие называли его налогом на свет и воздух.»        real light through old windows
  { id: "5.15", from: 1736, to: 1840, name: "bricking" },     // 452.60–456.05 «Окна закладывали кирпичом и жили в полутьме.»        ★ windows brick up, rooms go dark
  { id: "5.16", from: 1840, to: 1995, name: "smoke" },        // 456.05–461.23 «На Руси дань тоже иногда считали «от дыма»…»        real chimney smoke in frost
  { id: "5.17", from: 1995, to: 2110, name: "year1724" },     // 461.23–465.05 «А Пётр Первый в 1724 году»                             real log house in snow + 1700 → 1724
  { id: "5.18", from: 2110, to: 2241, name: "souls" },        // 465.05–469.42 «перешёл от налога с двора к налогу с каждой мужской души.» real old book + own ledger card
  { id: "5.19", from: 2241, to: 2429, name: "luft" },         // 469.42–475.71 «А в Германии есть официальные «воздушные курорты»…»  real Bavarian valley + own LUFTKURORT plate
  { id: "5.20", from: 2429, to: 2568, name: "kurtaxe" },      // 475.71–480.33 «Гости платят курортный сбор, обычно от 1 до 5 евро за ночь.» real Chiemgau meadow + 1–5 €
  { id: "5.21", from: 2568, to: 2727, name: "forAir", out: "flash" }, // 480.33–485.64 «Формально не за воздух, но едут именно за ним.» real hikers → flash
];
export const TOTAL = 2727;
/** Shot-local frame of a film time (s) inside shot `name`. */
export const at = (name: string, film: number) => Math.round(film * 30) - FILM_FROM - SHOTS.find((s) => s.name === name)!.from;
