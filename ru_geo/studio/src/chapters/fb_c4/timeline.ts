import type { Shot } from "../../lib/Edit";

// Chapter 4 «КУДА УХОДЯТ ДРУЗЬЯ» — film 318.62–427.71 s (FILM_FROM 9559 = round(318.62×30), TOTAL 3272 → next chapter at frame 12831).
// Local frame = film × 30 − 9559. Cuts sit in voice pauses (friend_breakup/pauses.txt) or 2–4 frames before a word start (words.json).
// Voice starts at 319.68 (pause end) = local 31 → the card covers 0–30. NO 3D (2.5D DepthPhoto only). Builder B.
export const FILM_FROM = 9559;
export const SHOTS: Shot[] = [
  { id: "4.01", from: 0, to: 30, name: "card" },            // 318.62–319.62 card «4 КУДА УХОДЯТ ДРУЗЬЯ» over the ripples, blurred
  { id: "4.02", from: 30, to: 337, name: "rings" },         // 319.62–329.85 «Британский антрополог Робин Данбар … 150.» SP9 rings over real ripples (pause 329.66–330.08)
  { id: "4.03", from: 337, to: 555, name: "family" },       // 329.85–337.12 «Это модель, а не закон … но и родные.» family table + mini rings, warm «родные» dots (pause 336.77–337.52)
  { id: "4.04", from: 555, to: 702, name: "dutch" },        // 337.12–342.03 «В Нидерландах … от 18 до 65 лет» Dutch city aerial (cut 3 f before «опросили» 342.12)
  { id: "4.05", from: 702, to: 799, name: "bikes" },        // 342.03–345.27 «опросили дважды, с разницей в 7 лет.» bike parking + ОПРОС 1 —7 ЛЕТ— ОПРОС 2 (pause 345.03–345.51)
  { id: "4.06", from: 799, to: 941, name: "row" },          // 345.27–350.00 «… осталось только 48 % прежних людей.» SP10 2.5D row of people, half fade (pause 349.79–350.22)
  { id: "4.07", from: 941, to: 1293, name: "swap" },        // 350.00–361.73 «Но людей вокруг не становилось меньше … наш грубый расчёт.» ring: one swaps per year (pause 361.35–362.11)
  { id: "4.08", from: 1293, to: 1367, name: "dusk" },       // 361.73–364.20 «Почему одни остаются?» friends from behind at dusk (pause 363.91–364.49)
  { id: "4.09", from: 1367, to: 1508, name: "hourglass" },  // 364.20–368.90 «Джеффри Холл … посчитал дружбу в часах.» hourglass + Tag (pause 368.66–369.13)
  { id: "4.10", from: 1508, to: 1795, name: "hours" },      // 368.90–378.45 «… 50 часов … 90 … 200 с лишним.» SP11 hour bar, the thread thickens (pause 378.20–378.70)
  { id: "4.11", from: 1795, to: 1908, name: "office" },     // 378.45–382.22 «Время за общей работой засчитывается гораздо слабее.» office, grey bar (pause 382.09–382.38)
  { id: "4.12", from: 1908, to: 2117, name: "desks" },      // 382.22–389.18 «Так что коллега … числиться знакомым.» desk neighbours, Tag «ЗНАКОМЫЙ» (pause 388.85–389.56)
  { id: "4.13", from: 2117, to: 2413, name: "sil" },        // 389.18–399.05 «Если видеться по два часа … не набираются.» SILHOUETTES 2/3 + hour bar + bubble (pause 398.67–399.42)
  { id: "4.14", from: 2413, to: 2473, name: "window" },     // 399.05–401.05 «Почему это важно?» person at a night window, back (pause 400.89–401.26)
  { id: "4.15", from: 2473, to: 2637, name: "nightCity" },  // 401.05–406.53 «Комиссия ВОЗ … в 2025 году» 2.5D night city (cut 3 f before «оценила» 406.62)
  { id: "4.16", from: 2637, to: 2787, name: "oneInSix" },   // 406.53–411.53 «оценила, одиночество … каждый 6 человек на Земле,» 2.5D city closer + 6 nodes, one dims (pause 411.40–411.64)
  { id: "4.17", from: 2787, to: 2863, name: "health" },     // 411.53–414.07 «и его изучают уже как вопрос здоровья.» night window, other trim (pause 413.92–414.21)
  { id: "4.18", from: 2863, to: 3082, name: "netSnap" },    // 414.07–421.37 «Потерять одного друга … общая картина.» SP1 network: one thread snaps, zoom out (pause 421.00–421.75)
  { id: "4.19", from: 3082, to: 3272, name: "count", out: "flash" }, // 421.37–427.71 «А теперь посчитайте эти часы для одного своего друга.» cup + empty bar → П2 flash
];
export const TOTAL = 3272;
