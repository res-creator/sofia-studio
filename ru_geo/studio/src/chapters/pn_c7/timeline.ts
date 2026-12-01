import type { Shot } from "../../lib/Edit";

// Chapter 7 «ВЫ В ЭТОМ КАДРЕ» — film 489.47–585.14 s (FILM_FROM 14684, TOTAL 2870 → the film ends at frame 17554). Builder B.
// The film's ONLY music pause 547.27–559.81 sits inside 7.09 «hands»: no voice, NO text, slow push on the hands, one soft cross-fade.
// Babies: only an already-born baby's hand (photos). The finale answers the c0 «Ages» layout (7.05). NO 3D. Local = round(s × 30) − 14684.
export const FILM_FROM = 14684;
export const SHOTS: Shot[] = [
  { id: "7.00", from: 0, to: 30, name: "card" },         // 489.47–490.45 card «7 ВЫ В ЭТОМ КАДРЕ» over the frozen crowd (blurred)
  { id: "7.01", from: 30, to: 190, name: "cake" },       // 490.45–495.80 «Вернёмся вниз. Сегодня день рождения примерно у 23 миллионов человек.» photo: candles; «≈ 23 млн»
  { id: "7.02", from: 190, to: 430, name: "born" },      // 495.80–503.80 «А пока идёт это видео, родятся больше 2000 человек. Наш стоп-кадр устарел…» counter > 2 000; the stop clock RUNS again
  { id: "7.03", from: 430, to: 604, name: "baby" },      // 503.80–509.60 «За последние сутки на Земле родились около 363 тысяч человек.» photo: a baby's hand holds a finger; «≈ 363 тыс.»
  { id: "7.04", from: 604, to: 702, name: "younger" },   // 509.60–512.85 «Все они в нашем стоп-кадре младше одного дня.» photo: tiny fingers
  { id: "7.05", from: 702, to: 943, name: "births" },    // 512.85–520.90 «Больше чем каждый шестой … в Индии. Следом … Китай и Нигерия, … а потом Пакистан.» map: gold births
  { id: "7.06", from: 943, to: 1292, name: "ages" },     // 520.90–532.55 «А теперь обещанный вопрос. … около 670 тысяч. Это почти вдвое больше, чем тех, кому меньше одного дня.» c0 Ages answered
  { id: "7.07", from: 1292, to: 1405, name: "lux" },     // 532.55–536.30 «Столетних на Земле уже почти целый Люксембург.» real old hands; «≈ ЛЮКСЕМБУРГ»
  { id: "7.08", from: 1405, to: 1531, name: "breath" },  // 536.30–540.50 «В одном и том же полдне кто-то делает первый вдох,» photo: baby fingers (other crop)
  { id: "7.09", from: 1531, to: 1615, name: "hundred" }, // 540.50–543.30 «а кто-то отмечает сто первый день рождения.» real old hands (other trim)
  { id: "7.10", from: 1615, to: 2108, name: "hands" },   // 543.30–559.75 «Между ними целая жизнь, и все мы где-то на этой линии.» + MUSIC PAUSE: old & young hands, gold line, no text
  { id: "7.11", from: 2108, to: 2332, name: "recap" },   // 559.75–567.20 «Почти миллиард спит. Десять смотрят сверху. И никто из 8 миллиардов не знает…» night city / orbit / frozen crowd
  { id: "7.12", from: 2332, to: 2506, name: "you" },     // 567.20–573.00 «Кроме вас. Вы тоже в этом кадре: один из тех, кто не спит, а смотрит в экран.» real: a hand over a glowing phone in the dark
  { id: "7.13", from: 2506, to: 2870, name: "final" },   // 573.00–585.14 «А где вы в этом кадре? … спите, летите, едете в метро, работаете или сидите за партой? Напишите свой город и одно слово.» SP20
];
export const TOTAL = 2870;
