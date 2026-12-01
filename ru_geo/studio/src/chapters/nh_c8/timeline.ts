import type { Shot } from "../../lib/Edit";

// Chapter 8 «ФИНАЛ» — film 548.70–606.19 s (FILM_FROM 16461, TOTAL 1725; the film ends at frame 18186). Builder B.
// MUSIC PAUSE 549.70–554.70 (no voice, no text): night windows → the keys from the very first shot (c0 photo, 2nd use), quiet, before
// «Ключи от квартиры…». Last image ends 0.97 s after «…одно слово.» (605.22). Cuts in pauses / 2–4 frames before words. NO 3D.
export const FILM_FROM = 16461;
export const SHOTS: Shot[] = [
  { id: "8.01", from: 0, to: 30, name: "card" },          // 548.70–549.70 card «8 ФИНАЛ» over the white cat at the window (blurred)
  { id: "8.02", from: 30, to: 105, name: "windows" },     // 549.70–552.20 MUSIC PAUSE: apartment windows lit at night (real), no text
  { id: "8.03", from: 105, to: 353, name: "keys" },       // 552.20–560.47 (pause, then) «Ключи от квартиры, деньги, кот, могила. Всё это кому-то достанется.» 2.5D keys + the row
  { id: "8.04", from: 353, to: 690, name: "three" },      // 560.47–571.70 «Японская цифра не про жадность государства. … Узкий круг … Родные, которые сами отказываются.» 2D КАЗНА + 3 slots
  { id: "8.05", from: 690, to: 843, name: "nobody" },     // 571.70–576.80 «И люди, рядом с которыми … не оказалось другого человека.» real lit windows (2nd trim)
  { id: "8.06", from: 843, to: 1022, name: "address" },   // 576.80–582.77 «Казна получает остаток не потому, что хочет, а потому, что … больше некому.» 2D address card
  { id: "8.07", from: 1022, to: 1151, name: "decide" },   // 582.77–587.07 «Поэтому в Японии советуют простую вещь: решить заранее.» real hand writing
  { id: "8.08", from: 1151, to: 1320, name: "list" },     // 587.07–592.70 «Записать, у кого запасные ключи, где лежат документы и кому вы доверяете кота.» 2D checklist
  { id: "8.09", from: 1320, to: 1458, name: "phone" },    // 592.70–597.30 «И кто тот человек, который позвонит, если вы вдруг не ответите.» real notebook (2nd trim) + phone chip
  { id: "8.10", from: 1458, to: 1572, name: "whom" },     // 597.30–601.10 «А кому бы вы оставили всё, если бы родных не было?» real white cat at a window
  { id: "8.11", from: 1572, to: 1725, name: "question" }, // 601.10–606.19 «Другу, городу, приюту или казне? Напишите одно слово.» real pagoda at dusk + the comment question
];
export const TOTAL = 1725;
