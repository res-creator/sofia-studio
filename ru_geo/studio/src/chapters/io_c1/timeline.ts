import type { Shot } from "../../lib/Edit";

// Chapter 1 «00:00 · ТИШИНА» — film 53.13–112.33 s (FILM_FROM 1594, TOTAL 1776). Local = round(film s × 30) − 1594. Builder A. NO 3D.
// Cuts sit in voice pauses (internet_off/pauses.txt) or 2–4 frames before a word start (internet_off/words.json). Events in scenes are FILM
// frames (word starts) converted with at(). SP1 phone goes silent (1.01) + 105 млн (1.03), SP2 6+ часов (1.06), SP3 the fortress (1.09–1.12).
// MUSIC PAUSE 105.18–112.33 (film 3150–3370): 1.14–1.16, no text, shots every 2–3 s, the HUD clock spins 00:40 → 07:00 (clock.ts).
export const FILM_FROM = 1594;
export const SHOTS: Shot[] = [
  { id: "1.00", from: 0, to: 30, name: "card" },          // 53.13–54.13 card «1 · 00:00 · ТИШИНА» over the sleeping city, blurred
  { id: "1.01", from: 30, to: 136, name: "phone" },       // 54.13–57.67 «Полночь. Лента замирает, сообщение не уходит.» SP1: feed freezes, «Ты где?» not sent
  { id: "1.02", from: 136, to: 250, name: "sleepcity" },  // 57.67–61.47 «Большинство спит. Но по данным осени 25-го,» real: night city
  { id: "1.03", from: 250, to: 362, name: "users" },      // 61.47–65.20 «интернетом у нас пользуется 105 миллионов человек.» dots → 105 млн
  { id: "1.04", from: 362, to: 464, name: "phones" },     // 65.20–68.60 «Утром все они по привычке потянутся к телефону.» real: hands with a phone
  { id: "1.05", from: 464, to: 568, name: "fixers" },     // 68.60–72.07 «Первыми беду заметят те, кто должен её чинить.» real: a laptop, over the shoulder
  { id: "1.06", from: 568, to: 766, name: "outage" },     // 72.07–78.67 «Осенью 21-го года самая большая соцсеть мира пропала больше чем на 6 часов.» SP2 lines go dark, 6+ часов
  { id: "1.07", from: 766, to: 877, name: "cableout" },   // 78.67–82.37 «Одна ошибочная команда отрезала её серверы от интернета,» real: a cable pulled from a switch
  { id: "1.08", from: 877, to: 1016, name: "tools" },     // 82.37–87.00 «а заодно и инструменты, которыми инженеры чинят всё удалённо.» engineers → servers line snaps
  { id: "1.09", from: 1016, to: 1089, name: "drive" },    // 87.00–89.43 «Пришлось ехать в дата-центры лично,» real: night road from a car
  { id: "1.10", from: 1089, to: 1158, name: "fence" },    // 89.43–91.73 «а это почти крепости – охрана,» real: barbed wire fence
  { id: "1.11", from: 1158, to: 1218, name: "turnstile" },// 91.73–93.73 «пропуска, железные двери.» real: entrance turnstiles
  { id: "1.12", from: 1218, to: 1476, name: "loop" },     // 93.73–102.33 «Из-за этой защиты … заняло больше времени. Выходит, чтобы починить интернет, иногда нужен интернет.» SP3
  { id: "1.13", from: 1476, to: 1566, name: "cityeve" },  // 102.33–105.33 «А утром проснутся остальные.» real: city timelapse into the night
  { id: "1.14", from: 1566, to: 1640, name: "dawn" },     // 105.33–107.80 MUSIC PAUSE: dawn over a city by the water (no text)
  { id: "1.15", from: 1640, to: 1708, name: "blocks" },   // 107.80–110.07 MUSIC PAUSE: apartment blocks against the sunrise (no text)
  { id: "1.16", from: 1708, to: 1776, name: "street", out: "flash" }, // 110.07–112.33 MUSIC PAUSE: an empty early street → П2 flash
];
export const TOTAL = 1776;
export const HUD_HIDE: [number, number][] = [];
