import type { Shot } from "../../lib/Edit";

// Chapter 2 «07:00 · КАК ДОБРАТЬСЯ» — film 112.33–168.69 s (FILM_FROM 3370, TOTAL 1691). Local = round(film s × 30) − 3370. Builder A. NO 3D.
// Cuts in pauses or 2–4 frames before a word. SP4 taxi app (2.02) + map (2.07, 2.09), SP5 wallet shake (HUD, 156.28/158.46 s) + subscribe gag
// (2.13, the HUD clock is frozen there by clock.ts). The courier (2.04, Pixabay 186364) is the one c7 calls back to: use another trim there.
export const FILM_FROM = 3370;
export const SHOTS: Shot[] = [
  { id: "2.00", from: 0, to: 28, name: "card" },          // 112.33–113.27 card «2 · 07:00 · КАК ДОБРАТЬСЯ» over the morning street, blurred
  { id: "2.01", from: 28, to: 76, name: "alarm" },        // 113.27–114.87 «Утро. Вы открываете» real: the 7:00 alarm clock (Pixabay 729, its END)
  { id: "2.02", from: 76, to: 240, name: "taxi" },        // 114.87–120.33 «приложение такси. Пусто. Водитель не видит заказ, а вы не видите водителя.» SP4 our taxi app
  { id: "2.03", from: 240, to: 370, name: "coffee" },     // 120.33–124.67 «Завтрак с доставкой тоже не приедет, заявку некуда отправить.» real: coffee + bag chip ✕
  { id: "2.04", from: 370, to: 472, name: "courier" },    // 124.67–128.07 «А курьер, который в обычный день развозит заказ за заказом,» real: a cyclist from behind
  { id: "2.05", from: 472, to: 596, name: "idlebike" },   // 128.07–132.20 «сегодня не получит ни одного. Мы к нему ещё вернёмся.» real: a parked bike in the grass
  { id: "2.06", from: 596, to: 666, name: "highway" },    // 132.20–134.53 «Зато навигатор не совсем ослеп.» real: a road with cars
  { id: "2.07", from: 666, to: 920, name: "map" },        // 134.53–143.00 «Спутники шлют сигнал … Синяя точка найдётся, пусть и не сразу, но вокруг неё пусто.» SP4 map
  { id: "2.08", from: 920, to: 1027, name: "fog" },       // 143.00–146.57 «Вы знаете, где вы, просто вокруг вас ничего нет.» real: driving in fog
  { id: "2.09", from: 1027, to: 1124, name: "mapfill" },  // 146.57–149.80 «Скачали карту заранее? Вам повезло.» SP4 the map fills in
  { id: "2.10", from: 1124, to: 1220, name: "taxis" },    // 149.80–153.00 «Такси можно поймать рукой, как 20 лет назад,» real: taxis in the street (blurred)
  { id: "2.11", from: 1220, to: 1299, name: "cash" },     // 153.00–155.63 «но платить, скорее всего, придётся наличными.» real: traffic bokeh + cash chip
  { id: "2.12", from: 1299, to: 1445, name: "walk" },     // 155.63–160.50 «А у вас 500 рублей на весь день. Ехать или идти пешком?» real: feet on a pavement; HUD wallet shakes
  { id: "2.13", from: 1445, to: 1625, name: "subscribe" },// 160.50–166.50 «Кстати, кнопка «Подписаться» тоже работает только через интернет. Нажмите, пока он есть.» SP5 gag
  { id: "2.14", from: 1625, to: 1691, name: "morning", out: "flash" }, // 166.50–168.69 (no voice) a morning street → П2 flash
];
export const TOTAL = 1691;
export const HUD_HIDE: [number, number][] = [];
