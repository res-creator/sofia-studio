import type { Shot } from "../../lib/Edit";

// Chapter 4 «11:00 · АЭРОПОРТ И БОЛЬНИЦА» — film 264.24–349.41 s (FILM_FROM 7927, TOTAL 2555). Local = round(film s × 30) − 7927. Builder A. NO 3D.
// SP10 our error cards multiply, ≈ 8,5 млн (4.03), SP11 our handwritten boarding pass (4.06) + our departures board ≈ 7 000 / ≈ 500 млн $ (4.08),
// SP12 the clinic ≈ 137 + emergencies ✓ (4.11–4.15). No company/airline names or logos. MUSIC PAUSE 342.26–349.41 (film 10268–10482):
// 4.17–4.19, no text, the HUD clock spins 11:40 → 14:00 (clock.ts); the last shot flashes into «14:00 · ОБЛАКО УПАЛО» (builder B).
export const FILM_FROM = 7927;
export const SHOTS: Shot[] = [
  { id: "4.00", from: 0, to: 29, name: "card" },           // 264.24–265.20 card «4 · 11:00 · АЭРОПОРТ И БОЛЬНИЦА» over the airport, blurred
  { id: "4.01", from: 29, to: 186, name: "airport" },      // 265.20–270.43 «Как такой день выглядит в больших системах, мир видел в июле 24-го,» real: airport window, silhouettes
  { id: "4.02", from: 186, to: 263, name: "office" },      // 270.43–273.00 «тогда интернет даже не пропадал.» real: an open-plan office; wifi ✓
  { id: "4.03", from: 263, to: 544, name: "update" },      // 273.00–282.37 «Компания, которая защищает компьютеры … уронило по оценкам 8,5 миллионов компьютеров,» SP10
  { id: "4.04", from: 544, to: 618, name: "queue" },       // 282.37–284.83 «а картина вышла та же.» real: an airport crowd from behind
  { id: "4.05", from: 618, to: 753, name: "handwrite" },   // 284.83–289.33 «В некоторых аэропортах посадочные талоны выписывали от руки.» real: a hand writing
  { id: "4.06", from: 753, to: 933, name: "pass" },        // 289.33–295.33 «Один пассажир в Индии выложил фото и подписал: мой первый рукописный посадочный.» SP11 our pass
  { id: "4.07", from: 933, to: 1039, name: "planes" },     // 295.33–298.87 «Одна американская авиакомпания за 5 дней отменила» real: planes far on an apron (no liveries legible)
  { id: "4.08", from: 1039, to: 1203, name: "board" },     // 298.87–304.33 «около 7000 рейсов и оценила ущерб примерно в полмиллиарда долларов.» SP11 our board
  { id: "4.09", from: 1203, to: 1320, name: "takeoff" },   // 304.33–308.23 «Правда, другие авиакомпании поднялись за день-два.» real: a plane taking off, far
  { id: "4.10", from: 1320, to: 1465, name: "crew" },      // 308.23–313.07 «У этой дольше всех не оживала своя система расписания экипажей.» real: an empty airport walkway
  { id: "4.11", from: 1465, to: 1642, name: "clinic" },    // 313.07–318.97 «В Германии университетская клиника в двух городах отменила на день все плановые операции,» real: a corridor
  { id: "4.12", from: 1642, to: 1789, name: "ops" },       // 318.97–323.87 «больше 130. Экстренных больных, по словам клиники, принимали.» SP12 ≈ 137 + emergencies ✓
  { id: "4.13", from: 1789, to: 1945, name: "records" },   // 323.87–329.07 «Электронные медкарты, запись к врачу, рецепты споткнутся и у нас.» real: hands at a keyboard + 3 chips ✕
  { id: "4.14", from: 1945, to: 2123, name: "doctor" },    // 329.07–335.00 «Если вы сегодня записаны к врачу … примет, только запишет всё ручкой.» real: a doctor, torso only; pen ✓
  { id: "4.15", from: 2123, to: 2235, name: "phone" },     // 335.00–338.73 «А скорую по-прежнему вызывают обычным звонком.» real: an old telephone; landline ✓
  { id: "4.16", from: 2235, to: 2343, name: "towers" },    // 338.73–342.33 «А днём сломается то, чего вы обычно даже не видите.» real: towers from below
  { id: "4.17", from: 2343, to: 2413, name: "glass" },     // 342.33–344.67 MUSIC PAUSE: glass facades and clouds (no text)
  { id: "4.18", from: 2413, to: 2483, name: "clouds" },    // 344.67–347.00 MUSIC PAUSE: clouds running (no text)
  { id: "4.19", from: 2483, to: 2555, name: "roofs", out: "flash" }, // 347.00–349.41 MUSIC PAUSE: city roofs from above → П2 flash
];
export const TOTAL = 2555;
export const HUD_HIDE: [number, number][] = [];
