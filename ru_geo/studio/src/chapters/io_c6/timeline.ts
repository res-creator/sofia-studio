import type { Shot } from "../../lib/Edit";

// Chapter 6 «18:00 · ЧТО РАБОТАЕТ» — film 405.36–502.21 s (FILM_FROM 12161, TOTAL 2905). Builder B. Local = round(s × 30) − 12161.
// SP15 radio (real), batteries (HUD wallet shrinks at 439.16 = film 13175, clock.ts), SP16 the green «what works» row, SP17 Tonga «одна нить».
// MUSIC PAUSE 426.97–432.53 = shots 6.07 + 6.08 (no text, no numbers; the HUD clock spins 18:40 → 20:00). Tonga: no ruins, no victims; the
// eruption only from orbit (NASA ISS photo, public domain). NO 3D. Last shot П2 flash.
export const FILM_FROM = 12161;
export const SHOTS: Shot[] = [
  { id: "6.00", from: 0, to: 30, name: "card" },          // 405.36–406.37 card «6 · 18:00 · ЧТО РАБОТАЕТ» over the radio (blurred)
  { id: "6.01", from: 30, to: 128, name: "evening" },     // 406.37–409.63 «Вечер. Откуда узнать, что вообще происходит?» real: blocks of flats, windows lit
  { id: "6.02", from: 128, to: 265, name: "radio" },      // 409.63–414.20 «Из радио. В Испании в тот самый день, по сообщениям информагентств,» real: a vintage radio, dial glowing
  { id: "6.03", from: 265, to: 346, name: "shop" },       // 414.20–416.90 «приёмники на батарейках сметали с полок.» real: a busy shop till (timelapse, no faces)
  { id: "6.04", from: 346, to: 416, name: "cars" },       // 416.90–419.23 «Люди слушали новости в машинах» real: evening traffic
  { id: "6.05", from: 416, to: 519, name: "crowd" },      // 419.23–422.67 «и собирались вокруг старых приёмников прямо на улице.» real: a pedestrian street from above
  { id: "6.06", from: 519, to: 646, name: "nation" },     // 422.67–426.90 «Как будто вернулось время, когда вся страна слушала одно и то же.» real: the radio (other trim)
  { id: "6.07", from: 646, to: 730, name: "candle" },     // 426.90–429.70 MUSIC PAUSE: a candle (no text)
  { id: "6.08", from: 730, to: 813, name: "lamp" },       // 429.70–432.47 MUSIC PAUSE: the radio in a lamp-lit room (other trim of 5.12, no text)
  { id: "6.09", from: 813, to: 1054, name: "battery" },   // 432.47–440.50 «Старый приёмник сегодня ценнее телефона. Только батарейки … из тех самых 500 рублей.» 2D; HUD wallet shrinks
  { id: "6.10", from: 1054, to: 1264, name: "tv" },       // 440.50–447.50 «Работает эфирное телевидение. 20 бесплатных каналов … на обычную антенну.» real: TV transmitter; «20 каналов»
  { id: "6.11", from: 1264, to: 1543, name: "works" },    // 447.50–456.80 «Работают наличные и бумажная карта. Домашний телефон … через роутер, может замолчать.» 2D: the green row
  { id: "6.12", from: 1543, to: 1678, name: "ifnot" },    // 456.80–461.30 «Но мы-то знаем, что через сутки всё вернётся. А если нет?» real: dark ocean horizon
  { id: "6.13", from: 1678, to: 1836, name: "tonga" },    // 461.30–466.57 «В январе 22 года у берегов Тонги взорвался подводный вулкан.» NASA ISS photo of the plume (16.01.2022)
  { id: "6.14", from: 1836, to: 1954, name: "tsunami" },  // 466.57–470.50 «Цунами смыло дома на нескольких островах, погибли люди.» real: rough sea, far (no ruins, no victims)
  { id: "6.15", from: 1954, to: 2119, name: "cable" },    // 470.50–476.00 «А ещё извержение перебило единственный кабель, который связывал страну с миром.» 2D: island → world snaps
  { id: "6.16", from: 2119, to: 2236, name: "ship" },     // 476.00–479.90 «Нормальный интернет вернулся только через 38 дней.» real: a ship at sea (silhouette); «38 дней»
  { id: "6.17", from: 2236, to: 2400, name: "island" },   // 479.90–485.37 «Для многих семей Тонги очень важны переводы от родственников из-за границы.» real: island from above
  { id: "6.18", from: 2400, to: 2659, name: "remit" },    // 485.37–494.00 «Всего это около 40 % ВВП страны. А сервисы денежных переводов первые недели просто не работали.» 2D: ring + transfer ✕
  { id: "6.19", from: 2659, to: 2698, name: "coped" },    // 494.00–495.30 «Страна справилась,» real: calm ocean sunset
  { id: "6.20", from: 2698, to: 2905, name: "thread", out: "flash" }, // 495.30–502.21 «но этот случай показал, как опасно, когда к миру ведёт одна нить.» 2D: ONE line, snaps on «нить»
];
export const TOTAL = 2905;
export const HUD_HIDE: [number, number][] = [];
