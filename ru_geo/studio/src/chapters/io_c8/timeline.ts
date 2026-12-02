import type { Shot } from "../../lib/Edit";

// Chapter 8 «24:00 · СЕТЬ ВЕРНУЛАСЬ» — film 580.96–631.37 s (FILM_FROM 17429, TOTAL 1512 → the film ends at frame 18941). Builder B.
// Local = round(s × 30) − 17429. SP20 the phone floods to 100; SP21 THE RULE: three lines (terminal → bank, taxi → driver, bed → cloud) light up
// and snap one by one — the bed line is the c0 bed → far-away line, closing the cold-open loop; then the green «just works» row; SP22 the cash
// envelope, numbers on paper, and the FINAL: the big wallet (c0 0.07 layout) glowing (HUD glow 624.26 s = film 18728) with the HUD at 24:00 and
// the closing question on screen to the last frame. The voice ends 630.79 s; the last image holds 0.58 s. No flash at the end. NO 3D.
export const FILM_FROM = 17429;
export const SHOTS: Shot[] = [
  { id: "8.00", from: 0, to: 30, name: "card" },          // 580.96–581.97 card «8 · 24:00 · СЕТЬ ВЕРНУЛАСЬ» over our phone (blurred)
  { id: "8.01", from: 30, to: 198, name: "flood" },       // 581.97–587.57 «Полночь. Телефон оживает и вибрирует без остановки. Сто сообщений сразу.» 2D: phone buzz, flood → 100
  { id: "8.02", from: 198, to: 304, name: "first" },      // 587.57–591.10 «Так что сломалось первым? Не телефон и не свет.» real: lit windows at night; phone ✓ light ✓
  { id: "8.03", from: 304, to: 592, name: "rule" },       // 591.10–600.70 «Первым ломается всё, что должно спросить разрешения у кого-то далеко. Терминал … банк. Такси … водителя. Кровать … облако.»
  { id: "8.04", from: 592, to: 799, name: "justworks" },  // 600.70–607.60 «А то, что ни у кого не спрашивает, просто работает: радио. Спутник. Наличные. Бумага.» real tower + the green row
  { id: "8.05", from: 799, to: 1011, name: "envelope" },  // 607.60–614.67 «Экономисты Банка Испании после блэкаута предложили напоминать людям: держите дома немного наличных.» real: cash in an envelope
  { id: "8.06", from: 1011, to: 1098, name: "paper" },    // 614.67–617.57 «Мы бы добавили бумажку с главными номерами.» real: a hand writing in a notebook
  { id: "8.07", from: 1098, to: 1243, name: "recall" },   // 617.57–622.40 «Попробуйте прямо сейчас вспомнить наизусть хоть один, кроме своего.» real: a hand on an open notebook
  { id: "8.08", from: 1243, to: 1512, name: "final" },    // 622.40–631.37 «Сколько наличных у вас в кошельке прямо сейчас? Напишите цифру в комментариях. Посмотрим, сколько из нас продержится до полуночи.»
];
export const TOTAL = 1512;
export const HUD_HIDE: [number, number][] = [];
