import type { Shot } from "../../lib/Edit";

// Chapter 5 «14:00 · ОБЛАКО УПАЛО» — film 349.41–405.36 s (FILM_FROM 10482, TOTAL 1679). Builder B. Local = round(s × 30) − 10482.
// Cuts in real voice pauses (internet_off/pauses.txt); events on word starts (words.json). SP13 the cloud (laptop → cloud line snaps, documents
// grey) + THE BED RETURNS (c0 `Bed` layout, the line snaps this time) + the «застряло полусидя» gag; SP14 chalk vs e-diary.
// Short MUSIC PAUSE 402.21–405.36: one held shot (5.12, no text), П2 flash into the ch.6 card. NO 3D.
export const FILM_FROM = 10482;
export const SHOTS: Shot[] = [
  { id: "5.00", from: 0, to: 30, name: "card" },          // 349.41–350.41 card «5 · 14:00 · ОБЛАКО УПАЛО» over the laptop (blurred)
  { id: "5.01", from: 30, to: 155, name: "mail" },        // 350.41–354.57 «Почта, документы, рабочие чаты живут не в вашем компьютере,» real: hands on a laptop
  { id: "5.02", from: 155, to: 251, name: "dc" },         // 354.57–357.77 «а в чужих дата-центрах. Это и есть облако.» real: network ports/cables
  { id: "5.03", from: 251, to: 369, name: "cloud" },      // 357.77–361.70 «Вы открываете ноутбук, а работа осталась где-то там.» real laptop + laptop → cloud line snaps, docs grey
  { id: "5.04", from: 369, to: 637, name: "bedlink" },    // 361.70–370.63 «Помните кровати из начала? В октябре 25-го … сломался один регион в Америке.» 2D: c0 bed → cloud, snaps
  { id: "5.05", from: 637, to: 723, name: "hours" },      // 370.63–373.50 «Последствия тянулись почти 15 часов.» real: town day → night timelapse; «≈ 15 часов»
  { id: "5.06", from: 723, to: 833, name: "apps" },       // 373.50–377.17 «Сбоили игры, мессенджеры, банковские приложения.» 2D: three chips struck
  { id: "5.07", from: 833, to: 1023, name: "bed" },       // 377.17–383.50 «И кровати. По жалобам владельцев, они застревали в одном положении и не меняли температуру.» real: a rumpled bed
  { id: "5.08", from: 1023, to: 1272, name: "stuck" },    // 383.50–391.80 «Потом фирма научила кровати слушаться и без облака. Но в тот день будущее наступило. И застряло полусидя.» 2D gag
  { id: "5.09", from: 1272, to: 1386, name: "chalk" },    // 391.80–395.60 «В школе урок пройдёт: мел интернета не просит.» real: hand with chalk at a blackboard; chalk ✓
  { id: "5.10", from: 1386, to: 1485, name: "diary" },    // 395.60–398.90 «А вот электронный дневник и домашка подождут.» 2D: our phone spinner, diary ✕ / homework ✕
  { id: "5.11", from: 1485, to: 1582, name: "tower" },    // 398.90–402.13 «Но кое-что в этот день будет работать как обычно.» real: a broadcast tower
  { id: "5.12", from: 1582, to: 1679, name: "radiohold", out: "flash" }, // 402.13–405.36 MUSIC PAUSE: a warm radio on a table, no text → П2 flash
];
export const TOTAL = 1679;
export const HUD_HIDE: [number, number][] = [];
