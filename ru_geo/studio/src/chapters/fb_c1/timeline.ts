import type { Shot } from "../../lib/Edit";

// Chapter 1 «ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА» — film 57.67–131.65 s (FILM_FROM 1730, TOTAL 2220). Local frame = round(film s × 30) − 1730.
// Cuts sit in voice pauses (friend_breakup/pauses.txt) or 2–4 frames before a word start (words.json). NO 3D (DepthPhoto 2.5D only).
export const FILM_FROM = 1730;
export const SHOTS: Shot[] = [
  { id: "1.01", from: 0, to: 30, name: "card" },              // 57.67–58.67 chapter card over blurred moving-in boxes
  { id: "1.02", from: 30, to: 103, name: "boxes" },           // 58.67–61.10 «Осенью две тысячи двадцать второго года» real: boxes in an empty room, Tag ОСЕНЬ 2022
  { id: "1.03", from: 103, to: 229, name: "hallway" },        // 61.10–65.30 «в три общежития … заехали новые студенты.» dorm corridor, 3 ОБЩЕЖИТИЯ
  { id: "1.04", from: 229, to: 370, name: "dorm" },           // 65.30–70.00 «Сто девяносто шесть … живой сетью» 2.5D facade, lit windows → nodes, Counter 196
  { id: "1.05", from: 370, to: 523, name: "young" },          // 70.00–75.10 «в среднем по восемнадцать лет … начинала складываться» sparse SP1 network, 18 лет
  { id: "1.06", from: 523, to: 736, name: "fast" },           // 75.10–82.20 «Первый курс … как в ускоренной съёмке» sped-up park, threads flicker on/off
  { id: "1.07", from: 736, to: 897, name: "survey" },         // 82.20–87.57 «Шесть раз, с октября по май … кто ему друг» laptop + month strip, 6 marks
  { id: "1.08", from: 897, to: 1023, name: "friends" },       // 87.57–91.77 «Другом считался тот, с кем вам нравится проводить свободное время» 2.5D friends from behind
  { id: "1.09", from: 1023, to: 1045, name: "lunch" },        // 91.77–92.50 «Обед,»
  { id: "1.10", from: 1045, to: 1066, name: "cinema" },       // 92.50–93.20 «кино,»
  { id: "1.11", from: 1066, to: 1108, name: "evening" },      // 93.20–94.60 «вечер в комнате.»
  { id: "1.12", from: 1108, to: 1354, name: "oneway" },       // 94.60–102.80 «Засчитывалась только взаимная … в подсчёт не шла.» SILHOUETTES 1/3, one-way arrow, НЕ ЗАСЧИТАНО
  { id: "1.13", from: 1354, to: 1701, name: "network" },      // 102.80–114.37 «В декабре … 600 … к маю почти 200 … около 150. Сеть дышит,» SP1: 591 → −181 / +151
  { id: "1.14", from: 1701, to: 1792, name: "string" },       // 114.37–117.40 «одни нитки рвутся, другие натягиваются.» real: a taut string in a hand
  { id: "1.15", from: 1792, to: 1894, name: "window" },       // 117.40–120.80 «Вопрос в том, можно ли заметить это заранее?» silhouettes at a window, a ghost thread
  { id: "1.16", from: 1894, to: 2220, name: "subscribe", out: "flash" }, // 120.80–131.65 «Кстати … мы вас уже отметили … будет взаимно.» SP3 gag → flash
];
export const TOTAL = 2220;
