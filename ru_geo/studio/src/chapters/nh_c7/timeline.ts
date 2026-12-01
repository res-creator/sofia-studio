import type { Shot } from "../../lib/Edit";

// Chapter 7 «А КАК В РОССИИ» — film 482.93–548.70 s (FILM_FROM 14488, TOTAL 1973; card «8 ФИНАЛ» at 548.70). Builder B.
// «Справка, не юридический совет»: articles only on screen (ГК РФ ст. 1142–1145, 1151, 1139). Cuts in pauses / 2–4 frames before words. NO 3D.
export const FILM_FROM = 14488;
export const SHOTS: Shot[] = [
  { id: "7.01", from: 0, to: 31, name: "card" },          // 482.93–483.97 card «7 А КАК В РОССИИ» over winter apartment blocks (blurred)
  { id: "7.02", from: 31, to: 128, name: "blocks" },      // 483.97–487.20 «А как у нас? Коротко, по Гражданскому кодексу,» real Russian blocks in snow
  { id: "7.03", from: 128, to: 271, name: "advice" },     // 487.20–491.97 «на конец 26-го года. Это справка, не юридический совет.» real snowfall under street lamps + plate
  { id: "7.04", from: 271, to: 494, name: "escheat" },    // 491.97–499.40 «Если наследников нет, или никто не принял…, или все отказались, … выморочным.» paper list + ВЫМОРОЧНОЕ
  { id: "7.05", from: 494, to: 605, name: "street" },     // 499.40–503.10 «Квартира, дом и земля переходят местной власти,» real snowy town street at night
  { id: "7.06", from: 605, to: 818, name: "fork" },       // 503.10–510.20 «городу или посёлку … Остальное, в том числе деньги, получает государство.» 2D fork, ст. 1151
  { id: "7.07", from: 818, to: 950, name: "photos" },     // 510.20–514.60 «Но круг наследников у нас намного шире японского.» 2.5D old photographs
  { id: "7.08", from: 950, to: 1253, name: "ladder" },    // 514.60–524.70 «Двоюродные … в третьей очереди, вместо своих родителей…» 2D ladder rows 1–3, ст. 1144
  { id: "7.09", from: 1253, to: 1456, name: "album" },    // 524.70–531.47 «Дальше прадеды, двоюродные дедушки и бабушки, дети двоюродных братьев. И только в самом конце,» 2.5D photos
  { id: "7.10", from: 1456, to: 1777, name: "ladders" },  // 531.47–542.17 «в седьмой очереди отчим, мачеха, пасынки и падчерицы. Японский закон … доходит до мачехи,» 2D RU ladder → JP vs RU
  { id: "7.11", from: 1777, to: 1973, name: "catwin", out: "flash" }, // 542.17–548.70 «а кота и у нас можно поручить наследнику прямо в завещании.» real cat at a window + ст. 1139 → flash
];
export const TOTAL = 1973;
