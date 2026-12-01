import type { Shot } from "../../lib/Edit";

// Chapter 2 «СТО МИЛЛИОНОВ ЭТО СКОЛЬКО» — film 134.39–191.69 s (FILM_FROM 4032, TOTAL 1719). Local = round(film s × 30) − 4032.
// Cuts in voice pauses (pauses.txt) or 2–4 frames before word starts (words.json). NO 3D. SCENE_PLAN §4.2.
export const FILM_FROM = 4032;
export const SHOTS: Shot[] = [
  { id: "2.01", from: 0, to: 30, name: "card" },          // 134.39–135.39 card (bg: the 2.5D library, blurred)
  { id: "2.02", from: 30, to: 188, name: "books" },       // 135.39–140.66 «На русском это около 600 толстых книг. Каждую неделю.» SP6 Depth25 library, ≈ 600 книг
  { id: "2.03", from: 188, to: 381, name: "lamps" },      // 140.66–147.09 «Чтобы прочесть недельную норму … 27 человек должны читать круглые сутки.» 27 lamps over a night desk
  { id: "2.04", from: 381, to: 583, name: "quote" },      // 147.09–153.83 «Самый честный отзыв дал студент из Тунцзи: недельной нормы, говорит, вполне хватает.» quote card
  { id: "2.05", from: 583, to: 755, name: "pages" },      // 153.83–159.56 «Примерьте на себя. Курсовая на 30 страниц весит около 16 тысяч токенов.» papers from above
  { id: "2.06", from: 755, to: 1040, name: "newchat" },   // 159.56–169.06 «Даже если вы 100 раз попросите … каждый раз в новом чате, уйдёт около 3 % недельной нормы.» SP7
  { id: "2.07", from: 1040, to: 1216, name: "subscribe" },// 169.06–174.92 «Кстати, подписка на этот канал стоит 0 токенов, даже на самой дорогой модели.» finger on a phone + our button
  { id: "2.08", from: 1216, to: 1448, name: "onechat" },  // 174.92–182.66 «А вот в одном чате те же 100 раз съели бы почти всю неделю. Машина … перечитывает всю переписку.» SP7b
  { id: "2.09", from: 1448, to: 1534, name: "sand" },     // 182.66–185.53 «Поэтому токены тают быстрее, чем кажется.» hourglass macro, teal tint
  { id: "2.10", from: 1534, to: 1719, name: "price", out: "flash" }, // 185.53–191.69 «Остаётся главный вопрос. Сколько такая неделя стоит в рублях?» meter → «? ₽» → flash
];
export const TOTAL = 1719;
