import type { Shot } from "../../lib/Edit";

// Chapter 3 «ПОД ЗЕМЛЁЙ И НА ВОДЕ» — film 222.42–305.85 s (FILM_FROM 6673, TOTAL 2503). Local = round(film s × 30) − 6673.
// Cuts in voice pauses (people_now/pauses.txt) or 3 frames before a word. NO 3D. SP11 sky vs metro (3.01, 3.04), SP12 40 % and 5 % = 5 %
// (3.07, 3.08), SP13 the liner in 2.5D + Антарктида < лайнер (3.11–3.14), Antarctica in daylight on our map (3.15).
export const FILM_FROM = 6673;
export const SHOTS: Shot[] = [
  { id: "3.00", from: 0, to: 30, name: "card" },          // 222.43–223.43 card «3 ПОД ЗЕМЛЁЙ И НА ВОДЕ» over the blurred tunnel
  { id: "3.01", from: 30, to: 188, name: "split" },       // 223.43–228.70 «Помните вопрос: где больше людей, в небе или под землёй? Под землёй.» the c0 split → the metro half wins
  { id: "3.02", from: 188, to: 440, name: "escalator" },  // 228.70–237.10 «По данным Международного союза общественного транспорта … 58 млрд поездок.» real: a long metro escalator
  { id: "3.03", from: 440, to: 584, name: "carriage" },   // 237.10–241.90 «Если одна поездка в вагоне длится минут двадцать, а это наше допущение,» real: inside a carriage (hands, bag)
  { id: "3.04", from: 584, to: 805, name: "bars" },       // 241.90–249.27 «то в метро в среднем больше двух миллионов … Даже при пятнадцати минутах … больше, чем в небе.» SP11 bars
  { id: "3.05", from: 805, to: 900, name: "crowded" },    // 249.27–252.43 «А сейчас их, скорее всего, ещё больше:» real: a packed carriage (Japan, b/w)
  { id: "3.06", from: 900, to: 1032, name: "rushhour" },  // 252.43–256.83 «в Пекине пять вечера, в Токио шесть, там вечерний час пик.» real: commuters in a station passage; 2 clocks
  { id: "3.07", from: 1032, to: 1210, name: "forty" },    // 256.83–262.77 «А Китай и Япония вместе дают сорок процентов всех поездок в метро планеты.» SP12 stacked bar over a passing train
  { id: "3.08", from: 1210, to: 1478, name: "fivefive" }, // 262.77–271.70 «На Индию … пять процентов … на Россию тоже пять. Хотя людей в Индии в десять раз больше.» SP12 5 % = 5 %
  { id: "3.09", from: 1478, to: 1632, name: "delhi" },    // 271.70–276.83 «Причина: большая часть индийского метро построена за последнюю четверть века,» real: Delhi elevated metro, cab view
  { id: "3.10", from: 1632, to: 1777, name: "trains" },   // 276.83–281.67 «а миллионы пассажиров электричек Мумбаи в статистику метро не входят.» real: an Indian station from above
  { id: "3.11", from: 1777, to: 1935, name: "cruise" },   // 281.67–286.93 «Ещё около семисот тысяч человек качаются на волнах на круизных лайнерах.» SP13 2.5D liner (emblem blurred)
  { id: "3.12", from: 1935, to: 2140, name: "wake" },     // 286.93–293.77 «Столько выходит в среднем, если 37 млн пассажиров в прошлом году плавали примерно по неделе.» real: a ship's wake
  { id: "3.13", from: 2140, to: 2238, name: "station" },  // 293.77–297.03 «А во всей Антарктиде сейчас меньше людей,» real: an Antarctic research station; 5 icons
  { id: "3.14", from: 2238, to: 2342, name: "ice" },      // 297.03–300.50 «чем помещается на один самый большой круизный лайнер.» real: icebergs; 8 icons (5 тыс. < 8 тыс.)
  { id: "3.15", from: 2342, to: 2503, name: "sun", out: "flash" }, // 300.50–305.87 «Зато солнце у них в декабре почти не заходит.» our map: Antarctica all in daylight → П2 flash
];
export const TOTAL = 2503;
