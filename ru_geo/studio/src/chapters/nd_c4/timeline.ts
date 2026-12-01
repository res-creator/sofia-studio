import type { Shot } from "../../lib/Edit";

// Chapter 4 «ОДИН ИЗ СЕМИСОТ» — film 287.64–374.41 s (FILM_FROM 8629, TOTAL 2603; card «5 А В РОССИИ?» at 374.41). Builder B.
// Cuts sit in voice pauses (no_diploma/pauses.txt) or 2–4 frames before a word (words.json). Local frame = film frame − 8629. Voice starts at
// 288.69 (local 32; ASR «Вот@288.28» is early). NO 3D, no twin figures. See no_diploma/SCENE_PLAN.md §4 ch.4.
export const FILM_FROM = 8629;
export const SHOTS: Shot[] = [
  { id: "4.00", from: 0, to: 30, name: "card" },          // 287.64–288.64 card «4 ОДИН ИЗ СЕМИСОТ» over the office tower (blurred)
  { id: "4.01", from: 30, to: 78, name: "room" },         // 288.64–290.24 «Вот он, подвох.» real: a meeting room, people from behind/out of focus
  { id: "4.02", from: 78, to: 296, name: "plus1" },       // 290.24–297.50 «Там, где строчку убрали … один человек без диплома на сотню.» 100 dots, ONE turns green; «+1 на 100»
  { id: "4.03", from: 296, to: 378, name: "crowd" },      // 297.50–300.24 «А по всей стране вышло ещё скромнее.» real: a crowd walking down a long passage
  { id: "4.04", from: 378, to: 718, name: "harvard" },    // 300.24–311.57 «Гарвардская школа бизнеса … меньше одного из семисот.» citation card → 700 dots over the crowd, «1 из 700»
  { id: "4.05", from: 718, to: 1036, name: "wall" },      // 311.57–322.17 «Это не спор двух цифр. … Поэтому на всю страну так мало.» SP12 pull-back: 1 tile of 100 → wall of 100 jobs, 3–4 lit
  { id: "4.06", from: 1036, to: 1080, name: "towers" },   // 322.17–323.64 «Компании разделились.» real: an office tower from below
  { id: "4.07", from: 1080, to: 1180, name: "blocks" },   // 323.64–326.97 «Чуть больше трети правда стала брать людей без диплома.» 3 company blocks, first green «37 %»
  { id: "4.08", from: 1180, to: 1272, name: "typing" },   // 326.97–330.04 «Почти половина поменяла только текст объявления.» real: fingers typing; «45 %»
  { id: "4.09", from: 1272, to: 1553, name: "rewrite" },  // 330.04–339.40 «Диплом больше не требуется. Но очень приветствуется. А … каждая пятая … даже реже, чем раньше.» ad rewrite → «18 %»
  { id: "4.10", from: 1553, to: 1584, name: "why" },      // 339.40–340.44 «Почему так?» real: the meeting room (other trim)
  { id: "4.11", from: 1584, to: 1712, name: "head" },     // 340.44–344.71 «Строчку удалили, а привычки тех, кто нанимает, остались.» SP14: the strip is erased, the line stays in a head outline
  { id: "4.12", from: 1712, to: 1826, name: "early" },    // 344.71–348.51 «В ранней версии статьи учёные нашли и намёки похуже.» real: an office canteen, out of focus
  { id: "4.13", from: 1826, to: 1964, name: "lunch" },    // 348.51–353.11 «Давние сотрудники встречали новичков без диплома не слишком тепло.» real: hands at a lunch table
  { id: "4.14", from: 1964, to: 2061, name: "shake" },    // 353.11–356.34 «А тем, кого всё-таки взяли, это пошло на пользу.» real: a handshake (hands only)
  { id: "4.15", from: 2061, to: 2209, name: "plus25" },   // 356.34–361.27 «В среднем … на четверть больше, чем на своей прошлой работе.» real: hands writing at a desk; «+25 %»
  { id: "4.16", from: 2209, to: 2340, name: "self" },     // 361.27–365.64 «Это другой подсчёт: не с двойником, а с самим собой вчерашним.» chips ВЫ ВЧЕРА → ВЫ СЕГОДНЯ (no twin figures)
  { id: "4.17", from: 2340, to: 2424, name: "finish" },   // 365.64–368.44 «А в компаниях, которые довели дело до конца,» real: the canteen (other trim)
  { id: "4.18", from: 2424, to: 2603, name: "stayed", out: "flash" }, // 368.44–374.40 «…такие люди ещё и реже уходили, чем коллеги с дипломом.» 58 % / 48 % dot groups → П2 flash
];
export const TOTAL = 2603;
