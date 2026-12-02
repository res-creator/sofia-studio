import type { Shot } from "../../lib/Edit";

// Cold open of «Мир без наличных. Вы в минусе?» — film 0.00–66.89 s (card «1 · СТРАНА ПОЧТИ БЕЗ НАЛИЧНЫХ» at 66.89 s = frame 2007).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (cashless/pauses.txt, silencedetect −38 dB/0.18 s) or 2–4 frames before a
// word start (cashless/words.json, faster-whisper small). Voice starts at 1.06 s; frame 0 already shows the basket. NO 3D, no character.
// HUD (lib/cl/Receipt.tsx ChequeHud): the receipt «ВАШ ЧЕК» lands at film 330 (0.04), first slip «− НЕТ НАЛИЧНЫХ» on «нет» (film 365).
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 99, name: "basket" },      // 0.00–3.30  «Вы стоите на кассе с полной корзиной,» real: shopper with a basket from behind (Coverr)
  { id: "0.02", from: 99, to: 180, name: "till" },      // 3.30–6.00  «прикладываете карту. Терминал молчит,» 2D: OUR terminal, card tap → spinner → «НЕТ СВЯЗИ»
  { id: "0.03", from: 180, to: 240, name: "queue" },    // 6.00–8.00  «сзади вздыхает очередь.» real: carts + people at the tills (Pixabay 1735)
  { id: "0.04", from: 240, to: 388, name: "phone" },    // 8.00–12.93 «Телефон тоже не помогает, нет связи, а наличных у вас нет.» 2D: phone ✕ → cash chip ✕; ЧЕК lands
  { id: "0.05", from: 388, to: 600, name: "spain" },    // 12.93–20.00 «Так было весной 25-го года в Испании и Португалии. Пропал свет, местами почти на сутки.» real street, light drops
  { id: "0.06", from: 600, to: 777, name: "stopped" },  // 20.00–25.90 «Во многих местах встали терминалы и банкоматы, многие магазины просто закрылись.» 2D: 3 chips ✕
  { id: "0.07", from: 777, to: 957, name: "sweden" },   // 25.90–31.90 «А теперь Швеция. 15 лет назад последнюю покупку в магазине наличными оплачивали» real: Stockholm at dusk
  { id: "0.08", from: 957, to: 1071, name: "bars" },    // 31.90–35.70 «40 % шведов. В 25-м году, 5.» bars over Stockholm by day (Pixabay 8054)
  { id: "0.09", from: 1071, to: 1290, name: "envelope" },// 35.70–43.00 «И при этом Центробанк Швеции советует держать дома около 1000 крон …» 2D: envelope, generic notes
  { id: "0.10", from: 1290, to: 1446, name: "why" },    // 43.00–48.20 «Одна из самых безналичных стран мира просит запасать купюры. Почему?» real: Stockholm, 2nd trim
  { id: "0.11", from: 1446, to: 1587, name: "russia" }, // 48.20–52.90 «И это не только про Швецию. В России 41 % владельцев карт говорит,» real: people at wall ATMs
  { id: "0.12", from: 1587, to: 1941, name: "calc" },   // 52.90–64.70 «что снимает наличные на случай… А ещё мы посчитали… Вышло пятизначное число.» 2D: ATM → calculator «?????»
  { id: "0.13", from: 1941, to: 2007, name: "title", out: "flash" }, // 64.70–66.89 (no voice) title → П2 flash into the ch.1 card
];
export const TOTAL = 2007;
/** Local frame ranges where the HUD hides (title). */
export const HUD_HIDE: [number, number][] = [[1941, 2007]];
