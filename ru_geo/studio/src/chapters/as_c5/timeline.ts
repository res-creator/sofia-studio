import type { Shot } from "../../lib/Edit";

// Chapter 5 «КОСТЫЛЬ» of «Что если бы вместо стипендии вам платили нейросетью?» — film 359.91–465.55 s (FILM_FROM 10797, TOTAL 3169).
// Local = round(film s × 30) − 10797. Cuts sit in voice pauses (ai_stipend/pauses.txt) or 2–4 frames before a word (words.json). NO 3D.
export const FILM_FROM = 10797;
export const SHOTS: Shot[] = [
  { id: "5.01", from: 0, to: 30, name: "card" },          // 359.91–360.91 card «5 КОСТЫЛЬ» over blurred test bars
  { id: "5.02", from: 30, to: 132, name: "lecture" },     // 360.91–364.30 «В России нейросети в учёбе уже обычное дело.» lecture seats from behind
  { id: "5.03", from: 132, to: 325, name: "survey" },     // 364.30–370.73 «Экономисты … ВШЭ опросили больше 500 студентов из разных городов.» typing + citation card
  { id: "5.04", from: 325, to: 476, name: "nine" },       // 370.73–375.77 «Почти 9 из 10 пишут с нейросетью работы или ответы на экзаменах.» 2D: 10 people, 9 light, ≈ 89 %
  { id: "5.05", from: 476, to: 582, name: "notAll" },     // 375.77–379.30 «Опрос не по всей стране, но картина ясная.» hands typing + tag
  { id: "5.06", from: 582, to: 684, name: "board" },      // 379.30–382.70 «Учит ли это чему-нибудь? Вот обещанный эксперимент.» whiteboard hand
  { id: "5.07", from: 684, to: 858, name: "turkey" },     // 382.70–388.50 «В Турции почти тысяче старшеклассников … дали чат-бота.» whiteboard (2nd trim) + citation card
  { id: "5.08", from: 858, to: 1119, name: "twoBots" },   // 388.50–397.20 «Одним обычного … Другим настроенного как репетитор …» SP11: two of OUR chat windows over a desk
  { id: "5.09", from: 1119, to: 1302, name: "bars48" },   // 397.20–403.30 «На тренировках с обычным ботом … на 48 % лучше группы без бота.» 2D bars
  { id: "5.10", from: 1302, to: 1385, name: "testPaper" },// 403.30–406.07 «Потом бота забрали и дали контрольную.» hands with a test sheet
  { id: "5.11", from: 1385, to: 1536, name: "sink" },     // 406.07–411.10 «Эта группа написала на 17 % хуже …» the bar sinks crimson: +48 % → −17 %
  { id: "5.12", from: 1536, to: 1689, name: "crutch" },   // 411.10–416.20 «Учёные назвали это костылём: пока он есть, вы идёте быстро.» knee in pain + drawn crutch
  { id: "5.13", from: 1689, to: 1809, name: "walk" },     // 416.20–420.20 «Убрали, и оказалось, что ходить вы не научились.» feet in the dark, the crutch falls
  { id: "5.14", from: 1809, to: 2043, name: "tutor" },    // 420.20–428.00 «А группа с ботом-репетитором … так же, как без бота.» 2D bars +127 % → 0
  { id: "5.15", from: 2043, to: 2121, name: "noMiracle" },// 428.00–430.60 «Не навредил, но и чуда не случилось.» student at a laptop, far
  { id: "5.16", from: 2121, to: 2253, name: "mit" },      // 430.60–435.00 «Ещё один опыт, в Массачусетском технологическом институте.» hands typing + citation card
  { id: "5.17", from: 2253, to: 2415, name: "eeg" },      // 435.00–440.40 «Люди писали эссе с нейросетью и без, а им записывали работу мозга.» typing (2nd trim) + our EEG lines
  { id: "5.18", from: 2415, to: 2624, name: "links" },    // 440.40–447.37 «У тех, кто писал с ботом, связи … слабее всех … процитировать собственный текст.» 2D network thins
  { id: "5.19", from: 2624, to: 2772, name: "caveat" },   // 447.37–452.30 «Правда, участников всего 54, и рецензию статья не прошла.» someone reading papers + 54 / БЕЗ РЕЦЕНЗИИ
  { id: "5.20", from: 2772, to: 2955, name: "china" },    // 452.30–458.40 «Похожего опасаются и исследователи в Китае … пустым обучением.» library, far
  { id: "5.21", from: 2955, to: 3169, name: "loop", out: "flash" }, // 458.40–465.63 «Задание пишет нейросеть, ответ пишет нейросеть, а не учится никто.» two chats loop over an empty desk → flash
];
export const TOTAL = 3169;
