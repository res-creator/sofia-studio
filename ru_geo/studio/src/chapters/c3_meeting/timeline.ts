import type { Shot } from "../../lib/Edit";

// «ВСТРЕЧА» — film 192.77–230.73 s (card «3 ВСТРЕЧА» at 192.76; «4 ОКНО» starts at 230.74). 30 fps, local frame = film·30 − 5783.
// Voice pauses (silencedetect −38 dB on vo_clone/vo.mp3, film s): 192.00–193.82 | 195.19–195.47 | 196.13–196.69 | 199.08–199.49 |
// 202.37–202.62 | 206.49–206.96 | 209.35–209.48 | 211.69–212.45 | 214.70–214.93 | 216.51–216.69 | 218.18–218.48 | 219.68–219.90 |
// 220.85–221.07 | 221.77–222.17 | 224.80–225.07 | 227.28–227.48 | 228.42–231.79 (end of chapter).
// Set pieces: SP8 «Та, кто не бежит» (egg, calendar, jar → heap, the gathering) → SP9 «Фотофиниш» (tape on the membrane,
// shell changes, photo-finish «2», the race again) → subscribe beat → the stopwatch that opens «ОКНО».
export const FILM_FROM = 5783;
export const SHOTS: Shot[] = [
  { id: "3.01", from: 0, to: 109, name: "eggWaits" },        // 192.77–196.40 card «3 ВСТРЕЧА» → rack focus: «Яйцеклетка не бежит, она ждёт.»
  { id: "3.02", from: 109, to: 196, name: "calendarOne" },   // 196.40–199.30 «Обычно за месяц созревает одна.»          paper calendar, one day circled
  { id: "3.03", from: 196, to: 418, name: "jarHeap" },       // 199.30–206.70 «За всю жизнь … в тысячи раз больше.»      jar of a few hundred → pull-back to the heap
  { id: "3.04", from: 418, to: 580, name: "gathering" },     // 206.70–212.10 «Вокруг неё собираются десятки … только один.»
  { id: "3.05", from: 580, to: 661, name: "tape" },          // 212.10–214.80 «Головка победителя сливается с клеткой,»  finish tape on the membrane breaks
  { id: "3.06", from: 661, to: 767, name: "shellCloses" },   // 214.80–218.33 «оболочка тут же меняется, и остальные опаздывают.»
  { id: "3.07", from: 767, to: 811, name: "photoFinish" },   // 218.33–219.79 «Гоша пришёл вторым.»
  { id: "3.08", from: 811, to: 875, name: "steps" },         // 219.79–221.92 «Миллионы шагов, и ничего.»
  { id: "3.09", from: 875, to: 965, name: "subscribe" },     // 221.92–224.94 «Подпишитесь, если вам тоже было его жалко:»
  { id: "3.10", from: 965, to: 1139, name: "notSpeed", out: "flash" }, // 224.94–230.73 «дальше про то, чего ему не хватило, и это не скорость.» + silence
];
export const TOTAL = 1139;
