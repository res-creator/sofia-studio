// cl: film-time table for the running «ЧЕК» HUD (lib/cl/Receipt.tsx ChequeHud). Director's file: builders do NOT edit it (both read it);
// if a cut moves a beat, report it. Film FRAMES (30 fps) = word starts from cashless/words.json.
//   HUD_FROM: the receipt appears. CHEQUE: events {F, s: "+" | "-", t} — a slip prints «+ t» / «− t» under the plate for SLIP frames,
//   the tally ticks 12 frames after F. «+» = what безнал gives you, «−» = what it can cost you. The verdict (c8) is drawn by the builder.
export const HUD_FROM = 330;   // cold open 0.04 «Телефон тоже не помогает» (11.0 s): the receipt lands before the first slip
export const SLIP = 75;
export const CHEQUE: { F: number; s: "+" | "-"; t: string }[] = [
  { F: 365, s: "-", t: "НЕТ\nНАЛИЧНЫХ" },              // c0 «а наличных у вас НЕТ» 12.18 s
  { F: 2629, s: "+", t: "УДОБНО" },                    // c1 «И большинству так УДОБНЕЕ» 87.62 s
  { F: 3383, s: "-", t: "СБОЙ\nПРОГРАММЫ" },           // c2 «одно неудачное обновление программы УРОНИЛО» 112.78 s
  { F: 3869, s: "-", t: "БАНКОМАТЫ\nВСТАЛИ" },         // c2 «в Швеции … ВСТАЛИ банкоматы» 128.98 s
  { F: 6545, s: "+", t: "ОПЛАТА\nБЕЗ СВЯЗИ" },         // c3 «можно оплатить … даже БЕЗ связи» 218.16 s
  { F: 9347, s: "-", t: "25 КМ\nДО НАЛИЧНЫХ" },        // c4 «двадцать пять КИЛОМЕТРОВ» 311.58 s
  { F: 9991, s: "-", t: "ПОКУПКИ\nВИДНЫ" },            // c4 «каждая покупка оставит СЛЕД» 333.04 s
  { F: 11490, s: "-", t: "КОМИССИЯ\n≈ 17 000 ₽/ГОД" },  // c5 «В середине около СЕМНАДЦАТИ тысяч» 383.00 s
  { F: 12214, s: "+", t: "МАГАЗИНУ\nБЕЗОПАСНЕЕ" },     // c5 «из СООБРАЖЕНИЙ безопасности» 407.14 s
  { F: 17096, s: "+", t: "БЫСТРЕЕ" },                  // c8 «Платить БЫСТРЕЕ» 569.88 s → tally +4 / −6 before the verdict
];
