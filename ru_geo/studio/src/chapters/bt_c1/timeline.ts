import type { Shot } from "../../lib/Edit";

// Chapter 1 «ВЫДОХ ЧЕЛОВЕЧЕСТВА» — film 57.04–137.81 s (frames 1711–4134). Local frame = film frame − FILM_FROM. Cuts sit in real voice
// pauses (breath_tax/pauses.txt) or 2–4 frames before a word start (breath_tax/words.json). See breath_tax/SCENE_PLAN.md §4 ch.1.
export const FILM_FROM = 1711;
export const SHOTS: Shot[] = [
  { id: "1.01", from: 0, to: 32, name: "card" },            // 57.04–58.10  card «1 ВЫДОХ ЧЕЛОВЕЧЕСТВА» over blurred street feet
  { id: "1.02", from: 32, to: 268, name: "scale" },         // 58.10–65.98  «…выдох уносит 30 или 40 мг … пара рисовых зёрнышек.» ★ brass scale: puff vs 2 rice grains
  { id: "1.03", from: 268, to: 381, name: "count" },        // 65.98–69.74  «Но вы делаете так около 20 000 раз в сутки,»  real street + counter rolls to 20 000
  { id: "1.04", from: 381, to: 419, name: "sleep" },        // 69.74–71.00  «даже во сне.»                                  real sleeper, slow wisps
  { id: "1.05", from: 419, to: 494, name: "mankind" },      // 71.00–73.50  «Как сложить это для всего человечества?»        real crowd from above
  { id: "1.06", from: 494, to: 584, name: "lab" },          // 73.50–76.50  «Учёные взяли тысячи настоящих измерений.»     real lab tubes
  { id: "1.07", from: 584, to: 650, name: "ages" },         // 76.50–78.70  «От младенцев до стариков.»                     real incubator → old hands
  { id: "1.08", from: 650, to: 824, name: "water" },        // 78.70–84.50  «Добровольцы пили воду с безопасными метками…»  real glass of water + tagged atoms
  { id: "1.09", from: 824, to: 989, name: "tracer" },       // 84.50–90.00  «Одна метка уходит … только с водой, другая ещё и с CO2.» SP5 silhouette
  { id: "1.10", from: 989, to: 1125, name: "difference" },  // 90.00–94.55  «По разнице за пару недель видно, сколько газа человек выдохнул.» real flask + remain bars
  { id: "1.11", from: 1125, to: 1347, name: "earth" },      // 94.55–101.95 «В 1985 … чуть больше миллиарда тонн в год. Через 30 лет» ★ Earth thin → thick, 1985 → 2015
  { id: "1.12", from: 1347, to: 1454, name: "twoBillion" }, // 101.95–105.50 «…уже два миллиарда. Мы стали больше дышать?»  real street, 2,05 млрд т
  { id: "1.13", from: 1454, to: 1568, name: "perPerson" },  // 105.50–109.30 «Почти нет. Каждый … лишь на седьмую часть больше.» bars per person
  { id: "1.14", from: 1568, to: 1727, name: "moreOfUs" },   // 109.30–114.60 «Больше 60 % роста дало другое: нас просто стало больше.» real newborns
  { id: "1.15", from: 1727, to: 1857, name: "country" },    // 114.60–118.95 «…выдох человечества стал отдельной страной.»  real chimneys at dusk + 3D word
  { id: "1.16", from: 1857, to: 2171, name: "rank" },       // 118.95–129.40 «В списке стран … четвёртой: после Китая, США и Индии. Впереди России.» SP6
  { id: "1.17", from: 2171, to: 2279, name: "notDegrees" }, // 129.40–133.00 «По тоннам, но не по градусам. К этому мы вернёмся.» real crowd + flat thermometer
  { id: "1.18", from: 2279, to: 2423, name: "whoPays", out: "flash" }, // 133.00–137.81 «Но с кого в этой стране брать налог?» real feet + invoice «Плательщик: ?»
];
export const TOTAL = 2423;
