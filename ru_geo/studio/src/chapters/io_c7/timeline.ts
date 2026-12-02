import type { Shot } from "../../lib/Edit";

// Chapter 7 «22:00 · ЦЕНА ОДНИХ СУТОК» — film 502.21–580.96 s (FILM_FROM 15066, TOTAL 2363). Builder B. Local = round(s × 30) − 15066.
// SP18 the price of a day: «1–1,9 %» (оценка консалтинговой компании, 2016, ориентир — the company is never named on screen), «6–11 млрд ₽»
// and «40–80 млн ₽» (наш расчёт); SP19 «не пропадут, а отложатся» (the 150 млрд block slides to tomorrow), «×2», what is LOST, the courier
// from 07:00 (callback to c2). ≤ 2 numbers on screen, real shots between graphics. NO 3D. Last shot П2 flash.
export const FILM_FROM = 15066;
export const SHOTS: Shot[] = [
  { id: "7.00", from: 0, to: 30, name: "card" },          // 502.21–503.21 card «7 · 22:00 · ЦЕНА ОДНИХ СУТОК» over the dusk city (blurred)
  { id: "7.01", from: 30, to: 98, name: "dusk" },         // 503.21–505.47 «Так во сколько обойдётся наш день?» real: a city at dusk from above
  { id: "7.02", from: 98, to: 292, name: "estimate" },    // 505.47–511.93 «Есть известная оценка консалтинговой компании … Её заказала одна крупная соцсеть.» real: calculator + our source card
  { id: "7.03", from: 292, to: 505, name: "pct" },        // 511.93–519.03 «По ней сутки без интернета стоят стране от одного до почти 2 % того, что она зарабатывает за день.» 2D: «1–1,9 %»
  { id: "7.04", from: 505, to: 690, name: "old" },        // 519.03–525.20 «Оценка старая, 2016 года. С тех пор мы живём в сети ещё больше,» real: hands with a phone
  { id: "7.05", from: 690, to: 900, name: "ceiling" },    // 525.20–532.20 «но для коротких отключений авторы считают её скорее потолком. Так что это ориентир, а не точная цена.» 2D
  { id: "7.06", from: 900, to: 1136, name: "gdp" },       // 532.20–540.07 «Если приложить эту оценку к нашему ВВП, выходит от 6 до 11 миллиардов рублей потерь за сутки.» real: night city; «6–11 млрд ₽»
  { id: "7.07", from: 1136, to: 1343, name: "city" },     // 540.07–546.97 «Для города-миллионника … от 40 до почти 80 миллионов.» real: evening traffic; «40–80 млн ₽»
  { id: "7.08", from: 1343, to: 1657, name: "postpone" }, // 546.97–557.43 «Подождите, а как же 150 миллиардов покупок по картам? … не пропадёт, а отложится.» 2D: СЕГОДНЯ → ЗАВТРА
  { id: "7.09", from: 1657, to: 1853, name: "cash" },     // 557.43–563.97 «В Испании на следующий день наличных сняли вдвое больше обычного, и покупки по картам тоже подросли.» real: hands with cash; «×2»
  { id: "7.10", from: 1853, to: 2034, name: "lost" },     // 563.97–570.00 «Пропадёт то, что нельзя перенести: рейс, поездка, свежие продукты.» 2D: plane / ticket / bread struck
  { id: "7.11", from: 2034, to: 2222, name: "courier" },  // 570.00–576.27 «И сильнее всех потеряют те, кто зарабатывает каждый день. Как тот курьер из семи утра.» real: the c2 courier (cyclist from behind, other trim)
  { id: "7.12", from: 2222, to: 2363, name: "shift", out: "flash" }, // 576.27–580.96 «Его смену никто не перенесёт.» 2D: the courier chip from 07:00, struck → П2 flash
];
export const TOTAL = 2363;
export const HUD_HIDE: [number, number][] = [];
