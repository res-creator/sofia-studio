import type { Shot } from "../../lib/Edit";

// Chapter 7 «ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ» (finale) — film 529.56–591.70 s (FILM_FROM 15887, TOTAL 1864 → film frame 17751).
// Local = round(film s × 30) − 15887. Cuts in voice pauses or 2–4 frames before a word. Last word «токены?» ends 590.88: end 0.8 s later. NO 3D.
export const FILM_FROM = 15887;
export const SHOTS: Shot[] = [
  { id: "7.01", from: 0, to: 31, name: "card" },          // 529.56–530.60 card «7 ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ» (two lines) over the blurred balance
  { id: "7.02", from: 31, to: 205, name: "rules" },       // 530.60–536.40 «У такой стипендии свои правила. В Цинхуа ваучеры запрещено продавать и передавать.» voucher card on paper
  { id: "7.03", from: 205, to: 321, name: "honesty" },    // 536.40–540.27 «В Шанхае обещают следить за академической честностью.» reader in a library, far
  { id: "7.04", from: 321, to: 369, name: "piggy" },      // 540.27–541.87 «Токены нельзя отложить,» piggy bank ✕
  { id: "7.05", from: 369, to: 420, name: "food" },       // 541.87–543.57 «нельзя потратить на еду» supermarket floor ✕
  { id: "7.06", from: 420, to: 463, name: "mama" },       // 543.57–545.00 «и нельзя перевести маме.» hands with a phone ✕
  { id: "7.07", from: 463, to: 622, name: "drafts" },     // 545.00–550.30 «Зато они дают то, чего не купишь на стипендию: право ошибаться бесплатно.» hand writing in a notebook
  { id: "7.08", from: 622, to: 724, name: "redo" },       // 550.30–553.70 «Сто раз переделать проект, не думая о счёте.» keyboard + our chat «ещё раз» × 100, meter barely moves
  { id: "7.09", from: 724, to: 901, name: "balance" },    // 553.70–559.60 «Так что же выбрать? Две тысячи триста рублей, которые можно потратить на что угодно?» SP12 balance + 2 296 ₽
  { id: "7.10", from: 901, to: 1153, name: "price" },     // 559.60–568.00 «Или сто миллионов токенов, которые стоят от трёхсот рублей до ста с лишним тысяч …» laptop glow + two tags
  { id: "7.11", from: 1153, to: 1357, name: "burnPan" },  // 568.00–574.80 «Они сгорают каждую неделю и … помогают учиться только тому, кто думает сам.» balance: tokens glow ember
  { id: "7.12", from: 1357, to: 1539, name: "monday" },   // 574.80–580.87 «В следующий понедельник у студентов в Шанхае снова будет до ста миллионов …» Shanghai dawn + our notice
  { id: "7.13", from: 1539, to: 1660, name: "burnAll" },  // 580.87–584.90 «И если там всё как в Хэфэе, почти все они снова сгорят.» SP1 meter burns down
  { id: "7.14", from: 1660, to: 1864, name: "ask" },      // 584.90–591.70 «А вы бы что взяли? Напишите в комментариях одно слово: деньги или токены.» the Bund at dusk, backs
];
export const TOTAL = 1864;
