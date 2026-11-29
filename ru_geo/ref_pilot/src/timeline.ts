// Cold open of «Как высоко можно построить?», film time 0.0–31.0 s (STORYBOARD_REF.md shots 0.01–0.19).
// Frames at 30 fps. `from`/`to` are absolute film frames; the narration (vo.mp3) plays from film 0.
export const SHOTS = [
  { id: "0.01", from: 0, to: 66, name: "ropeMacroPullback" },   // 0.0–2.2  «Самое тяжёлое в небоскрёбе…»
  { id: "0.02", from: 66, to: 93, name: "concrete" },            // 2.2–3.1  «…не бетон…»
  { id: "0.03", from: 93, to: 126, name: "crowd" },              // 3.1–4.2  «…и не люди.»
  { id: "0.04", from: 126, to: 165, name: "hoistRopes" },        // 4.2–5.5  «Это верёвка, на которой висит лифт.»
  { id: "0.05", from: 165, to: 207, name: "shaftWord" },         // 5.5–6.9  (word ВЕРЁВКА in the shaft)
  { id: "0.06", from: 207, to: 249, name: "burjUp" },            // 6.9–8.3  «И чем выше башня,…»
  { id: "0.07", from: 249, to: 288, name: "towerGrows" },        // 8.3–9.6  «…тем она тяжелее.»  -> П1
  { id: "0.08", from: 288, to: 330, name: "timurDoors" },        // 9.6–11.0 «Тимур, выдуманный лифтёр,…»
  { id: "0.09", from: 330, to: 372, name: "floorIndicator" },    // 11.0–12.4 «…едет вверх уже третью минуту…»
  { id: "0.10", from: 372, to: 441, name: "glassLift" },         // 12.4–14.7 «…и вдруг…»
  { id: "0.11", from: 441, to: 492, name: "cutaway" },           // 14.7–16.4 «…понимает: однажды верёвка станет…»
  { id: "0.12", from: 492, to: 585, name: "scales" },            // 16.4–19.5 «…тяжелее всего остального.»
  { id: "0.13", from: 585, to: 624, name: "ropeSnap" },          // 19.5–20.8 «Что тогда?»  -> П2 flash
  { id: "0.14", from: 624, to: 696, name: "title" },             // 20.8–23.2 «Башни настоящие.»
  { id: "0.15", from: 696, to: 738, name: "dubai" },             // 23.2–24.6 «Самая высокая стоит в Дубае,…»
  { id: "0.16", from: 738, to: 798, name: "map" },               // 24.6–26.6 «…а в Саудовской Аравии строят ещё выше.»
  { id: "0.17", from: 798, to: 888, name: "ghostTower" },        // 26.6–29.6 «Я выяснил… километр…» + 0.18 «…и дальше.» (one 3D plan)
  { id: "0.19", from: 888, to: 942, name: "crane" },             // 29.6–31.4 (VO «…и дальше» ends at 31.3 s)
] as const;
export const TOTAL = 942;
export const shot = (id: string) => SHOTS.find((s) => s.id === id)!;
export const len = (id: string) => shot(id).to - shot(id).from;
