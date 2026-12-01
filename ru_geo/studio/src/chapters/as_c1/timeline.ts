import type { Shot } from "../../lib/Edit";

// Chapter 1 «ЗАРПЛАТА В ТОКЕНАХ» — film 53.36–134.39 s (FILM_FROM 1601, TOTAL 2431). Local = round(film s × 30) − 1601.
// Cuts in voice pauses (ai_stipend/pauses.txt) or 2–4 frames before word starts (ai_stipend/words.json). NO 3D. SCENE_PLAN §4.1.
export const FILM_FROM = 1601;
export const SHOTS: Shot[] = [
  { id: "1.01", from: 0, to: 32, name: "card" },          // 53.36–54.43 card «1 ЗАРПЛАТА В ТОКЕНАХ» (bg: our map of eastern China, blurred)
  { id: "1.02", from: 32, to: 136, name: "bund" },        // 54.43–57.90 «…шанхайский университет финансов и экономики.» Shanghai river at night + tag (not on a building)
  { id: "1.03", from: 136, to: 283, name: "phone" },      // 57.90–62.80 «Токены получают все … Вход по студенческому.» hands + phone (screen unreadable) + our login card
  { id: "1.04", from: 283, to: 427, name: "shelves" },    // 62.80–67.60 «Для вуза они теперь как книги в библиотеке, положены каждому.» shelves + token hexes as books
  { id: "1.05", from: 427, to: 595, name: "servers" },    // 67.60–73.20 «Кто платит? Часть токенов … подарила большая китайская интернет-компания,» server lights
  { id: "1.06", from: 595, to: 713, name: "racks" },      // 73.20–77.13 «а вычислительный кластер вуз строил вместе с оператором связи.» racks + chips
  { id: "1.07", from: 713, to: 819, name: "walk" },       // 77.13–80.66 «Подарок понятный. Кто привык к нейросети студентом,» walker from behind + token thread
  { id: "1.08", from: 819, to: 900, name: "desk" },       // 80.66–83.36 «может остаться с ней и потом.» hands at a desk, the thread follows
  { id: "1.09", from: 900, to: 1210, name: "split" },     // 83.36–93.70 «Токеном называют кусочек текста … у разных моделей по-разному.» SP5 word → tokens, ≈ 1,9
  { id: "1.10", from: 1210, to: 1380, name: "map" },      // 93.70–99.36 «Шанхай не первый. Цинхуа, один из главных университетов Китая, с сентября выдаёт» SP4 map
  { id: "1.11", from: 1380, to: 1514, name: "voucher" },  // 99.36–103.83 «ваучеры на тысячу юаней. Это около 12 тысяч рублей.» Beijing at dusk + our voucher card
  { id: "1.12", from: 1514, to: 1620, name: "tongji" },   // 103.83–107.36 «Университет Тунцзи даёт до ста миллионов токенов в неделю.» map pin + meter
  { id: "1.13", from: 1620, to: 1863, name: "hefei" },    // 107.36–115.46 «А Университет науки и технологий Китая в городе Хэфэй … 100 миллионов в день.» Hefei-like night city
  { id: "1.14", from: 1863, to: 1998, name: "map8" },     // 115.46–119.96 «В этом году так сделали как минимум 8 китайских вузов.» all 8 hexes, ≥ 8
  { id: "1.15", from: 1998, to: 2030, name: "palms" },    // 119.96–121.03 «Калифорния» palms
  { id: "1.16", from: 2030, to: 2134, name: "tallinn" },  // 121.03–124.50 «и Эстония тоже открыли студентам и школьникам чат-ботов,» Tallinn roofs
  { id: "1.17", from: 2134, to: 2285, name: "crowd" },    // 124.50–129.53 «но здесь нейросеть выдают почти как стипендию. Каждому по норме.» crowd from above + our notices
  { id: "1.18", from: 2285, to: 2431, name: "howmuch", out: "flash" }, // 129.53–134.39 «Только сколько это? 100 миллионов.» meter full + «?» → flash
];
export const TOTAL = 2431;
