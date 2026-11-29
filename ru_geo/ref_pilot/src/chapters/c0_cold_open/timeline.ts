import type { Shot } from "../../lib/Edit";

// Cold open of «Как высоко можно построить?» — STORYBOARD_REF.md shots 0.01–0.30, film time 0.0–54.1 s.
// Frames at 30 fps, local to the chapter (FILM_FROM = film frame of local 0).
// Cuts are aligned to the real pauses in vo.mp3 (ffmpeg silencedetect), which run ~0.3 s later than film.json captions.
// Change vs storyboard order: 0.19 (crane) now sits on «Я выяснил, что на самом деле не даёт…» so that the 3D «1 км»
// lands exactly on the word «километр» and «и дальше» gets the bracket-stretch beat (narration order unchanged).
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 75, name: "ropeMacroPullback" },  // 0.00–2.50 «Самое тяжёлое в небоскрёбе…»
  { id: "0.02", from: 75, to: 102, name: "concrete" },          // 2.50–3.40 «…не бетон…»
  { id: "0.03", from: 102, to: 138, name: "crowd" },            // 3.40–4.60 «…и не люди.»
  { id: "0.04", from: 138, to: 170, name: "hoistRopes" },       // 4.60–5.67 «Это верёвка,…»
  { id: "0.05", from: 170, to: 216, name: "shaftWord" },        // 5.67–7.20 «…на которой висит лифт.» + ВЕРЁВКА
  { id: "0.06", from: 216, to: 262, name: "burjUp" },           // 7.20–8.73 «И чем выше башня,…»
  { id: "0.07", from: 262, to: 298, name: "towerGrows", out: "pixel" }, // 8.73–9.93 «…тем она тяжелее.» → П1
  { id: "0.08", from: 298, to: 360, name: "timurDoors" },       // 9.93–12.00 «Тимур, выдуманный лифтёр,…»
  { id: "0.09", from: 360, to: 414, name: "floorIndicator" },   // 12.00–13.80 «…едет вверх уже третью минуту…»
  { id: "0.10", from: 414, to: 438, name: "glassLift" },        // 13.80–14.60 «…и вдруг…»
  { id: "0.11", from: 438, to: 480, name: "cutaway" },          // 14.60–16.00 «…понимает: однажды верёвка станет…»
  { id: "0.12", from: 480, to: 579, name: "scales" },           // 16.00–19.30 «…тяжелее всего остального.»
  { id: "0.13", from: 579, to: 625, name: "ropeSnap", out: "flash" }, // 19.30–20.83 «Что тогда?» → П2
  { id: "0.14", from: 625, to: 675, name: "title" },            // 20.83–22.50 «Башни настоящие.»
  { id: "0.15", from: 675, to: 735, name: "dubai" },            // 22.50–24.50 «Самая высокая стоит в Дубае,…»
  { id: "0.16", from: 735, to: 819, name: "map" },              // 24.50–27.30 «…а в Саудовской Аравии строят ещё выше.»
  { id: "0.19", from: 819, to: 870, name: "crane" },            // 27.30–29.00 «Я выяснил, что на самом деле не даёт…»
  { id: "0.17", from: 870, to: 945, name: "ghostTower" },       // 29.00–31.50 «…построить километр» + 0.18 «…и дальше.»
  // second half (agent A). Voice pauses: 31.28–31.72, 33.05, 35.93–36.19, 37.14, 38.72–39.49, 41.08–41.28, 43.79–44.17, 48.15–48.53, 49.91–50.15, 50.82–54.19
  { id: "0.20", from: 945, to: 1000, name: "tensile" },          // 31.50–33.33 «Через две минуты покажу,…»
  { id: "0.21", from: 1000, to: 1080, name: "ropeCounter" },     // 33.33–36.00 «…на какой длине сталь рвётся под собственным весом,…»
  { id: "0.22", from: 1080, to: 1117, name: "dubaiDusk" },       // 36.00–37.23 «…а главный ответ…»
  { id: "0.23", from: 1117, to: 1184, name: "question" },        // 37.23–39.47 «…будет в самом конце.»
  { id: "0.24", from: 1184, to: 1238, name: "ropesCheck" },      // 39.47–41.27 «Сначала проверим верёвку.»
  { id: "0.25", from: 1238, to: 1300, name: "atriumHalf" },      // 41.27–43.33 «Тимур как раз проезжает половину пути,…»
  { id: "0.26", from: 1300, to: 1372, name: "halfway" },         // 43.33–45.73 «…и у каждого лифтёра есть…»
  { id: "0.27", from: 1372, to: 1450, name: "machine" },         // 45.73–48.33 «…на этот счёт неприятная арифметика.»
  { id: "0.28", from: 1450, to: 1530, name: "formula", out: "flash" }, // 48.33–51.00 «Посчитаем её вместе, на пальцах.» (0.28+0.29 merged) → П2
  { id: "0.30", from: 1530, to: 1623, name: "card1" },           // 51.00–54.10 Г7 «1 ТРОС»
];
export const TOTAL = 1623;
