import type { Shot } from "../../lib/Edit";

// Chapter 3 «КОГДА НИКТО НЕ ПОЗВОНИЛ» — film 181.69–242.51 s (FILM_FROM 5451, TOTAL 1824). Local = round(film s × 30) − 5451.
// The quietest chapter: two numbers only (76 941, ≈ 29 %), absence only (no bodies, no police, no cleaners). Cuts in pauses / before words.
// MUSIC PAUSE 230.31–236.86 (local 1458–1655): three real shots ≈ 2.2 s each, no text, no faces.
export const FILM_FROM = 5451;
export const SHOTS: Shot[] = [
  { id: "3.01", from: 0, to: 30, name: "card" },          // 181.69–182.69 card «3 КОГДА НИКТО НЕ ПОЗВОНИЛ» (bg: apartment block at night)
  { id: "3.02", from: 30, to: 114, name: "block" },       // 182.69–185.50 «Теперь самая тихая часть этой истории.» 2.5D apartment block at night, no text
  { id: "3.03", from: 114, to: 381, name: "count" },      // 185.50–194.40 «В 25-м году японская полиция насчитала почти 77 тысяч … умерли у себя дома.» SP7 façade + 76 941
  { id: "3.04", from: 381, to: 530, name: "word" },       // 194.40–199.35 «В Японии для этого есть слово «кодокуси», «одинокая смерть».» a lit door in a dark wall
  { id: "3.05", from: 530, to: 695, name: "doors" },      // 199.35–204.85 «Примерно в трех случаях из десяти … больше, чем через неделю.» 10 doors, 3 full mailboxes, ≈ 29 %
  { id: "3.06", from: 695, to: 778, name: "feet" },       // 204.85–207.62 «Дело обычно не в равнодушных соседях.» people's feet passing
  { id: "3.07", from: 778, to: 905, name: "phone" },      // 207.62–211.85 «Чаще просто не было человека, который звонит каждый вечер.» a phone on a dark desk
  { id: "3.08", from: 905, to: 1002, name: "woman" },     // 211.85–215.07 «При этом жить одному не значит жить плохо.» a woman at a window, from behind
  { id: "3.09", from: 1002, to: 1105, name: "book" },     // 215.07–218.50 «Для кого-то это собственный выбор, трудность в другом.» old hands with a book
  { id: "3.10", from: 1105, to: 1244, name: "keys" },     // 218.50–223.15 «Если что-то случится, никто не знает, где ключи и документы.» old keys + chips КЛЮЧИ? ДОКУМЕНТЫ?
  { id: "3.11", from: 1244, to: 1361, name: "incense" },  // 223.15–227.06 «Если тело некому забрать или родные отказываются,» incense smoke (no text)
  { id: "3.12", from: 1361, to: 1458, name: "mum" },      // 227.06–230.30 «кремацию и похороны берет на себя местная власть.» a white chrysanthemum
  { id: "3.13", from: 1458, to: 1524, name: "rainwin" },  // 230.30–232.50 MUSIC PAUSE: lit windows behind rain
  { id: "3.14", from: 1524, to: 1590, name: "rainstreet" },// 232.50–234.70 MUSIC PAUSE: a street in the rain at night (silhouettes from behind)
  { id: "3.15", from: 1590, to: 1655, name: "bench" },    // 234.70–236.87 MUSIC PAUSE: 2.5D an empty park path with benches and lamps at night
  { id: "3.16", from: 1655, to: 1824, name: "door", out: "flash" }, // 236.87–242.51 «А что в это время происходит с вашими деньгами и домом?» a key in a door; chips ДЕНЬГИ, ДОМ
];
export const TOTAL = 1824;
