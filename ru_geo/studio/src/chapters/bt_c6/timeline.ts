import type { Shot } from "../../lib/Edit";

// Chapter 6 «ЗА ЧТО ПЛАТИТЬ» — film 485.64–568.40 s (end, frame 17052; Builder B). Local frame = round(film s × 30) − FILM_FROM.
// Finale exactly: tear → ride → the question; the picture ends 0.78 s after «комментариях.» (567.62); end card 3.9 s.
export const FILM_FROM = 14569;
export const SHOTS: Shot[] = [
  { id: "6.01", from: 0, to: 30, name: "card" },              // 485.64–486.64 card «6 ЗА ЧТО ПЛАТИТЬ» over the blurred Earth-at-dusk city
  { id: "6.02", from: 30, to: 270, name: "earthTotal" },      // 486.64–494.62 «Если бы всё человечество … больше 170 миллиардов евро в год.» ★ Earth in breath, > 170 млрд €
  { id: "6.03", from: 270, to: 401, name: "russia" },         // 494.62–499.00 «Одна Россия отдавала бы около 310 миллиардов рублей.» real Moscow at sunset, ≈ 310 млрд ₽
  { id: "6.04", from: 401, to: 472, name: "paradox" },        // 499.00–501.38 «А теперь обещанный парадокс.»                     real wing at sunset, ПАРАДОКС
  { id: "6.05", from: 472, to: 629, name: "jetTons" },        // 501.38–506.59 «Частный самолёт за час полёта может выбросить тонны…» real small plane in flight, orange wisps
  { id: "6.06", from: 629, to: 768, name: "seat" },           // 506.59–511.23 «Но налог у нас только на выдох, а в мягком кресле дышат спокойно.» real view from the cabin
  { id: "6.07", from: 768, to: 1023, name: "receipts" },      // 511.23–519.75 «…день на велосипеде … почти 10 рублей, а … около 6.» SP14 two receipts print
  { id: "6.08", from: 1023, to: 1202, name: "moveBurn" },     // 519.75–525.71 «Самый большой счёт … кто больше двигается, а не … кто больше жжёт.» split: legs | jet engine
  { id: "6.09", from: 1202, to: 1413, name: "family" },       // 525.71–532.75 «…налог с головы. Семья с тремя детьми платила бы больше…» real family table
  { id: "6.10", from: 1413, to: 1575, name: "sprout" },       // 532.75–538.12 «А углерод … через год снова вырастет в поле пшеницей.» real young green wheat
  { id: "6.11", from: 1575, to: 1769, name: "realQuestion" }, // 538.12–544.60 «Поэтому настоящий вопрос не в дыхании. Выдох похож на долг…» real calm breathing by the sea
  { id: "6.12", from: 1769, to: 1849, name: "elsewhere" },    // 544.60–547.28 «А настоящий счёт лежит в другом месте:»          our invoice, struck, arrow out
  { id: "6.13", from: 1849, to: 1964, name: "realBill" },     // 547.28–551.10 «в трубе электростанции, в бензобаке и в тарелке.» 3 fast real shots ТРУБА / БЕНЗОБАК / ТАРЕЛКА
  { id: "6.14", from: 1964, to: 2050, name: "tear" },         // 551.10–553.97 «Миша рвёт выдуманную квитанцию,»                 the invoice tears in two
  { id: "6.15", from: 2050, to: 2189, name: "ride" },         // 553.97–558.60 «садится на велосипед и дышит полной грудью. Бесплатно.» ★ figurine Миша rides into the sunrise
  { id: "6.16", from: 2189, to: 2365, name: "ask" },          // 558.60–564.45 «Если бы один такой налог всё-таки ввели, то на что: на выдох, на бензобак…» real cyclist at dawn
  { id: "6.17", from: 2365, to: 2483, name: "endCard" },      // 564.45–568.40 «…или на тарелку? Напишите одно слово в комментариях.» end card ВЫДОХ / БЕНЗОБАК / ТАРЕЛКА
];
export const TOTAL = 2483;
/** Shot-local frame of a film time (s) inside shot `name`. */
export const at = (name: string, film: number) => Math.round(film * 30) - FILM_FROM - SHOTS.find((s) => s.name === name)!.from;
