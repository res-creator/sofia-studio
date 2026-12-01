import type { Shot } from "../../lib/Edit";

// Chapter 6 «ГДЕ ДИПЛОМ НЕ ОБОЙТИ» — film 455.73–523.46 s (FILM_FROM 13672, TOTAL 2032; card «7 ЦЕНА ОДНОЙ СТРОЧКИ» at 523.46). Builder B.
// Cuts sit in voice pauses (no_diploma/pauses.txt) or 2–4 frames before a word (words.json). Local frame = film frame − 13672. Voice starts at
// 456.78 (local 31). NO 3D. Medical: no blood, no incisions, no patient on a table. See no_diploma/SCENE_PLAN.md §4 ch.6.
export const FILM_FROM = 13672;
export const SHOTS: Shot[] = [
  { id: "6.00", from: 0, to: 30, name: "card" },          // 455.73–456.73 card «6 ГДЕ ДИПЛОМ НЕ ОБОЙТИ» over gloved hands (blurred)
  { id: "6.01", from: 30, to: 200, name: "law" },         // 456.73–462.40 «Теперь о работе, где строчку не уберёт ни одна компания. Её пишет закон.» SP17: our ad, caret blinks, line → steel LAW plate
  { id: "6.02", from: 200, to: 410, name: "doctor" },     // 462.40–469.40 «Врач в России может лечить, только если … высшее медицинское образование и пройденная аккредитация.» real: doctor's hands
  { id: "6.03", from: 410, to: 610, name: "gloves" },     // 469.40–476.07 «Золотые руки без диплома в операционную не пустят. И никакое тестовое задание диплом не заменит.» real: hands put on gloves
  { id: "6.04", from: 610, to: 742, name: "crane" },      // 476.07–480.47 «Главный инженер проекта здания должен быть в государственном реестре.» real: a building under construction, crane
  { id: "6.05", from: 742, to: 1008, name: "check" },     // 480.47–489.33 «Туда берут только с профильным высшим … стажем от 5 до 10 лет и сданным экзаменом …» checklist + ГрК РФ card
  { id: "6.06", from: 1008, to: 1115, name: "usa" },      // 489.33–492.90 «В США похожий барьер это лицензия от государства.» real: a US avenue from above; our drawn licence card
  { id: "6.07", from: 1115, to: 1430, name: "lic" },      // 492.90–503.40 «В 2024 году она была больше, чем у пятой части … У врачей, медсестёр, электриков, инженеров…» «21,6 %» + 4 chips
  { id: "6.08", from: 1430, to: 1513, name: "electric" }, // 503.40–506.17 «Но лицензия не всегда значит диплом. Электрик» real: an electrician at a panel (from behind)
  { id: "6.09", from: 1513, to: 1662, name: "wiring" },   // 506.17–511.13 «…получает её через годы ученичества и экзамен, без вуза.» real: hands wiring
  { id: "6.10", from: 1662, to: 1825, name: "bridge" },   // 511.13–516.57 «Когда ошибка может стоить жизни, нужен не просто умелый человек, а проверенный.» real: a steel bridge from the air
  { id: "6.11", from: 1825, to: 2032, name: "two", out: "flash" }, // 516.57–523.46 «Иногда проверка – это диплом. Иногда экзамен и годы практики.» two chips → П2 flash
];
export const TOTAL = 2032;
