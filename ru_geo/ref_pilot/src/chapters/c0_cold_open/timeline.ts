import type { Shot } from "../../lib/Edit";

// Cold open of «Как высоко можно построить?» — STORYBOARD_REF.md shots 0.01–0.19, film time 0.0–31.5 s.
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
];
export const TOTAL = 945;
