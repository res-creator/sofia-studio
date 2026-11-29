import type { Shot } from "../../lib/Edit";

// Chapter 5 «ЦЕНА МЕСЯЦА» of «Почему почти невозможно стать папой?» — film 302.27–410.80 s (card at 302.28, next chapter card at 410.79).
// Frames at 30 fps, local = film − FILM_FROM/30. Cuts sit on real voice pauses of vo_clone/vo.mp3 (silencedetect -38 dB, d 0.12):
// 302.00–303.33 | 305.42–305.58 | 306.53–306.81 | 308.83–309.04 | 311.10–311.48 | 313.27–313.42 | 315.00–315.19 | 316.71–316.95 |
// 318.17–318.93 | 319.38–319.69 | 326.48–326.96 | 329.78–330.04 | 331.43–331.70 | 334.07–334.32 | 335.03–335.80 | 336.81–336.96 |
// 337.86–338.20 | 339.05–339.22 | 341.48–341.73 | 344.22–344.67 | 345.54–345.74 | 346.78–347.08 | 348.34–348.60 | 350.38–351.18 |
// 353.16–353.40 | 356.44–356.62 | 357.70–357.86 | 359.43–359.68 | 361.47–361.65 | 362.48–362.91 | 364.96–365.19 | 368.07–368.83 |
// 370.47–370.82 | 376.61–376.90 | 377.82–377.94 | 378.88–379.32 | 382.89–383.03 | 384.51–384.63 | 387.40–388.16 | 392.38–392.64 |
// 394.42–394.55 | 395.71–396.01 | 397.71–397.89 | 398.64–399.07 | 403.19–403.42 | 406.40–406.69 | 408.53–411.00 (silence → card 6).
// SP11 «Шесть замков» (six PBR reels lock one by one, 0–16.2 s) → physical tape measure 1/5…1/3 → reels spin again «чаще нет»
// → race world (one attempt, «норма») → PBR dice, two throws, crane-up to the 6×6 table of all outcomes → real dice → age as bent
// wire on paper → real crowd from above, one person tracked → warm world: real embryo time-lapse (CC BY) → implantation (3D) →
// «около трети» (visual rhyme with the cold open) → dandelion → couple → landscape «общая картина» → 12 months → 1 of 6 → microscope.
export const FILM_FROM = 9068;
export const SHOTS: Shot[] = [
  { id: "5.01", from: 0, to: 489, name: "locks" },        // 302.27–318.57 card «5 ЦЕНА МЕСЯЦА» over the reels → six events lock → «все в одном месяце»
  { id: "5.02", from: 489, to: 733, name: "tape" },       // 318.57–326.70 «Итог: … от одной пятой до трети.»   tape measure, two lime marks
  { id: "5.03", from: 733, to: 879, name: "reelsNo" },    // 326.70–331.57 «Это ответ … чаще нет, чем да.»      the reels spin again and miss
  { id: "5.04", from: 879, to: 994, name: "runner" },     // 331.57–335.40 «Одна попытка обычно кончается ничем, и это норма.»  race world
  { id: "5.05", from: 994, to: 1266, name: "dice" },      // 335.40–344.47 «Для сравнения возьмите кубик … у каждого третьего.»  PBR dice → 6×6 table
  { id: "5.06", from: 1266, to: 1456, name: "diceReal" }, // 344.47–350.80 «Не гарантия, не безнадёжность, обычная случайность …»  real dice
  { id: "5.07", from: 1456, to: 1813, name: "age" },      // 350.80–362.70 «Эти цифры зависят от возраста … только мягче.»  bent wire on paper
  { id: "5.08", from: 1813, to: 1986, name: "crowd" },    // 362.70–368.47 «Это общая закономерность по группам …»  crowd from above, one tracked person
  { id: "5.09", from: 1986, to: 2235, name: "embryo" },   // 368.47–376.77 «А теперь самое неприятное. … закрепиться в стенке.»  real time-lapse (CC BY)
  { id: "5.10", from: 2235, to: 2305, name: "implant" },  // 376.77–379.10 «Это называется имплантацией.»   3D, warm micro world
  { id: "5.11", from: 2305, to: 2566, name: "third" },    // 379.10–387.80 «После неё около трети … не узнают.»  rhyme with the cold open
  { id: "5.12", from: 2566, to: 2707, name: "dandelion" },// 387.80–392.50 «Такие потери случаются часто …»
  { id: "5.13", from: 2707, to: 2808, name: "couple" },   // 392.50–395.87 «Если с кем-то это случилось, виноватых тут нет.»
  { id: "5.14", from: 2808, to: 2898, name: "fields" },   // 395.87–398.87 «Всё это общая картина, не диагноз.»
  { id: "5.15", from: 2898, to: 3031, name: "year" },     // 398.87–403.30 «Бесплодием врачи называют … после года попыток,»  12 month pages
  { id: "5.16", from: 3031, to: 3129, name: "six" },      // 403.30–406.57 «и с этим сталкивается примерно каждый шестой.»  six real people
  { id: "5.17", from: 3129, to: 3256, name: "question" }, // 406.57–410.80 «Но откуда мы всё это знаем?»  vintage microscope (PBR) → П7 smear
];
export const TOTAL = 3256;
