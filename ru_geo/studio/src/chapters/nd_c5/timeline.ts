import type { Shot } from "../../lib/Edit";

// Chapter 5 «А В РОССИИ?» — film 374.41–455.73 s (FILM_FROM 11232, TOTAL 2440; card «6 ГДЕ ДИПЛОМ НЕ ОБОЙТИ» at 455.73). Builder B.
// Cuts sit in voice pauses (no_diploma/pauses.txt) or 2–4 frames before a word (words.json). Local frame = film frame − 11232. Voice starts at
// 375.47 (local 32). NO 3D, no figures. See no_diploma/SCENE_PLAN.md §4 ch.5.
export const FILM_FROM = 11232;
export const SHOTS: Shot[] = [
  { id: "5.00", from: 0, to: 30, name: "card" },          // 374.41–375.41 card «5 А В РОССИИ?» over the Moscow university (blurred)
  { id: "5.01", from: 30, to: 151, name: "moscow" },      // 375.41–379.44 «А теперь вы. Такого большого исследования про Россию мы не нашли.» real: Moscow skyline at sunset
  { id: "5.02", from: 151, to: 216, name: "msu" },        // 379.44–381.61 «Но посмотреть, сколько у нас платят с дипломом» real: a university building (architecture)
  { id: "5.03", from: 216, to: 290, name: "factory" },    // 381.61–384.08 «…и без – можно.» real: a factory shift (far)
  { id: "5.04", from: 290, to: 672, name: "rosstat" },    // 384.08–396.81 «По обследованиям Росстата … почти на три четверти больше, чем … только со школой.» SP16 bars «+70–75 %»
  { id: "5.05", from: 672, to: 764, name: "kapel" },      // 396.81–399.87 «Так посчитал экономист Ростислав Капелюшников.» real: hands writing; tag with the name (no photo)
  { id: "5.06", from: 764, to: 811, name: "caps" },       // 399.87–401.44 «По более свежим данным,» real: graduation caps in the sky (no crest)
  { id: "5.07", from: 811, to: 1105, name: "steps" },     // 401.44–411.24 «с 2019 по 2021 год у молодых каждая ступень … с пятой частью прибавки.» steps БЕЗ ВУЗА → БАКАЛАВР → МАГИСТР, «≈ +1/5»
  { id: "5.08", from: 1105, to: 1380, name: "clock" },    // 411.24–420.41 «Социолог Наталья Тихонова … за час … специалисты.» real: a clock; citation card
  { id: "5.09", from: 1380, to: 1411, name: "eng" },      // 420.41–421.44 «Инженеры,» real: a finger on a building plan
  { id: "5.10", from: 1411, to: 1433, name: "doc" },      // 421.44–422.17 «врачи,» real: a doctor's hands (blood pressure)
  { id: "5.11", from: 1433, to: 1457, name: "teach" },    // 422.17–422.97 «учителя,» real: a classroom (out of focus)
  { id: "5.12", from: 1457, to: 1488, name: "econ" },     // 422.97–424.01 «экономисты.» real: hands in a file cabinet
  { id: "5.13", from: 1488, to: 1812, name: "ladder" },   // 424.01–434.81 «С заочным … меньше чем на пятую часть. … не по профилю почти наполовину. По профилю больше чем наполовину.» 212→250→308→344 ₽/ч
  { id: "5.14", from: 1812, to: 1876, name: "train" },    // 434.81–436.94 «Это не чистая цена диплома.» real: inside a night tram (editor pass: replaced an AI clip)
  { id: "5.15", from: 1876, to: 1975, name: "cities" },   // 436.94–440.24 «Такие люди могут работать в других профессиях и городах.» real: Moscow skyline, later trim
  { id: "5.16", from: 1975, to: 2166, name: "drawer" },   // 440.24–446.61 «Но у нас диплом связан с деньгами, даже там, где им не пользуются. А не пользуются многие.» 2.5D: an unused diploma scroll
  { id: "5.17", from: 2166, to: 2440, name: "hh", out: "flash" }, // 446.61–455.73 «По ноябрьскому опросу … чуть больше четверти людей с высшим.» 100 dots, 28 lit → П2 flash
];
export const TOTAL = 2440;
