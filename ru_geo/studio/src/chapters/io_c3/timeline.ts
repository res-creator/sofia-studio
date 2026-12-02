import type { Shot } from "../../lib/Edit";

// Chapter 3 «09:00 · КАРТА НЕ ПРОХОДИТ» — film 168.69–264.24 s (FILM_FROM 5061, TOTAL 2866). Local = round(film s × 30) − 5061. Builder A. NO 3D.
// SP6 the terminal asks the bank (3.06, 3.13), SP7 ≈ 2 000 в секунду → ≈ 150 млрд ₽ (3.09, 3.10), SP8 QR/transfer grey (3.11) + −55 % (3.15),
// SP9 the last link + the ATM (3.17, 3.19); the HUD wallet glows on «500» (258.40 s, clock.ts) in 3.20.
export const FILM_FROM = 5061;
export const SHOTS: Shot[] = [
  { id: "3.00", from: 0, to: 30, name: "card" },           // 168.69–169.69 card «3 · 09:00 · КАРТА НЕ ПРОХОДИТ» over Madrid, blurred
  { id: "3.01", from: 30, to: 119, name: "madrid" },       // 169.69–172.67 «Весной 25-го в Испании и Португалии так и было.» real: Madrid; 28.04.2025
  { id: "3.02", from: 119, to: 255, name: "street" },      // 172.67–177.17 «Там пропал свет, а с ним во многих местах и связь.» real: a shaded Spanish street
  { id: "3.03", from: 255, to: 372, name: "taxi" },        // 177.17–181.07 «Кто ловил такси без наличных, тех, писало агентство Рейтер,» real: taxis (blurred)
  { id: "3.04", from: 372, to: 500, name: "taxinight" },   // 181.07–185.33 «либо не сажали, либо договаривались, что заплатят потом.» real: taxi lights bokeh
  { id: "3.05", from: 500, to: 586, name: "cardtap" },     // 185.33–188.20 «Вы в магазине, прикладываете карту.» real: a card tap at a flower stall (Pixabay 209456, trim 1)
  { id: "3.06", from: 586, to: 764, name: "terminal" },    // 188.20–194.13 «Терминал думает и пишет: нет связи. Многие терминалы ходят в банк через интернет.» SP6
  { id: "3.07", from: 764, to: 862, name: "supermarket" }, // 194.13–197.43 «У крупных сетей бывают свои выделенные каналы.» real: a supermarket aisle
  { id: "3.08", from: 862, to: 947, name: "smallshop" },   // 197.43–200.27 «У маленького магазина обычно нет.» real: a small market stall
  { id: "3.09", from: 947, to: 1120, name: "taps" },       // 200.27–206.03 «По данным Банка России, каждую секунду … около 2000 раз прикладывают карту,» SP7
  { id: "3.10", from: 1120, to: 1255, name: "shoppers" },  // 206.03–210.53 «а это около 150 миллиардов рублей покупок за сутки.» real: shoppers (blurred) + ≈ 150 млрд ₽
  { id: "3.11", from: 1255, to: 1439, name: "qr" },        // 210.53–216.67 «И это только карты. Кьюар-коды и переводы по номеру телефона тоже встанут.» SP8 our screens grey out
  { id: "3.12", from: 1439, to: 1507, name: "tap2" },      // 216.67–218.93 «Почему терминал сдаётся?» real: the card tap (Pixabay 209456, trim 2)
  { id: "3.13", from: 1507, to: 1857, name: "ask" },       // 218.93–230.60 «При каждой покупке он спрашивает банк … без связи спросить некого. Чип … на небольшие суммы.» SP6
  { id: "3.14", from: 1857, to: 1989, name: "bigstore" },  // 230.60–235.00 «А в Испании этим пользовались в основном некоторые крупные магазины.» real: a mall
  { id: "3.15", from: 1989, to: 2109, name: "minus55" },   // 235.00–239.00 «В тот день картой там заплатили меньше половины обычного.» SP8 −55 %
  { id: "3.16", from: 2109, to: 2253, name: "closed" },    // 239.00–243.80 «Правда, там пропал ещё и свет, и многие магазины закрылись.» real: a dark empty restaurant
  { id: "3.17", from: 2253, to: 2450, name: "lastlink" },  // 243.80–250.37 «А сами банки в Испании выдержали, сломалось последнее звено: связь от кассы до банка.» SP9
  { id: "3.18", from: 2450, to: 2578, name: "cash" },      // 250.37–254.63 «Банкомат тоже выдаёт деньги, только когда связан с банком.» real: counting cash (hands)
  { id: "3.19", from: 2578, to: 2663, name: "atm" },       // 254.63–257.47 «Пропала у него связь, не поможет и он.» SP9 our ATM «НЕ РАБОТАЕТ»
  { id: "3.20", from: 2663, to: 2866, name: "pavement", out: "flash" }, // 257.47–264.24 «Так что ваши 500 рублей теперь самые важные деньги этого дня.» real: people walking; HUD wallet glows → П2
];
export const TOTAL = 2866;
export const HUD_HIDE: [number, number][] = [];
