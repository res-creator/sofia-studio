import type { Shot } from "../../lib/Edit";

// Cold open of «Что если бы к врачу вас водил наёмный «внук»?» — film 0.00–66.00 s (card «1 ГОРОД-БОЛЬНИЦА» at 66.0).
// 30 fps, local = film (FILM_FROM 0). Cuts on real voice pauses (hired_grandchild/pauses.txt, silencedetect −38 dB) and
// faster-whisper word starts (hired_grandchild/words.json). See hired_grandchild/SCENE_PLAN.md.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 93, name: "phoneOrder" },      // 0.00–3.10  «Эту девушку наняли за деньги.»          real hands + our order card, ОПЛАЧЕНО
  { id: "0.02", from: 93, to: 212, name: "feetTimer" },     // 3.10–7.07  «…два часа побыть чужой внучкой.»          feet on pavement, 2:00:00 timer, ВНУЧКА in scene
  { id: "0.03", from: 212, to: 300, name: "hospitalAerial" }, // 7.07–10.0 «Семь тридцать утра, вход в огромную больницу.» drone, silver 07:30, tracked pin
  { id: "0.04", from: 300, to: 369, name: "eldersPark" },   // 10.0–12.3  «Рядом бабушка с пакетом бумаг.»           tracked КЛИЕНТКА
  { id: "0.05", from: 369, to: 486, name: "idCards" },      // 12.3–16.2  «Они не родственники. Эту сцену мы сочинили.» persona cards on the desk, stamps
  { id: "0.06", from: 486, to: 593, name: "shanghaiWord" }, // 16.2–19.77 «А вот работа настоящая. В Китае это профессия,» ПРОФЕССИЯ behind the towers
  { id: "0.07", from: 593, to: 846, name: "standardDoc" },  // 19.77–28.2 «с 1 ноября 2026 … стандарт. Он рекомендательный, это не закон.» 3D desk
  { id: "0.08", from: 846, to: 932, name: "hallTop" },      // 28.2–31.07 «Официально это «сопровождающий к врачу»,»
  { id: "0.09", from: 932, to: 1098, name: "glyphs" },      // 31.07–36.6 «по-китайски «пэйчжэньши». А «внук по вызову» наше прозвище…»
  { id: "0.10", from: 1098, to: 1211, name: "office" },     // 36.6–40.37 «Если вы хоть раз отпрашивались с работы, чтобы отвести маму в»
  { id: "0.11", from: 1211, to: 1353, name: "talon" },      // 40.37–45.1 «поликлинику, вы уже понимаете, зачем такая профессия нужна.»
  { id: "0.12", from: 1353, to: 1530, name: "roles" },      // 45.1–51.0  «Сегодня у вас две роли. Сначала вас ведут. Потом ведёте вы.»
  { id: "0.13", from: 1530, to: 1626, name: "nightTrain" }, // 51.0–54.2  «А может, вы и есть тот далёкий сын.»
  { id: "0.14", from: 1626, to: 1746, name: "unTeaser" },   // 54.2–58.2  «В конце я назову одно число из прогноза ООН.»
  { id: "0.15", from: 1746, to: 1821, name: "carer" },      // 58.2–60.7  «Оно отвечает на неудобный вопрос:»
  { id: "0.16", from: 1821, to: 1912, name: "wheelchair" }, // 60.7–63.73 «кто поведёт к врачу вас, лет через тридцать.»
  { id: "0.17", from: 1912, to: 1980, name: "title", out: "flash" }, // 63.73–66.0 (no voice) episode title over the hospital → П2
];
export const TOTAL = 1980;
