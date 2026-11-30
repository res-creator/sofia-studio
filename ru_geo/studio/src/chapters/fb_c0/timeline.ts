import type { Shot } from "../../lib/Edit";

// Cold open of «Что если вы видите чужую дружбу лучше, чем свою?» — film 0.00–57.67 s (card «1 ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА» at 57.67).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (friend_breakup/pauses.txt, silencedetect −38 dB/0.18 s) or just
// before word starts (friend_breakup/words.json, faster-whisper small). NO 3D in this chapter. See friend_breakup/SCENE_PLAN.md §ХОЛОДНЫЙ СТАРТ.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 186, name: "pair" },         // 0.00–6.20  «Вы ошиблись. Решили, что двое знакомых дружат, а они пока едва здороваются.» real pair from behind + ghost thread «ДРУЖАТ?»
  { id: "0.02", from: 186, to: 356, name: "crowdNet" },   // 6.20–11.87 «Но в одном эксперименте такие ошибки потом сбывались почти в три раза чаще обычного.» network pinned on a real crowd; ghosts turn green, × 2,8
  { id: "0.03", from: 356, to: 474, name: "pairs" },      // 11.87–15.80 «Редко, примерно семь пар из ста. Но всё-таки сбывались.» 2D: 100 pairs, 7 turn green
  { id: "0.04", from: 474, to: 584, name: "window" },     // 15.80–19.47 «Чужую дружбу мы, похоже, иногда видим наперёд.» real: looking out of a window; ghost threads drawn «ahead»
  { id: "0.05", from: 584, to: 748, name: "rain" },       // 19.47–24.93 «А свою? Свою, судя по другим опытам, видим хуже, чем думаем.» rain on a window; the «ВЫ» node, its threads blur
  { id: "0.06", from: 748, to: 926, name: "study" },      // 24.93–30.87 «Это свежая работа … университета Брауна, она вышла в конце ноября.» autumn alley + citation card
  { id: "0.07", from: 926, to: 1182, name: "network" },   // 30.87–39.40 «Весь учебный год … почти двухсот первокурсников. Почти каждая третья дружба … до мая.» SET PIECE SP1: 196 nodes, 3 dorms, 1/3 threads snap
  { id: "0.08", from: 1182, to: 1360, name: "harder" },   // 39.40–45.33 «И предсказать распад … гораздо труднее, чем появление новой.» crowd (other trim): green ghosts certain, coral threads flicker
  { id: "0.09", from: 1360, to: 1668, name: "checklist" },// 45.33–55.60 «А в конце будет простая самопроверка … глазами этих исследований.» notebook + self-check card, ПРОГНОЗ / ГАДАНИЕ struck
  { id: "0.10", from: 1668, to: 1730, name: "title", out: "flash" }, // 55.60–57.67 (no voice) title over a city view → П2 flash into ch.1 card
];
export const TOTAL = 1730;
