import type { Shot } from "../../lib/Edit";

// Cold open of «Требовать диплом перестали. А без диплома всё равно не берут» — film 0.00–65.41 s (card «1 БУМАЖНЫЙ ПОТОЛОК» at 65.41).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (no_diploma/pauses.txt, silencedetect −38 dB/0.18 s) or 2–4 frames
// before a word start (no_diploma/words.json, faster-whisper small). Voice starts at 1.10 s; frame 0 already shows the hands on the laptop. NO 3D.
// See no_diploma/SCENE_PLAN.md §3.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 96, name: "laptop" },      // 0.00–3.20  «Вы открываете вакансию мечты.» real: hands on a laptop at night
  { id: "0.02", from: 96, to: 282, name: "ad" },        // 3.20–9.40  «И видите строчку: «Высшее образование обязательно». Диплома у вас нет.» 2D: OUR job ad, key line lights up; ДИПЛОМ chip ✕
  { id: "0.03", from: 282, to: 320, name: "key" },      // 9.40–10.67 «Теперь представьте:» real: a finger presses a key (close-up)
  { id: "0.04", from: 320, to: 380, name: "erase" },    // 10.67–12.67 «эту строчку стёрли.» 2D: the same ad, the line is backspaced on «стёрли»; the ⌫ key presses
  { id: "0.05", from: 380, to: 470, name: "hired" },    // 12.67–15.67 «Те, кого после этого взяли, получали» real: office corridor, people walk in
  { id: "0.06", from: 470, to: 620, name: "cash" },     // 15.67–20.67 «…в среднем примерно на 4 600 долларов в год больше, чем похожие люди без диплома.» real: counting dollars; +4 600 $ В ГОД on «4600»
  { id: "0.07", from: 620, to: 835, name: "two" },      // 20.67–27.83 «Только те устроились туда, где диплом не спрашивали никогда. И разница держалась минимум пять лет.» 2D: two ads, then 5 year ticks
  { id: "0.08", from: 835, to: 915, name: "pages" },    // 27.83–30.50 «Это не мнение блогера. Это новое» real: pages turn; НЕ МНЕНИЕ БЛОГЕРА
  { id: "0.09", from: 915, to: 1115, name: "study" },   // 30.50–37.17 «исследование в одном из журналов «Нэйчер». Почти полмиллиона наймов в США за 10 с лишним лет.» 2D: citation card + counter 446 500
  { id: "0.10", from: 1115, to: 1215, name: "catch" },  // 37.17–40.50 «Но в той же статье есть подвох.» real: office corridor (other trim)
  { id: "0.11", from: 1215, to: 1392, name: "door" },   // 40.50–46.40 «Строчку компании убирали. А вот брать людей без диплома больше почти не стали.» 2D: line erased ✓, the door stays shut
  { id: "0.12", from: 1392, to: 1572, name: "dots" },   // 46.40–52.40 «По всей Америке … меньше одного лишнего человека без диплома на 700 наймов.» 700 dots over a crowd; 1 lit; «1 из 700»
  { id: "0.13", from: 1572, to: 1693, name: "locked" }, // 52.40–56.43 «Почему компании стёрли строчку, но не открыли дверь?» real: a padlocked door
  { id: "0.14", from: 1693, to: 1773, name: "price" },  // 56.43–59.10 «Сколько эта строчка стоит в рублях?» 2D: the line as a strip with a price tag «? ₽»
  { id: "0.15", from: 1773, to: 1894, name: "hands" },  // 59.10–63.13 «И на какую работу без диплома вас не пустят даже с золотыми руками?» real: a carpenter's hands
  { id: "0.16", from: 1894, to: 1962, name: "title", out: "flash" }, // 63.13–65.40 (no voice) title over a blurred crowd → П2 flash into the ch.1 card
];
export const TOTAL = 1962;
