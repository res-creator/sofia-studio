import type { Shot } from "../../lib/Edit";

// Chapter 2 «КУРЬЕР ПЛАТИТ БОЛЬШЕ» — film 137.81–231.28 s (frames 4134–6938). Local frame = film frame − FILM_FROM. Cuts in real voice
// pauses (breath_tax/pauses.txt) or 2–4 frames before a word start (words.json). See breath_tax/SCENE_PLAN.md §4 ch.2.
export const FILM_FROM = 4134;
export const SHOTS: Shot[] = [
  { id: "2.01", from: 0, to: 32, name: "card" },           // 137.81–138.85 card «2 КУРЬЕР ПЛАТИТ БОЛЬШЕ» over a blurred cyclist alley
  { id: "2.02", from: 32, to: 216, name: "misha" },        // 138.85–145.00 «Знакомьтесь, Миша. Ему 32 … и его мы тоже придумали.» ★ figurine, tags
  { id: "2.03", from: 216, to: 309, name: "office" },      // 145.00–148.10 «Квитанция у Миши толще, чем у соседа-бухгалтера.» real desk from above
  { id: "2.04", from: 309, to: 441, name: "stack" },       // 148.10–152.50 «Все цифры про Мишу дальше мы посчитали сами…» ★ desk: thick stack vs one sheet, × 1,5
  { id: "2.05", from: 441, to: 546, name: "why" },         // 152.50–156.00 «Почему толще? Углекислый газ рождается…» real cyclist legs
  { id: "2.06", from: 546, to: 654, name: "cells" },       // 156.00–159.60 «…не в лёгких, а в клетках, когда тело сжигает еду.» SP7 real cells + glow
  { id: "2.07", from: 654, to: 726, name: "lungs" },       // 159.60–162.00 «Лёгкие только выносят его наружу.» SP7 lungs carry CO2 out
  { id: "2.08", from: 726, to: 792, name: "pedal" },       // 162.00–164.20 «Чем больше Миша крутит педали,» real cyclist from behind (uncaptioned)
  { id: "2.09", from: 792, to: 1032, name: "uphill" },     // 164.20–172.20 «…тем больше еды сгорает … задерживает дыхание, бесполезно.» ★ uphill → hold
  { id: "2.10", from: 1032, to: 1191, name: "waiting" },   // 172.20–177.50 «Газ никуда не делся, он ждёт в крови, как квитанция в почтовом ящике.» real watch + timer
  { id: "2.11", from: 1191, to: 1311, name: "burst" },     // 177.50–181.50 «За следующую минуту-две Миша выдохнет всё, что накопил.» ★ big burst
  { id: "2.12", from: 1311, to: 1512, name: "subscribe" }, // 181.50–188.20 «Пока Миша не дышит, подпишитесь … единственное, что бесплатно.» real underwater + pill + 0 ₽
  { id: "2.13", from: 1512, to: 1638, name: "sleep" },     // 188.20–192.40 «Тогда Миша решает больше спать. Это самый дешёвый тариф.» ★ Миша asleep
  { id: "2.14", from: 1638, to: 1725, name: "night" },     // 192.40–195.30 «За всю ночь около 180 граммов,» real sleeper, ≈ 180 г
  { id: "2.15", from: 1725, to: 1854, name: "balance" },   // 195.30–199.60 «а час бега в среднем темпе обходится дороже, чем вся ночь.» SP8 balance
  { id: "2.16", from: 1854, to: 1935, name: "marathon" },  // 199.60–202.30 «Марафон потянет примерно на килограмм.» real marathon, ≈ 1 кг
  { id: "2.17", from: 1935, to: 2154, name: "stadium" },   // 202.30–209.60 «А стадион на 80 тысяч … около 6 тонн, даже крик «Гол!» идёт в квитанцию.» real fans + wisps
  { id: "2.18", from: 2154, to: 2334, name: "liner" },     // 209.60–215.60 «И всё равно это меньше, чем … лайнер выбрасывает за час полёта.» real engine + orange puffs
  { id: "2.19", from: 2334, to: 2481, name: "fromOil" },   // 215.60–220.50 «По тоннам, но не по градусам: тонны лайнера пришли из нефти.» real clouds from the plane
  { id: "2.20", from: 2481, to: 2616, name: "athletes" },  // 220.50–225.00 «Получается странный налог. Спортсмены и курьеры платят больше всех,» real workout
  { id: "2.21", from: 2616, to: 2688, name: "sofa" },      // 225.00–227.40 «а дешевле всего лежать на диване.» real remote in hand
  { id: "2.22", from: 2688, to: 2804, name: "rubles", out: "flash" }, // 227.40–231.28 «Но сколько это в рублях?» ruble coin on the desk → flash
];
export const TOTAL = 2804;
