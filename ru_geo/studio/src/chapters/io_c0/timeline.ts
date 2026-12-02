import type { Shot } from "../../lib/Edit";

// Cold open of «Интернет выключили на сутки. Что сломается первым?» — film 0.00–53.13 s (card «00:00 ТИШИНА» at 53.13 s = frame 1594).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (internet_off/pauses.txt, silencedetect −38 dB/0.18 s); events on word
// starts (internet_off/words.json, faster-whisper small). Voice starts at 1.06 s; frame 0 already shows the sleeper. NO 3D in this film.
// HUD (lib/io/Hud.tsx): the day clock appears on «сутки» (film 807), the 500 ₽ wallet lands in the corner at the end of 0.07 (film 1156).
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 156, name: "sleeper" },     // 0.00–5.20  «Осенью двадцать пятого года некоторые американцы проснулись в кроватях,» real: a sleeper in the dark (silhouette)
  { id: "0.02", from: 156, to: 407, name: "bed" },       // 5.20–13.57 «которые перестали их слушаться. … застряли полусидя. … грела и не давала себя выключить.» 2D: bed → far data centre link
  { id: "0.03", from: 407, to: 528, name: "servers" },   // 13.57–17.60 «А сломалось всё в дата-центре, далеко от их спален.» real: server racks; the link breaks
  { id: "0.04", from: 528, to: 757, name: "country" },   // 17.60–25.23 «Теперь представьте: интернет пропал во всей стране. Почему, неважно: авария, ошибка, стихия.» real: night city aerial
  { id: "0.05", from: 757, to: 923, name: "day24" },     // 25.23–30.77 «Не на минуту, а ровно на сутки. Свет есть. Звонки и эсэмэски проходят.» 2D: «1 минута» struck → 24 ЧАСА; ✓ chips; HUD clock 00:00
  { id: "0.06", from: 923, to: 1012, name: "silent" },   // 30.77–33.73 «А всё, что идёт через интернет, молчит.» real: network cables; wifi chip ✕
  { id: "0.07", from: 1012, to: 1170, name: "wallet" },  // 33.73–39.00 «У вас в кошельке пятьсот рублей наличными. На них вам жить до полуночи.» 2D: the wallet 500 ₽ → flies into the HUD
  { id: "0.08", from: 1170, to: 1362, name: "airport" }, // 39.00–45.40 «И это не фантастика: однажды в аэропортах посадочные талоны уже выписывали от руки.» real: airport silhouettes
  { id: "0.09", from: 1362, to: 1530, name: "question" },// 45.40–51.00 «Так что сломается первым? И почему самые большие деньги в этот день не пропадут?» 2D: our terminal «НЕТ СВЯЗИ»
  { id: "0.10", from: 1530, to: 1594, name: "title", out: "flash" }, // 51.00–53.13 (no voice) title → П2 flash into the ch.1 card
];
export const TOTAL = 1594;
/** Local frame ranges where the HUD hides (title). */
export const HUD_HIDE: [number, number][] = [[1530, 1594]];
