import type { Shot } from "../../lib/Edit";

// Chapter 2 «ОШИБКИ, КОТОРЫЕ СБЫВАЮТСЯ» — film 131.65–245.72 s (FILM_FROM 3950, TOTAL 3422). Local = round(film s × 30) − 3950.
// Cuts in voice pauses (pauses.txt) or 2–4 frames before word starts (words.json). NO 3D (one DepthPhoto 2.5D shot).
export const FILM_FROM = 3950;
export const SHOTS: Shot[] = [
  { id: "2.01", from: 0, to: 30, name: "card" },           // 131.65–132.65 card (bg: the network world, blurred)
  { id: "2.02", from: 30, to: 85, name: "class" },         // 132.65–134.50 «Теперь главный опыт.» students writing (profiles, in passing)
  { id: "2.03", from: 85, to: 225, name: "observers" },    // 134.50–139.17 «В ноябре сотня студентов … не про себя, а про других.» 100 observer nodes
  { id: "2.04", from: 225, to: 382, name: "question" },    // 139.17–144.40 «Им показывали пары однокурсников … эти двое дружат?» park walkers + ДРУЗЬЯ? card
  { id: "2.05", from: 382, to: 515, name: "noise" },       // 144.40–148.83 «Ошибались примерно в каждой седьмой паре. Казалось бы, это просто шум,» 1 из 7 → static
  { id: "2.06", from: 515, to: 639, name: "check" },       // 148.83–152.97 «но учёные сверили ответы с тем, что случилось дальше.» hands writing + НОЯ → МАЙ strip
  { id: "2.07", from: 639, to: 840, name: "cameTrue" },    // 152.97–159.67 «Если студент видел дружбу … почти в три раза чаще.» network on a real plaza, ghosts turn green, × 2,8
  { id: "2.08", from: 840, to: 1072, name: "grids" },      // 159.67–167.40 «Примерно семь пар из ста против двух … остались ошибками.» two pair grids; 93 go grey
  { id: "2.09", from: 1072, to: 1162, name: "observer" },  // 167.40–170.40 «Представьте наблюдателя у окна общежития.» silhouettes at a window
  { id: "2.10", from: 1162, to: 1308, name: "courtyard" }, // 170.40–175.27 «Он видит, кто с кем идёт на обед, и дорисовывает остальное.» SP4 2.5D from above + ghosts
  { id: "2.11", from: 1308, to: 1519, name: "best" },      // 175.27–182.30 «У лучших 10 % … в 14 раз чаще обычного.» SP5 observer grid, top 10 glow, ≈ × 14
  { id: "2.12", from: 1519, to: 1738, name: "bestTrue" },  // 182.30–189.60 «Подружились больше трети … почти две трети догадок не сбылись.» ghosts on a plaza: > 1/3 green, ≈ 2/3 fade
  { id: "2.13", from: 1738, to: 2068, name: "paths" },     // 189.60–200.60 «Почему так? Компьютерная модель … через друга друга и общую компанию.» SP6 aerial paths → threads
  { id: "2.14", from: 2068, to: 2221, name: "direct" },    // 200.60–205.70 «Если двоих уже связывает много дорожек, скоро может появиться и прямая.» detours light, direct turns green
  { id: "2.15", from: 2221, to: 2287, name: "weaker" },    // 205.70–207.90 «С распадом сигнал слабее.» dusk crowd, coral threads flicker
  { id: "2.16", from: 2287, to: 2520, name: "bars" },      // 207.90–215.67 «Дружбы, которых … не замечали … 31 … замеченные в 25.» SP7 bars
  { id: "2.17", from: 2520, to: 2736, name: "similar" },   // 215.67–222.87 «А когда учёные учли, насколько двое похожи … по полу, происхождению и этажу общежития,» chips
  { id: "2.18", from: 2736, to: 2803, name: "stamp" },     // 222.87–225.10 «разница перестала быть надёжной.» bars + «≈» stamp
  { id: "2.19", from: 2803, to: 2923, name: "pathsGrey" }, // 225.10–229.10 «И объяснение с окольными дорожками для распада не сработало.» paths again, threads go grey
  { id: "2.20", from: 2923, to: 3121, name: "center" },    // 229.10–235.70 «Тем, кто уже был в центре сети … закрепиться там ещё сильнее.» SP1: central node grows
  { id: "2.21", from: 3121, to: 3210, name: "link" },      // 235.70–238.67 «Почему, неизвестно, это лишь связь.» feet on a street + СВЯЗЬ, НЕ ПРИЧИНА
  { id: "2.22", from: 3210, to: 3318, name: "others" },    // 238.67–242.27 «Итак, про чужие пары они иногда угадывали.» dusk crowd + ghosts
  { id: "2.23", from: 3318, to: 3422, name: "you", out: "flash" }, // 242.27–245.72 «А про себя?» the camera turns to ONE edge node «ВЫ» → flash
];
export const TOTAL = 3422;
