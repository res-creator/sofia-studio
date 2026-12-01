import type { Shot } from "../../lib/Edit";

// Chapter 1 «КТО СПИТ» — film 53.91–156.20 s (FILM_FROM 1617, TOTAL 3069). Local = round(film s × 30) − 1617.
// Cuts sit in voice pauses (people_now/pauses.txt) or 2–4 frames before a word start (people_now/words.json). NO 3D.
// SP1 city clocks (1.01), SP2 ≈ 1 млрд / 11–14 % / 1 из 8 (1.05), SP3 97 из 100 (1.06), SP4 8,3 млрд bar (1.08), SP5 the clock to 01:00 / 15:30
// (1.10, 1.12), SP6 the night runs (1.14), SP7 subscribe on the day side (1.16). See people_now/SCENE_PLAN.md §4.
export const FILM_FROM = 1617;
export const SHOTS: Shot[] = [
  { id: "1.00", from: 0, to: 30, name: "card" },            // 53.90–54.90 card «1 КТО СПИТ» over the blurred night map
  { id: "1.01", from: 30, to: 300, name: "clocks" },        // 54.90–63.90 «В Москве полдень, в Лондоне девять утра. А в Нью-Йорке … в Сан-Паулу шесть утра.» SP1
  { id: "1.02", from: 300, to: 435, name: "zones" },        // 63.90–68.40 «Мы взяли каждую страну, её часовой пояс и обычный сон:» 24 zone bands + 3 chips
  { id: "1.03", from: 435, to: 605, name: "window" },       // 68.40–74.07 «взрослые ложатся около одиннадцати и спят часов семь-восемь, дети дольше.» real: night towers; 23:00 clock
  { id: "1.04", from: 605, to: 727, name: "model" },        // 74.07–78.13 «Модель упрощённая, без ночных смен и дневного сна.» real: a plant at night; two struck chips
  { id: "1.05", from: 727, to: 990, name: "billion" },      // 78.13–86.90 «Вышло, что спит около миллиарда … примерно каждый восьмой.» SP2 dots → ≈ 1 млрд → 1 из 8
  { id: "1.06", from: 990, to: 1165, name: "americas" },    // 86.90–92.73 «И почти все они, девяносто семь человек из ста, в Северной и Южной Америке.» SP3
  { id: "1.07", from: 1165, to: 1272, name: "crowd" },      // 92.73–96.30 «Почему так мало? Всё решает, где живут люди.» real: a dense crossing from above
  { id: "1.08", from: 1272, to: 1612, name: "continents" }, // 96.30–107.63 «В обеих Америках чуть больше миллиарда … у неё сейчас день или вечер.» SP4
  { id: "1.09", from: 1612, to: 1790, name: "russia" },     // 107.63–113.57 «В России спать пока рано: в Калининграде 11 утра, на Камчатке 9 вечера.» real: a peak at dusk + 2 clocks
  { id: "1.10", from: 1790, to: 2132, name: "shift" },      // 113.57–124.97 «Но стоит сдвинуть стрелку … ночь накрывает Индию и Китай.» SP5 → 01:00, 7 из 10
  { id: "1.11", from: 2132, to: 2190, name: "afternoon" },  // 124.97–126.90 «А около трёх-четырёх часов дня» real: an afternoon street
  { id: "1.12", from: 2190, to: 2345, name: "fifteen" },    // 126.90–132.07 «по Москве почти никто не спит, только один человек из пятнадцати.» SP5 → 15:30, 1 из 15
  { id: "1.13", from: 2345, to: 2453, name: "timelapse" },  // 132.07–135.67 «В среднем за сутки, конечно, выходит та самая треть.» real: a city day → night timelapse
  { id: "1.14", from: 2453, to: 2745, name: "runs" },       // 135.67–145.40 «Мы ведь и заложили … бежит вокруг неё вместе с ночью.» SP6 the night runs 24 h
  { id: "1.15", from: 2745, to: 2852, name: "citynight" },  // 145.40–148.97 «В нашем стоп-кадре почти миллиард человек спит,» real: a December town at night from above
  { id: "1.16", from: 2852, to: 3069, name: "subscribe", out: "flash" }, // 148.97–156.20 «и при всём желании не может подписаться на канал. У вас такой отговорки нет.» SP7 → П2 flash
];
export const TOTAL = 3069;
