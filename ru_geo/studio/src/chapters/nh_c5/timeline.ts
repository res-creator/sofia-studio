import type { Shot } from "../../lib/Edit";

// Chapter 5 «КОТ И МОГИЛА» — film 340.57–410.81 s (FILM_FROM 10217, TOTAL 2107; card «6 ЯПОНСКИЙ ОТВЕТ» at 410.81). Builder B.
// Cuts sit in voice pauses (no_heirs/pauses.txt) or 2–4 frames before a word (words.json). Local frame = film frame − 10217. NO 3D.
export const FILM_FROM = 10217;
export const SHOTS: Shot[] = [
  { id: "5.01", from: 0, to: 30, name: "card" },          // 340.57–341.57 card «5 КОТ И МОГИЛА» over the sleeping cat (blurred)
  { id: "5.02", from: 30, to: 109, name: "row" },         // 341.57–344.20 «Деньги и дом закон как-то распределит.» 2D row ДЕНЬГИ · ДОМ · КОТ · МОГИЛА
  { id: "5.03", from: 109, to: 219, name: "catsleep" },   // 344.20–347.87 «А кот для закона вещь, наследовать он не может.» real old cat asleep, Stamp ВЕЩЬ
  { id: "5.04", from: 219, to: 401, name: "seven" },      // 347.87–353.93 «В префектуре Канагава 7 из 10 людей, которые приносят питомца в центр…» map pin + 10 cats, 7 lit
  { id: "5.05", from: 401, to: 489, name: "reason" },     // 353.93–356.87 «…причиной называют возраст хозяина.» real white cat
  { id: "5.06", from: 489, to: 602, name: "stroke" },     // 356.87–360.63 «Поэтому в Японии кота можно завещать через человека.» real hand strokes a cat
  { id: "5.07", from: 602, to: 793, name: "will" },       // 360.63–367.00 «Человеку по завещанию оставляют деньги с условием…» paper will card
  { id: "5.08", from: 793, to: 913, name: "grave" },      // 367.00–371.00 «Ещё одно, что некому передать, это семейная могила.» 2.5D graves (names blurred), chip МОГИЛА
  { id: "5.09", from: 913, to: 1012, name: "incense" },   // 371.00–374.30 «В Японии за ней принято ухаживать поколениями.» 2.5D hands with incense
  { id: "5.10", from: 1012, to: 1186, name: "koyasan" },  // 374.30–380.10 «Когда продолжателя нет … могилу закрывают, а прах переносят.» 2.5D temple in Koyasan forest
  { id: "5.11", from: 1186, to: 1423, name: "count" },    // 380.10–388.00 «Всего переносов праха в 25-м ф. г. … больше 191 тысячи. Это новый рекорд.» 2D counter 191 212
  { id: "5.12", from: 1423, to: 1512, name: "templea" },  // 388.00–390.97 «Не каждый перенос значит закрытую могилу,» real temple approach
  { id: "5.13", from: 1512, to: 1650, name: "templeb" },  // 390.97–395.57 «но именно по этой цифре … следят за закрытием могил.» same approach (2nd trim) + citation card
  { id: "5.14", from: 1650, to: 1807, name: "monk" },     // 395.57–400.80 «Кто-то заранее выбирает место при храме, где … монахи.» 2.5D monk from behind (Koyasan)
  { id: "5.15", from: 1807, to: 1915, name: "flowers" },  // 400.80–404.40 «Там не нужен наследник, который приедет с цветами.» 2.5D chrysanthemums
  { id: "5.16", from: 1915, to: 2041, name: "morning" },  // 404.40–408.60 «Звучит грустно, но в Японии к этому готовятся заранее.» real morning lake, cherry branches
  { id: "5.17", from: 2041, to: 2107, name: "notebook", out: "flash" }, // 408.60–410.81 (no voice) hands writing in a notebook → П2 flash
];
export const TOTAL = 2107;
