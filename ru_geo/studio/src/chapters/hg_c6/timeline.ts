import type { Shot } from "../../lib/Edit";

// Chapter 6 «КАК У ДРУГИХ» — film 472.87–542.30 s. 30 fps, local frame 0 = film frame FILM_FROM. Cuts on voice pauses / word starts.
// Seoul → Tokyo → Moscow on real city footage; Moscow framed honestly: coordinators work INSIDE hospitals, they do not walk patients.
export const FILM_FROM = 14186;
export const SHOTS: Shot[] = [
  { id: "6.01", from: 0, to: 31, name: "card" },            // card «6 КАК У ДРУГИХ»
  { id: "6.02", from: 31, to: 114, name: "seoulRiver" },    // «В Сеуле с конца 21 года работает»
  { id: "6.03", from: 114, to: 192, name: "seoulBus" },     // «городская служба сопровождения в больницу.»
  { id: "6.04", from: 192, to: 306, name: "seoulTag" },     // «С мая 26-го час стоит около четырёх долларов,»
  { id: "6.05", from: 306, to: 590, name: "seoulStudio" },  // «а тем, чей доход не выше среднего, до 48 раз в год бесплатно. За первые три года 6 клиентов из 10 жили одни.»
  { id: "6.06", from: 590, to: 740, name: "tokyoCross" },   // «В Японии людей старше 65 уже почти треть.»
  { id: "6.07", from: 740, to: 888, name: "tokyoTower" },   // «Токийский район Минато доплачивает тем, кому официально положен уход:»
  { id: "6.08", from: 888, to: 1022, name: "minato" },      // «час сиделки у кабинета стоит им 370 иен.»
  { id: "6.09", from: 1022, to: 1172, name: "moscow" },     // «А в Москве во всех городских больницах работают социальные координаторы.»
  { id: "6.10", from: 1172, to: 1320, name: "ward" },       // «По кабинетам они не водят. Они помогают тем, кто уже лежит в стационаре:»
  { id: "6.11", from: 1320, to: 1484, name: "cases" },      // «с выпиской, с вызовом соцработника на дом. Таких дел у них уже сотни тысяч.»
  { id: "6.12", from: 1484, to: 1698, name: "help" },       // «А в поликлинику пожилых у нас провожают соцработники …, сиделки и волонтёры.»
  { id: "6.13", from: 1698, to: 1810, name: "noStandard" }, // «Отдельной профессии со своим стандартом мы не нашли.»
  { id: "6.14", from: 1810, to: 1930, name: "office" },     // «Пока это решают сами дети, отпрашиваясь с работы.»
  { id: "6.15", from: 1930, to: 2083, name: "fewer", out: "flash" }, // «А через 30 лет детей станет меньше.» (pause) → П2
];
export const TOTAL = 2083;
export const at = (s: number, name: string) => Math.round(s * 30) - FILM_FROM - SHOTS.find((x) => x.name === name)!.from;
