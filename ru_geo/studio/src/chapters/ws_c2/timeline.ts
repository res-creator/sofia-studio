import type { Shot } from "../../lib/Edit";

// Chapter 2 «ТРИ ЗИМЫ БЕЗ ПЕРЕВОДА» — film 112.84–198.12 s. 30 fps; local frame = film frame − FILM_FROM.
// Cuts in real voice pauses (winter_sun/pauses.txt) or just before word starts (winter_sun/words.json).
export const FILM_FROM = 3385; // 112.84 s
export const SHOTS: Shot[] = [
  { id: "2.01", from: 0, to: 30, name: "card" },              // 112.84–113.84 card «2 ТРИ ЗИМЫ БЕЗ ПЕРЕВОДА»
  { id: "2.02", from: 30, to: 245, name: "lastPage" },        // 113.84–121.00 «27 марта 2011 года страна в последний раз перевела стрелки на летнее время.»
  { id: "2.03", from: 245, to: 305, name: "notBack" },        // 121.00–123.00 «Осенью назад их не вернули.»                    real clock macro
  { id: "2.04", from: 305, to: 470, name: "argument" },       // 123.00–128.50 «Главный довод … сбивает самочувствие.»          real alarm clock → sleeper
  { id: "2.05", from: 470, to: 668, name: "earth2012" },      // 128.50–135.10 «А потом пришёл декабрь. В Москве … к десяти. В Петербурге к одиннадцати.» SP2
  { id: "2.06", from: 668, to: 805, name: "arkhangelsk" },    // 135.10–139.65 «В Архангельске, по нашему расчёту, почти к 11:20.»  real northern city, plate
  { id: "2.07", from: 805, to: 1012, name: "pram" },          // 139.65–146.55 «Варя тогда только родилась. Её мама гуляла с коляской в 9 утра…» SP1 mum + pram
  { id: "2.08", from: 1012, to: 1178, name: "nightKids" },    // 146.55–152.10 «Родители жаловались: … ночью, … почти ночью.»     real dark street → night bokeh
  { id: "2.09", from: 1178, to: 1327, name: "startLater" },   // 152.10–157.05 «Кое-где школы и предприятия сами сдвигали начало дня на час позже.» timetable slides 1 h
  { id: "2.10", from: 1327, to: 1432, name: "manual" },       // 157.05–160.55 «То есть часы переводили обратно, только вручную.»  real watch, hands back
  { id: "2.11", from: 1432, to: 1766, name: "poll" },         // 160.55–171.70 «По опросам ВЦИОМ … почти три из четырёх. Через два года примерно треть.» SP6
  { id: "2.12", from: 1766, to: 1951, name: "page2014" },     // 171.70–177.85 «Осенью 14-го года … перевели часы на час назад,»   the page comes back
  { id: "2.13", from: 1951, to: 2026, name: "autumn" },       // 177.85–180.35 «и сезонно их больше не переводят.»                  real autumn
  { id: "2.14", from: 2026, to: 2174, name: "regions" },      // 180.35–185.30 «Но через пару лет несколько регионов сами попросили вернуть лишний час.» map
  { id: "2.15", from: 2174, to: 2273, name: "brightEvening" },// 185.30–188.60 «Светлый вечер, видимо, оказался им дороже.»         real winter sunset over a city
  { id: "2.16", from: 2273, to: 2428, name: "novosib" },      // 188.60–193.75 «Новосибирск, например, живёт … как в 12-м году.»   real frozen river at dusk
  { id: "2.17", from: 2428, to: 2559, name: "window", out: "flash" }, // 193.75–198.12 «Кто же прав? Спросим у тела.»          SP1: push into one lit window
];
export const TOTAL = 2559;
