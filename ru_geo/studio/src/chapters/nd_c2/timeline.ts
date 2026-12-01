import type { Shot } from "../../lib/Edit";

// Chapter 2 «ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА» — film 138.73–223.28 s (FILM_FROM 4162, TOTAL 2536). Local = round(film s × 30) − 4162.
// Cuts in voice pauses (no_diploma/pauses.txt) or 2–4 frames before a word (words.json). NO 3D. TWIN 1 (2.06) and TWIN 2 (2.09) — two of the
// film's three twin scenes. $ → ₽ tag (2.07–2.08), SP8 stair of doors (2.11). See no_diploma/SCENE_PLAN.md §4.
export const FILM_FROM = 4162;
export const SHOTS: Shot[] = [
  { id: "2.00", from: 0, to: 30, name: "card" },        // 138.73–139.73 card «2 ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА» (bg: campus, blurred)
  { id: "2.01", from: 30, to: 184, name: "campus" },    // 139.73–144.87 «Трое американских исследователей взяли огромную базу объявлений о работе.» real: campus
  { id: "2.02", from: 184, to: 404, name: "merge" },    // 144.87–152.20 «И сверили её с данными Бюро переписи США: кого … наняли и сколько … платили.» ads ⟷ census card
  { id: "2.03", from: 404, to: 508, name: "meeting" },  // 152.20–155.67 «Первый вывод: работодатели правда уступили.» real: office, blurred people
  { id: "2.04", from: 508, to: 775, name: "chart" },    // 155.67–164.57 «С 2011 по 2021 год доля объявлений … упала больше чем на 10 %.» falling line
  { id: "2.05", from: 775, to: 831, name: "walk" },     // 164.57–166.43 «Представьте, что у вас есть» real: people walking away (backs)
  { id: "2.06", from: 831, to: 1337, name: "twin1" },   // 166.43–183.30 «двойник … Учёные сравнивали именно таких, похожих людей без диплома.» TWIN 1
  { id: "2.07", from: 1337, to: 1514, name: "cash" },   // 183.30–189.20 «Вы в среднем получали бы примерно на 4 600 долларов в год больше двойника.» real: dollars + tag
  { id: "2.08", from: 1514, to: 1712, name: "rub" },    // 189.20–195.80 «По курсу на конец ноября это около 31,5 тыс. рублей в месяц, до налогов.» tag converts
  { id: "2.09", from: 1712, to: 2015, name: "twin2" },  // 195.80–205.90 «Разница держалась минимум 5 лет … 23 000 долларов. Это мы посчитали сами…» TWIN 2
  { id: "2.10", from: 2015, to: 2060, name: "up" },     // 205.90–207.40 «Почему так много?» real: stairs up
  { id: "2.11", from: 2060, to: 2281, name: "stairs" }, // 207.40–214.77 «Работа «для выпускников» обычно и платит больше. Стерев строчку … ступеньку повыше.» SP8
  { id: "2.12", from: 2281, to: 2468, name: "team" },   // 214.77–221.00 «И входят в неё чаще … женщины, чернокожие и латиноамериканцы.» real: open office, far
  { id: "2.13", from: 2468, to: 2536, name: "office", out: "flash" }, // 221.00–223.28 (no voice) office bokeh → П2 flash into the ch.3 card
];
export const TOTAL = 2536;
