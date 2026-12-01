import type { Shot } from "../../lib/Edit";

// Cold open of «Наследников нет. Кому достанутся квартира и кот?» — film 0.00–58.87 s (card «1 РЕКОРД КАЗНЫ» at 58.87).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (no_heirs/pauses.txt, silencedetect −38 dB/0.18 s) or 2–4 frames
// before a word start (no_heirs/words.json, faster-whisper small). Voice starts at 1.06 s; frame 0 already shows the keys. NO 3D.
// See no_heirs/SCENE_PLAN.md §3.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 133, name: "keys" },       // 0.00–4.43  «У вас есть ключи от квартиры, немного денег на счёте,» 2.5D keys on a table; chips КЛЮЧИ, ДЕНЬГИ
  { id: "0.02", from: 133, to: 170, name: "cat" },      // 4.43–5.67  «кот и» real: a cat at a dark window; chip КОТ
  { id: "0.03", from: 170, to: 205, name: "grave" },    // 5.67–6.83  «место в семейной могиле.» 2.5D Koyasan graves among cedars (no readable names); chip МОГИЛА
  { id: "0.04", from: 205, to: 378, name: "remove" },   // 6.83–12.60 «А теперь уберите … всех родных – ни детей, ни супруга, ни братьев.» 2D tree: relatives vanish one by one
  { id: "0.05", from: 378, to: 440, name: "who" },      // 12.60–14.67 «Кому всё достанется?» real: apartment blocks at dusk
  { id: "0.06", from: 440, to: 600, name: "tokyo" },    // 14.67–20.00 «В Японии на этот вопрос есть точный ответ, и цифра у него рекордная.» Tokyo at sunset
  { id: "0.07", from: 600, to: 843, name: "treasury" }, // 20.00–28.10 «За один финансовый год в казну ушло имущество … 129 миллиардов иен.» 2D: the inventory flies into КАЗНА, ¥129 млрд
  { id: "0.08", from: 843, to: 1081, name: "rub" },     // 28.10–36.03 «Если пересчитать по курсу ЦБ … почти 67 миллиардов рублей.» real street at night + yen→ruble tag
  { id: "0.09", from: 1081, to: 1302, name: "address" },// 36.03–43.40 «Это не налог и не штраф. Это последний адресат … Казна.» 2D paper: НАЛОГ/ШТРАФ struck, «КОМУ: КАЗНА»
  { id: "0.10", from: 1302, to: 1370, name: "road" },   // 43.40–45.67 «Но до казны долгий путь.» real: a quiet Japanese street at night
  { id: "0.11", from: 1370, to: 1605, name: "trees" },  // 45.67–53.50 «В Японии ваш двоюродный брат … не наследник. В России … даже пасынок.» 2D ladders ЯПОНИЯ vs РОССИЯ
  { id: "0.12", from: 1605, to: 1698, name: "catlook" },// 53.50–56.60 «А сложнее всего, как ни странно, с котом.» real: a cat looks up
  { id: "0.13", from: 1698, to: 1766, name: "title", out: "flash" }, // 56.60–58.87 (no voice) title over apartment blocks at dusk → П2 flash into the ch.1 card
];
export const TOTAL = 1766;
