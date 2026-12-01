# SCENE PLAN: «Мы остановили время. Где сейчас все 8 миллиардов людей?» (director pass, 01.12.2026)

Builders' working document. Binding: **owner's decision 30.11** (`ru_geo/HANDOFF_MYSL.md`, last section): **almost no 3D**. This film has
exactly **ONE 3D shot, already built**: the Earth in the cold open (`pn_c0` 0.05, 4.0 s, `lib/bt/Earth` ThreeCanvas — checked, it renders
headless, NOT black). **Builders add NO 3D** (no ThreeCanvas, no `lib/DepthPhoto` — it renders BLACK headless). Everything else: real footage,
**2.5D via `lib/pn/Depth25`** (photo → `tools/depth.py image` → `tools/pn/layers.py` → CSS layers), fast 2D graphics, above all the episode's
signature devices: **THE NIGHT MAP** (`NightMap`: our flat world map with the REAL day/night line for Wed 9 Dec 2026, 12:00 МСК = 09:00 UTC,
night over the Americas), **THE STOP CLOCK** (`StopClock`, `CityClock`, `FreezeFx`: real footage that freezes), **PEOPLE AS DOTS** (`DotGrid`)
and line **ICONS** (`IconChip`: moon, plane, metro, ship, desk, work, hospital, station, baby, cake…). **No character, no figurine**: the
viewer is «вы». Tone: curious, calm, a little playful (two jokes: подлокотник, «стоп-кадр устарел»), never preachy.
**No AI images, no news clips, no politicians, no suicide/drugs, no legible brands/logos/Latin signs (airline liveries, cruise-line names,
metro signs «Subte», NASA/flag patches on suits), Russian text only on screen.** Hospitals: no patient faces, no procedures, no births.
Bar for the whole film = the built cold open `ru_geo/studio/out/episodes/people_now/pn_c0.mp4` (source `studio/src/chapters/pn_c0/`, contact
sheet `people_now/review/pn_c0_contact.jpg`). Visual rules otherwise as `ru_geo/docs/VISUAL_STANDARD.md` (type, pacing, П2 flash).

Times are FILM seconds (= `vo_clone/vo.mp3` seconds, **585.14 s**, 30 fps → **17 554 frames**). Cut on real pauses: `people_now/pauses.txt`
(silencedetect −38 dB / 0.18 s) and word starts `people_now/words.json` ([start, end, word], faster-whisper small, ±0.1 s; numbers come out as
digits; known ASR slips that are fine in the audio (checked with faster-whisper medium): «Причина:» → «Речина» (271.8), «ИАТА» → «и АТА»,
«в Лагосе» → «Лагасе», «вечерний час пик» → «вечерничащий пик», «Чжу Янчжу» → «Джуянчу», «Столетних» → «В столетних»; the first word after a
long silence can be ~0.5–1 s early, trust the pause end). Sentence times below are ASR sentence spans (± 0.2 s): **re-check every cut in
words.json/pauses.txt**. `film.json` captions are estimates, never cut on them. `env.json` = voice loudness per frame. Narration never changes.
On-screen numbers = narrated numbers with the same hedges («примерно», «почти», «около», «больше», «≈») and «наш расчёт» / «наша модель» where
SCRIPT says so. Facts: `RESEARCH.md`, SCRIPT cue lines `>> {"big":…}` (= the EXACT on-screen number + label), maths `calc/calc_out.txt`,
critics + fact-check `review/` (`CHANGES_v3.md` = fresh recheck 01.12: IATA 5,1 млрд still current, 10 people in orbit).

Voice: fish.audio clone of the channel voice (`voices_free/make_clone_vo.py`). Read-forms in `people_now/vo_subs.json`: «Семеро» → «Се́меро»
(first take said «семерá»). In SCRIPT the line «девяносто семь из ста» became «девяносто семь **человек** из ста» (first take swallowed «из
ста»; same meaning, SCRIPT/SCRIPT_read updated). vo_check: all 39 paragraphs OK (4 «CHECK» flags = digit/hyphen artefacts, re-heard with
faster-whisper medium, see `vo_clone/check.txt`).

## Chapters (film s → frame = round(s × 30))
| # | chapter | start s | frame | length | TOTAL frames | builder |
|---|---|---|---|---|---|---|
| 0 | ХОЛОДНЫЙ СТАРТ | 0.00 | 0 | 53.91 s | 1617 | director — BUILT (`pn_c0`) |
| 1 | КТО СПИТ | 53.91 | 1617 | 102.29 s | 3069 | A (`pn_c1`) |
| 2 | ГОРОД В НЕБЕ | 156.20 | 4686 | 66.22 s | 1987 | A (`pn_c2`) |
| 3 | ПОД ЗЕМЛЁЙ И НА ВОДЕ | 222.42 | 6673 | 83.43 s | 2503 | A (`pn_c3`) |
| 4 | РАБОЧИЙ ПОЛДЕНЬ | 305.85 | 9176 | 92.15 s | 2764 | B (`pn_c4`) |
| 5 | САМЫЕ ТИХИЕ ЦИФРЫ | 398.00 | 11940 | 35.76 s | 1073 | B (`pn_c5`) |
| 6 | ДЕСЯТЬ НАД ВСЕМИ | 433.76 | 13013 | 55.71 s | 1671 | B (`pn_c6`) |
| 7 | ВЫ В ЭТОМ КАДРЕ | 489.47 | 14684 | 95.67 s → end 585.14 (frame 17554) | 2870 | B (`pn_c7`) |

Each chapter's voice starts ~0.6–1.0 s after the chapter time (the card sits in that gap): FILM_FROM = chapter frame, TOTAL = next chapter's
frame − FILM_FROM (table). The previous chapter's last shot has `out: "flash"`. Card: `PnChapterCard number="N" title="…"` 1.0 s over the
chapter's own world, blurred. «ПОД ЗЕМЛЁЙ И НА ВОДЕ», «РАБОЧИЙ ПОЛДЕНЬ», «САМЫЕ ТИХИЕ ЦИФРЫ», «ДЕСЯТЬ НАД ВСЕМИ», «ВЫ В ЭТОМ КАДРЕ» need
`size={84}` (check the LAST frame); «КТО СПИТ», «ГОРОД В НЕБЕ» `size={96}`.

**ONE music pause: 547.27–559.81** (after «…все мы где-то на этой линии.», `>> {"pause":12}`): no voice, music swells +3 dB; picture = slow
push on the two hands (c7), NO text on screen.

## 0. The film in one paragraph
We stop the clock at **Wednesday 9 December 2026, 12:00 МСК** and walk through where 8,3 billion people are. Six worlds: **MAP** (the
signature 2D world: `NightMap`, dots, clocks, icons; grade `map`, `PnBg`), **NIGHT** (sleeping cities of the Americas, night windows, a
night hospital corridor; grade `night`), **SKY** (planes, cabins, airports; grade `sky`), **UNDER** (metro, platforms, tunnels, the sea and
ships; grade `under`), **DAY** (work, markets, schools, offices at midday in Asia/Africa/Europe; grade `day`), **ORBIT** (NASA ISS footage,
PD; grade `orbit`). Colours ARE the argument (`PN` in `lib/pn/theme.ts`): SLEEP indigo `PN.sleep` · SKY cyan `PN.sky` · UNDER amber `PN.under`
(metro, ships) · WORK green `PN.work` (working, at school) · ORBIT violet-white `PN.orbit` · CARE rose `PN.care` (hospital; also the stop
badge) · LIFE gold `PN.life` (birthdays, born today, 100+). Lime `C.lime` = numbers only.
Recurring devices: (1) **THE NIGHT MAP** — c0 (built), c1 (clocks pop over cities; night side dims 97 %; `utc` animates to 01:00 and 15:00
МСК: «стрелку сдвинуть»; the night RUNS around the planet on «бежит вокруг неё вместе с ночью»), c2 (plane icons over the map), c4 (work zone
lights up, Americas stay dark), c6 (the day/night line seen from orbit = real ISS footage, then back to our map), c7 (finale recap). Always
the same projection (`mapXY`) and the same moment `MOMENT` unless the script moves the clock. (2) **THE STOP CLOCK** — c0 built; c1 the hands
move to 01:00 and 15:00 then snap back to 12:00; c7 finale: the clock again, «стоп-кадр устарел» (the second hand starts running again!).
(3) **DOTS** — c0 «1 из 3?» (built); c1 «1 из 8» (каждый восьмой, 100 dots, 12 lit), «7 из 10», «1 из 15»; c2 «1 из 6 000»; c4 «8 из 10»;
c6 «10 человек» vs 1,3 млн. (4) **ICONS** on enumerations (one chip per narrated word).

## 1. Rules for every builder (owner's defect list, designed out from the start)
- **3D: none** (the one 3D shot is in c0). No ThreeCanvas, no `lib/DepthPhoto`, no `lib/bt/Earth`. 2.5D = `Depth25` (≤ 6 s per shot).
- **Subject on frame 0** of every shot: no empty/dark openings, no fades from black (dark cabin clips: lift with `Footage filter="brightness(…)"`
  like c0 0.02). Check stills at frame 0 AND the last frame of every shot.
- **No split-flap / random glyphs.** Numbers roll via `Counter`/`rollInt` (integers) or appear whole (`BigNumber`). Clock digits appear whole.
- **People**: faces only in passing, far or out of focus; hands, backs, silhouettes, crowds. Sleeping people only as silhouettes/far. Never
  caption a stranger as a named person. **Astronauts named in the script** (Дубров, Кикина, Тетерятников, Чжу Янчжу): NO portraits; names go
  on our `Tag`/`CitationCard` over exterior ISS / Earth-from-orbit footage. **No AI images or AI clips** (fetch.py / pximg.py refuse
  AI-tagged items; Pixabay «bedroom», «sleep», «night city», «subway» searches contain AI/anime clips — refuse them by eye too).
- **Medical** (c5): no patients' faces, no procedures, no blood: empty corridors, windows, hands with a clipboard, lights.
- **Births** (c7): only already-born babies (a tiny hand holding a finger), never a birth, never a maternity ward.
- **No brands / logos / Latin**: airline liveries and tail logos (crop/blur `lib/bt/BrandBlur`), cruise-line names on hulls, metro signs
  («Subte», station names), shop signs, NASA/agency insignia, flags on suits. Institutions go on a `CitationCard`/`Tag` in Russian
  («ИАТА», «Международный союз общественного транспорта», «МОТ», «ЮНЕСКО», «Всемирный банк», «ООН»).
- **Russian text only on screen.** Units «%», «км», «млн», «млрд» fine. No «WPP» in big type (small source line only, as c0).
- **Stock max 2 uses in the film, different trims.** c0 uses: Pixabay 142647 (wing above cloud tower), 6387 (crowd from above, frozen),
  9400 (night apartment blocks), 9005 (metro tunnel run), 22245 (blue wing in clouds); Coverr yhlqVHNJH0 (passenger at a dark window). Each
  of these may be used ONCE more (other trim): reserve 9400 and 6387 for the c7 recap, 9005 for c3. Check `studio/footage.json` (`pn/`).
- **Text**: ≥ 80 px from every edge, never overlapping; main words/numbers ≥ 65 px (`Caption` default 72), captions ≥ 38 px. Long Cyrillic
  lines: check the LAST frame. Map pins: `size` ≥ 0.55 only when the label stays ≥ 38 px after MapFrame zoom (0.55 × 40 × 2.3 ≈ 50 px ✓).
- **Number-heavy stretches** (c1 ≈ 1 млрд / 11–14 % / 97 из 100 / 13 % vs 59 % / 7 из 10 / 1 из 15 / треть; c2 1,26–1,43 млн / 1 из 6 000 /
  Москва–Сочи / 5,1 млрд / 160 в секунду; c3 58 млрд / 20 мин / 2 млн / 15 мин / 40 % / 5 % = 5 % / 700 тыс. / 37 млн / Антарктида < лайнер;
  c4 8 из 10 / 58 % / 1,4 млрд / 900 млн → 0,5 млрд / 300 млн / 273 млн; c5 18–20 млн / 12 vs < 1; c6 10 / 7 + 3 / 130 тыс. / 3 из 10 / год /
  1,5 ч / 16; c7 23 млн / 2 000 / 363 тыс. / 1 из 6 / 670 тыс. vs 363 тыс. / Люксембург): ≤ 12 s on one graphic, ≤ 2 numbers on screen at
  once, every number is an EVENT (dot lights, bar grows, counter rolls, map zone glows), back to footage within ≤ 8 s.
- Real plans 1–3 s (enumerations 0.8–1.2 s); graphic scenes 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row
  without a real shot between (one continuous scene is fine). Camera always drifts (`Footage` scale/pan, `MapFrame` zoom/drift, `Depth25`).
- **SFX** soft and sparse: `tools/pn/mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice (do not bypass). Episode sounds
  (`tools/pn/sfx_pn_c0.py`): `chip`, `num` (low thump under a big number), clock `tick`s that stop, freeze whoosh+thump, cabin `hum`, beds.
- Grades: wrap each shot in `<PnGrade look="map|sky|night|under|day|orbit">`; type and plates in `top`; darken footage under text with
  `Darken` (a layer, never a CSS filter on `<Footage>`; a `filter` prop on Footage is fine for exposure only).
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `PnChapterCard` 1.0 s → straight into the chapter's strongest shot.
- Finale: last image ≤ 1 s after «…одно слово.» (word ends ≈ 584.24 s); the film ends at 585.14 (frame 17554).

## 2. Set pieces (all 2D / 2.5D / footage — no new 3D)
| # | Set piece | Where | Means |
|---|---|---|---|
| SP1 | **ЧАСЫ НАД ГОРОДАМИ** — the night map, CityClocks pop left→right on each city: Москва 12:00 ☀, Лондон 09:00 ☀, Нью-Йорк 04:00 ☾, Лос-Анджелес 01:00 ☾, Сан-Паулу 06:00 ☾ | c1 54.3–63.4 | `NightMap` + `CityClock` (night prop) pinned via `mapXY` |
| SP2 | **МИЛЛИАРД СПИТ** — dots over the map: the night side's dots turn SLEEP indigo; «≈ 1 млрд», then «11–14 %», «1 из 8» (100 dots, 12 lit) | c1 64.2–86.1 | `NightMap` + `DotGrid`, `BigNumber` |
| SP3 | **97 ИЗ 100 — В АМЕРИКАХ** — 100 sleeping dots, 97 slide onto the Americas on the map | c1 86.9–92.3 | `DotGrid` + map |
| SP4 | **КТО ГДЕ ЖИВЁТ** — the 8,3 млрд bar splits into continents: Америки 13 % (indigo, night) vs Азия 59 % (day) | c1 96.4–107.4 | own 2D stacked bar (`lib/pn/a/`) |
| SP5 | **СДВИНЬ СТРЕЛКУ** — the stop clock turns to 01:00: the night line runs east over India/China, «7 из 10»; then to 15:00: «1 из 15»; back to 12:00 | c1 113.8–131.2 | `StopClock` + `NightMap utc` animated (`kf`) |
| SP6 | **НОЧЬ БЕЖИТ** — `utc` runs a full 24 h in ~4 s: the night band sweeps around the map; «⅓ — В СРЕДНЕМ ЗА СУТКИ» | c1 132.0–144.8 | `NightMap utc` 0→24 |
| SP7 | **ПОДПИСКА** — the night side dims; a 2D subscribe button (our drawing, NO YouTube UI) lights on the DAY side: «у вас отговорки нет» | c1 145.5–153.8 | map + own button |
| SP8 | **ЛЕТАЮЩИЙ ГОРОД** — hundreds of tiny plane icons over the map (denser over the Atlantic/Europe/Asia day side), «≈ 1,3 млн (1,26–1,43)» | c2 156.8–182.2 | `NightMap` + plane glyphs (`Icon plane` small, seeded) |
| SP9 | **ОЧЕРЕДЬ ДО СОЧИ** — on our map zoomed to European Russia: a line draws Красная площадь → Сочи, «≈ 1 300 км очереди» | c2 182.9–191.1 | `MapFrame` + SVG line (`mapXY`) |
| SP10 | **160 В СЕКУНДУ** — a counter of boardings rolls with a 1-second ticker: +160 in, −160 out | c2 195.5–206.3 | `Counter`, two arrows |
| SP11 | **НЕБО VS ПОДЗЕМКА** — the c0 split returns: sky ≈ 1,3 млн vs metro ≈ 2,2 млн, the metro bar wins (even at 15 min: 1,7 млн) | c3 223.1–248.8 | real split + `Bars` (`lib/pn/Money`) |
| SP12 | **40 %** — China 29 % + Japan 11 % of world metro trips as a stacked bar; then **5 % = 5 %** India vs Russia with population bars (10×) | c3 249.3–281.0 | `Bars` |
| SP13 | **ЛАЙНЕР И АНТАРКТИДА** — 2.5D cruise ship over a parallax sea (NO legible name), «≈ 700 тыс.»; then two silhouettes: continent (≈ 5 тыс.) < ship (≈ 8 тыс.) | c3 281.8–303.5 | `Depth25` + 2D |
| SP14 | **РАБОЧАЯ ЗОНА** — the map: everything in weekday 9–18 lights WORK green (84 %), Americas stay dark; a small 24-bar day chart peaks at 12:00 МСК | c4 306.6–318.7 | `NightMap` + own zone glow + bars |
| SP15 | **ЛАГОС · МОСКВА · ШАНХАЙ** — three 2.5D photos with CityClocks 10:00 / 11:5x «скоро обед» / 17:00 | c4 319.4–332.4 | `Depth25` + `CityClock` |
| SP16 | **ЗВОНОК В ИНДИИ** — one scene: a school bell (real) → counter 900 млн drops to «чуть больше 0,5 млрд»; the gap «> 300 млн ≈ США» | c4 350.8–380.2 | `Counter`, map outline of the USA as dots |
| SP17 | **КОЙКИ** — two bars: Япония > 12 на 1000 vs Чад/Нигер < 1 | c5 415.2–423.3 | `Bars` |
| SP18 | **ДЕСЯТЬ** — 10 ORBIT dots high above the map (7 МКС + 3 Тяньгун), 1,3 млн SKY dots below: «1 : 130 000»; armrest joke | c6 434.4–451.7 | `DotGrid` + map |
| SP19 | **ЛИНИЯ С ОРБИТЫ** — real ISS footage of the terminator (NASA, PD) → match-cut to our map's day/night line | c6 468.4–487.1 | footage + `NightMap` |
| SP20 | **ВЫ В КАДРЕ** — recap of c0 freeze + clock, then the five icons (moon, plane, metro, work, desk) + «ГОРОД + ОДНО СЛОВО» | c7 559.7–584.2 | `FreezeFx`, `IconRow` |

## 3. The built cold open (`pn_c0`, 0.00–53.90, 1617 frames)
| shot | frames | film s | narration | picture |
|---|---|---|---|---|
| 0.01 wing | 0–138 | 0.00–4.60 | «Прямо сейчас над вашей головой летит целая Эстония.» | real: wing above a cloud tower (142647); «ПРЯМО СЕЙЧАС» + «НАД ВАМИ ЛЕТИТ ЦЕЛАЯ ЭСТОНИЯ» |
| 0.02 air | 138–318 | 4.60–10.60 | «Примерно миллион триста тысяч человек сидят в креслах самолётов, большинство выше облаков.» | real: passenger at a dark window (Coverr yhlqVHNJH0, brightened, no face); «≈ 1,3 млн» on «миллион»; tag «БОЛЬШИНСТВО ВЫШЕ ОБЛАКОВ» |
| 0.03 estonia | 318–418 | 10.60–13.93 | «Почти столько живёт во всей Эстонии.» | 2D: our map zoomed to the Baltic, pin ЭСТОНИЯ; «1,36 млн» vs tag «≈ 1,3 млн в воздухе» |
| 0.04 freeze | 418–597 | 13.93–19.90 | «Давайте остановим время. Обычная декабрьская среда, ровно двенадцать часов по Москве.» | real crowd from above (6387) FREEZES on «время» (white pulse, colour drains); «СТОП-КАДР»; the stop clock stops at 12:00 on «двенадцать» |
| 0.05 earth | 597–717 | 19.90–23.90 | «Восемь миллиардов триста миллионов человек замирают там, где были.» | **THE ONE 3D SHOT**: Earth at 09:00 UTC, real day/night line; camera drifts west and stops on «замирают»; «8,3 млрд» |
| 0.06 who | 717–894 | 23.90–29.80 | «Мы прикинули, где сейчас они все: кто спит, кто летит, кто за партой.» | 2D night map; chips moon (Америка), plane (Атлантика), desk (Индия) on the three words |
| 0.07 third | 894–996 | 29.80–33.20 | «Кажется, что сейчас спит треть человечества.» | real: night apartment blocks (9400); «СПИТ ТРЕТЬ ЧЕЛОВЕЧЕСТВА?» |
| 0.08 where | 996–1167 | 33.20–38.90 | «А сколько на самом деле? И почему почти все спящие собрались в одной части света?» | 2D: 100 dots, 33 indigo, «1 ИЗ 3?» «?» → the night map, a big indigo «?» over the Americas, «В ОДНОЙ ЧАСТИ СВЕТА?» |
| 0.09 skyunder | 1167–1278 | 38.90–42.60 | «Где сейчас больше людей, в небе или под землёй?» | split: clouds (22245) / metro tunnel (9005); «В НЕБЕ?» / «ПОД ЗЕМЛЁЙ?» on the words |
| 0.10 ages | 1278–1553 | 42.60–51.77 | «А в конце вы узнаете, кого … больше: тех, кому сто лет и больше, или тех, кому меньше одного дня.» | 2D: «В КОНЦЕ ВЫПУСКА» + two dashed empty «?» counters from frame 0; «КОГО НА ЗЕМЛЕ БОЛЬШЕ?» and chips cake «100 ЛЕТ И БОЛЬШЕ» / baby «МЕНЬШЕ 1 ДНЯ» on «кого»; each «?» glows on its words |
| 0.11 title | 1553–1617 | 51.77–53.90 | (no voice) | title «МЫ ОСТАНОВИЛИ ВРЕМЯ. / ГДЕ СЕЙЧАС ВСЕ / 8 МИЛЛИАРДОВ ЛЮДЕЙ?» over the night map → П2 flash |

## 4. Chapters 1–7, shot by shot (film s; ASR sentence spans; cut in the pause right before each sentence unless noted)

### Chapter 1 — КТО СПИТ (53.91–156.20, `pn_c1`, builder A, TOTAL 3069)
| # | film s | narration | picture |
|---|---|---|---|
| 1.00 | 53.91–54.91 | (card) | `PnChapterCard number="1" title="КТО СПИТ"` over the blurred night map |
| 1.01 | 54.3–63.4 | «В Москве полдень, в Лондоне девять утра. А в Нью-Йорке четыре часа ночи, в Лос-Анджелесе час ночи, в Сан-Паулу шесть утра.» | SP1: the night map, `MapFrame` pans east→west with the words; `CityClock` per city on its word (Москва 12:00 sun, Лондон 09:00 sun, Нью-Йорк 04:00 moon, Лос-Анджелес 01:00 moon, Сан-Паулу 06:00 moon). Optional 1 s real cut-ins: a sunny street (day) / a night skyline (Americas) between the clocks |
| 1.02 | 64.2–68.2 | «Мы взяли каждую страну, её часовой пояс и обычный сон:» | 2D: the map tiles into country cells / time-zone stripes (vertical bands every 15°, our drawing) |
| 1.03 | 68.6–73.7 | «взрослые ложатся около одиннадцати и спят часов семь-восемь, дети дольше.» | real: night window from outside, a single lamp goes off (silhouette) → tag «23:00 · 7–8 ЧАСОВ СНА» |
| 1.04 | 74.3–77.9 | «Модель упрощённая, без ночных смен и дневного сна.» | 2D card «НАША МОДЕЛЬ» with two struck chips «НОЧНЫЕ СМЕНЫ», «ДНЕВНОЙ СОН» (`Strike`) |
| 1.05 | 77.9–86.1 | «Вышло, что спит около миллиарда человек. При разных допущениях от одиннадцати до четырнадцати процентов, примерно каждый восьмой.» | SP2: dots over the map, night side dots → indigo; «≈ 1 млрд» on «миллиарда» (≈ 79.6); «11–14 %» small; then 100 dots, 12 lit «1 ИЗ 8»; label «наш расчёт: ООН WPP 2024 + модель сна» |
| 1.06 | 86.9–92.3 | «И почти все они, девяносто семь человек из ста, в Северной и Южной Америке.» | SP3: 100 indigo dots, 97 fly onto the Americas; «97 из 100» on «97» |
| 1.07 | 93.0–96.0 | «Почему так мало? Всё решает, где живут люди.» | real: dense day crowd (Asia, from above, other than 6387) → Caption «ВСЁ РЕШАЕТ, ГДЕ ЖИВУТ ЛЮДИ» |
| 1.08 | 96.4–107.4 | «В обеих Америках чуть больше миллиарда человек, примерно каждый восьмой житель Земли. А в Азии почти шестьдесят процентов человечества, и у неё сейчас день или вечер.» | SP4: the 8,3 млрд bar splits; Америки «13 %» (indigo) on «миллиарда», Азия «59 %» (day gold) on «шестьдесят»; the map behind: Asia in day/dusk |
| 1.09 | 107.7–113.0 | «В России спать пока рано: в Калининграде одиннадцать утра, на Камчатке девять вечера.» | map zoomed on Russia: two `CityClock`s Калининград 11:00 sun, Камчатка 21:00 moon (Petropavlovsk is past sunset ✓); optional 1 s real: Kamchatka volcano at dusk (Pixabay) |
| 1.10 | 113.8–124.6 | «Но стоит сдвинуть стрелку, и картина переворачивается. В час ночи по Москве, по той же модели, спят уже семь человек из десяти: ночь накрывает Индию и Китай.» | SP5: `StopClock` hands spin to 01:00 on «сдвинуть стрелку»; `NightMap utc` 9 → 22 (01:00 МСК): night slides over India/China; «7 из 10» (dots) on «семь»; small «наша модель» |
| 1.11 | 125.1–131.2 | «А около трёх-четырёх часов дня по Москве почти никто не спит, только один человек из пятнадцати.» | same map `utc` → 12.5 (15:30 МСК): night shrinks to the Pacific; «1 из 15» on «одного». Real 1 s: busy afternoon street (between graphics) |
| 1.12 | 132.0–144.8 | «В среднем за сутки, конечно, выходит та самая треть: мы ведь и заложили в модель сон около трети суток. Просто эта треть не размазана по планете, а бежит вокруг неё вместе с ночью.» | real 2 s: timelapse day→night city → SP6: `utc` runs 24 h in ~4 s, the night band sweeps the map on «бежит вокруг неё»; «⅓ В СРЕДНЕМ — ПОТОМУ ЧТО ТАК ЗАЛОЖИЛИ» small |
| 1.13 | 145.5–153.8 | «В нашем стоп-кадре почти миллиард человек спит и при всём желании не может подписаться на канал. У вас такой отговорки нет.» | SP7: map back at 12:00; night side dims; our 2D subscribe button (no YouTube UI) pops on the DAY side on «подписаться»; tag «У ВАС ОТГОВОРКИ НЕТ» on «у вас» |
| 1.14 | 153.8–156.20 | (gap) | tail of 1.13 → `out:"flash"` |

### Chapter 2 — ГОРОД В НЕБЕ (156.20–222.42, `pn_c2`, builder A, TOTAL 1987)
| # | film s | narration | picture |
|---|---|---|---|
| 2.00 | 156.20–157.20 | (card) | card «2 · ГОРОД В НЕБЕ» over blurred clouds |
| 2.01 | 156.8–158.1 | «Теперь небо.» | real: plane crossing a blue sky (1 s, contrail; no livery legible) |
| 2.02 | 158.5–166.0 | «Международная ассоциация воздушного транспорта, ИАТА, считает, сколько километров за месяц налетали все пассажиры мира.» | real 2 s: departures hall from above (no legible boards) → 2D `CitationCard` «ИАТА · пассажиро-километры, декабрь 2025: 799 млрд» (small), counter of km rolls |
| 2.03 | 166.6–170.9 | «Делим на часы и на скорость самолёта, около восьмисот километров в час.» | 2D: formula as three chips «КМ ÷ ЧАСЫ ÷ 800 КМ/Ч» landing on the words; «800 км/ч — наше допущение» |
| 2.04 | 171.4–182.2 | «Скорость мы взяли сами, поэтому честно будет так: от миллиона двухсот шестидесяти до миллиона четырёхсот тридцати тысяч человек. Примерно один из шести тысяч жителей Земли.» | SP8: plane glyphs over the night map; «≈ 1,3 млн» with range bar «1,26–1,43 млн» on the numbers; «1 из 6 000» as a tag on «один из» |
| 2.05 | 182.9–191.1 | «Представьте, что все они встали в очередь на посадку, по метру на человека. Очередь протянулась бы от Красной площади почти до Сочи.» | real 1.5 s: a boarding queue from behind → SP9: map of European Russia, line draws Москва → Сочи on «протянулась», «≈ 1 300 км» (наш расчёт; по прямой ≈ 1 360 км) |
| 2.06 | 191.5–206.3 | «И эта летающая Эстония всё время меняет жителей. В двадцать шестом году ИАТА ждёт пять миллиардов сто миллионов перевозок. Каждую секунду в самолёт садятся примерно сто шестьдесят человек, а другие сто шестьдесят выходят.» | real: jet bridge walking (backs) → «5,1 млрд» (прогноз ИАТА от 7.06.2026) → SP10: counter «+160 в секунду» in, «−160» out with a 1-s ticker |
| 2.07 | 207.1–213.8 | «Как раз сейчас в Лондоне и Париже, где девять-десять утра, садятся многие ночные рейсы из Америки.» | real: plane landing in morning light → `CityClock` Лондон 09:00 / Париж 10:00 |
| 2.08 | 214.2–220.0 | «Кто-то проснулся прямо в кресле и ещё не знает, что в небе сейчас не самая большая толпа.» | real: window shade opening / sunrise through a cabin window (no face) → tag «НЕ САМАЯ БОЛЬШАЯ ТОЛПА…» (hook into c3) |
| 2.09 | 220.0–222.42 | (gap) | tail → flash |

### Chapter 3 — ПОД ЗЕМЛЁЙ И НА ВОДЕ (222.42–305.85, `pn_c3`, builder A, TOTAL 2503)
| # | film s | narration | picture |
|---|---|---|---|
| 3.00 | 222.42–223.42 | (card) | card «3 · ПОД ЗЕМЛЁЙ И НА ВОДЕ» (`size={84}`) over a blurred tunnel |
| 3.01 | 223.1–228.4 | «Помните вопрос: где больше людей, в небе или под землёй? Под землёй.» | SP11 open: the c0 split again (clouds / tunnel, 9005 other trim) → on «Под землёй» the metro half takes the full frame |
| 3.02 | 228.8–236.9 | «По данным Международного союза общественного транспорта, за двадцать третий год в метро мира совершили пятьдесят восемь миллиардов поездок.» | real: metro escalator crowd (backs) → `CitationCard` (Russian name) + «58 млрд поездок · 2023» |
| 3.03 | 237.2–248.8 | «Если одна поездка в вагоне длится минут двадцать, а это наше допущение, то в метро в среднем больше двух миллионов человек. Даже при пятнадцати минутах выходит больше, чем в небе.» | real: train interior, passengers far/backs → SP11 bars: SKY «≈ 1,3 млн» vs METRO «≈ 2,2 млн» (20 мин), then «1,7 млн при 15 мин» still longer |
| 3.04 | 249.3–262.3 | «А сейчас их, скорее всего, ещё больше: в Пекине пять вечера, в Токио шесть, там вечерний час пик. А Китай и Япония вместе дают сорок процентов всех поездок в метро планеты.» | `CityClock` Пекин 17:00, Токио 18:00 over real rush-hour platform (no legible signs) → SP12 stacked bar 29 % + 11 % = «40 %» |
| 3.05 | 263.0–281.0 | «На Индию приходится пять процентов … на Россию тоже пять. Хотя людей в Индии в десять раз больше. Причина: … электричек Мумбаи в статистику метро не входят.» | SP12: «5 % = 5 %» two equal bars; population bars 10× under them on «в десять раз»; real 1.5 s: a modern elevated metro (India, no signs) → crowded suburban train door (Mumbai-like, far) with tag «НЕ В СТАТИСТИКЕ МЕТРО» |
| 3.06 | 281.8–293.2 | «Ещё около семисот тысяч человек качаются на волнах на круизных лайнерах. Столько выходит в среднем, если тридцать семь миллионов пассажиров в прошлом году плавали примерно по неделе.» | SP13: 2.5D cruise ship at sea (aerial, NO name legible — `BrandBlur`) «≈ 700 тыс.» on «семисот»; small «37 млн × 7 дней / 365 — наш расчёт» |
| 3.07 | 293.9–303.5 | «А во всей Антарктиде сейчас меньше людей, чем помещается на один самый большой круизный лайнер. Зато солнце у них в декабре почти не заходит.» | real: Antarctic station / ice (Wikimedia PD/CC or Pixabay) → SP13 2D: two silhouettes ≈ 5 тыс. < ≈ 8 тыс.; on «солнце» back to our map: Antarctica fully in daylight (the night map shows it!) |
| 3.08 | 303.5–305.85 | (gap) | tail → flash |

### Chapter 4 — РАБОЧИЙ ПОЛДЕНЬ (305.85–398.00, `pn_c4`, builder B, TOTAL 2764)
| # | film s | narration | picture |
|---|---|---|---|
| 4.00 | 305.85–306.85 | (card) | card «4 · РАБОЧИЙ ПОЛДЕНЬ» (`size={84}`) over a blurred market |
| 4.01 | 306.6–308.6 | «А остальная планета работает.» | real: fast montage 3 × 0.7 s (port cranes / market hands / office from behind) |
| 4.02 | 309.0–318.7 | «По нашему расчёту, полдень по Москве как раз самый рабочий час на Земле: восемь человек из десяти живут там, где сейчас будний день и рабочие часы.» | SP14: map, work zone glows WORK green, Americas dark; «84 %» → «8 из 10» dots on «восемь»; a small 24-bar chart peaking at 12:00 («наш расчёт») |
| 4.03 | 319.4–332.4 | «В Лагосе десять утра, офисы и рынки уже работают. В Москве скоро обед. В Шанхае пять вечера, рабочий день подходит к концу. И только обе Америки ещё спят или просыпаются.» | SP15: three 2.5D photos (Lagos business district, Moscow office lunch, Shanghai evening — no logos) with `CityClock` 10:00 / 12:00 / 17:00; then the map: the Americas in night |
| 4.04 | 333.0–349.9 | «Но для большинства работа совсем не похожа на офис. По оценке Международной организации труда, больше половины работающих людей мира заняты неофициально: без договора, отпуска и больничного. Особенно часто так работают в сельском хозяйстве.» | real: farmer in a field (hands/back), street vendor (far), construction → «58 %» (МОТ, 2024) on «больше половины»; three struck chips «ДОГОВОР», «ОТПУСК», «БОЛЬНИЧНЫЙ» on the words; real field to end |
| 4.05 | 350.8–380.2 | «А сколько детей сейчас за партой, точно не скажет никто. В школах мира, по данным ЮНЕСКО, в двадцать четвёртом году учились миллиард четыреста миллионов … Если уроки там ещё идут … около девятисот миллионов. Если уже закончились, чуть больше полумиллиарда. Разница больше трёхсот миллионов, почти целые Соединённые Штаты, и всё решает расписание уроков.» | SP16 (≤ 12 s per graphic, real in between): real classroom from behind → «1,4 млрд учеников · 2024» → `CityClock` Индия 14:30 → real school bell / children running out (far) → counter «≈ 900 млн» drops to «≈ 0,55 млрд» («грубая модель») → «> 300 млн ≈ США» with a dot-outline of the USA |
| 4.06 | 380.8–395.6 | «А двести семьдесят три миллиона детей и подростков не ходят в школу вовсе. По данным ЮНЕСКО, их число растёт уже седьмой год подряд. Одна из главных причин: быстрый рост населения, особенно в Африке к югу от Сахары.» | real: empty school desk → «273 млн» (ЮНЕСКО, 2024) on «двести семьдесят три»; 7 small rising bars «7-Й ГОД ПОДРЯД»; real: rural school building / children walking far (no faces) |
| 4.07 | 395.6–398.00 | (gap) | tail → flash |

### Chapter 5 — САМЫЕ ТИХИЕ ЦИФРЫ (398.00–433.76, `pn_c5`, builder B, TOTAL 1073)
| # | film s | narration | picture |
|---|---|---|---|
| 5.00 | 398.00–399.00 | (card) | card «5 · САМЫЕ ТИХИЕ ЦИФРЫ» (`size={84}`) over a blurred hospital corridor |
| 5.01 | 398.6–403.3 | «Есть люди, которые сейчас ни в дороге, ни на работе.» | real: empty hospital corridor, slow push (no people close) |
| 5.02 | 403.7–414.6 | «По нашей грубой оценке, от восемнадцати до двадцати миллионов человек лежат в больнице. Мы взяли число коек в мире и заполняемость, как в развитых странах.» | real: hospital window at night → «≈ 18–20 млн» on «восемнадцати»; small «3,0–3,3 койки на 1000 × 72 % (Всемирный банк; ОЭСР) — наш расчёт»; `IconChip hospital` |
| 5.03 | 415.2–423.3 | «И койки на планете распределены очень неровно. В Японии их больше двенадцати на тысячу жителей, а в Чаде и Нигере меньше одной.» | SP17: two bars «> 12 · Япония (2022)» vs «< 1 · Чад, Нигер (2020)» on the words; map pins JP vs TD/NE |
| 5.04 | 423.9–431.3 | «В Чикаго три часа ночи, медсестра идёт по тихому коридору. А в Дели половина третьего дня и дневной обход.» | split frame: left night corridor + `CityClock` Чикаго 03:00 moon; right daylight corridor + Дели 14:30 sun (hands/backs only) |
| 5.05 | 431.3–433.76 | (gap) | tail → flash |

### Chapter 6 — ДЕСЯТЬ НАД ВСЕМИ (433.76–489.47, `pn_c6`, builder B, TOTAL 1671)
| # | film s | narration | picture |
|---|---|---|---|
| 6.00 | 433.76–434.76 | (card) | card «6 · ДЕСЯТЬ НАД ВСЕМИ» (`size={84}`) over blurred Earth-from-orbit footage |
| 6.01 | 434.4–443.2 | «Выше всех в нашем стоп-кадре всего десять человек. Семеро на Международной космической станции, трое на китайской станции Тяньгун.» | real: ISS exterior over Earth (NASA, PD; no insignia close) → SP18: 10 ORBIT dots high over the map, «10» on «десять», split «7 · МКС» / «3 · ТЯНЬГУН» (2D `Icon station`; no Chinese footage unless PD/CC) |
| 6.02 | 443.6–451.7 | «На каждого из них приходится примерно сто тридцать тысяч человек в самолётах. И только у этих десяти никто не спорит за подлокотник.» | SP18: under the 10 dots, a dense SKY field «≈ 130 000 на одного»; joke: real 1 s cabin armrest / elbows (no faces) → `Caption` «НИКТО НЕ СПОРИТ ЗА ПОДЛОКОТНИК» |
| 6.03 | 452.5–460.1 | «Трое из них россияне: Пётр Дубров, Анна Кикина и Сергей Тетерятников. И командует станцией сейчас Дубров.» | real: ISS exterior / Soyuz docking (NASA, PD) → 3 name `Tag`s (no portraits) + «3 из 10»; «КОМАНДИР МКС — ДУБРОВ» on «командует» |
| 6.04 | 460.6–467.6 | «А на китайской станции космонавт Чжу Янчжу, по плану, проведёт на орбите целый год, впервые для Китая.» | 2D: a 365-day calendar ring filling on «целый год», tag «ЧЖУ ЯНЧЖУ · ПЕРВЫЙ ГОДОВОЙ ПОЛЁТ КИТАЯ (по плану)» |
| 6.05 | 468.4–487.1 | «Станция облетает Землю примерно за полтора часа. За сутки экипаж видит около шестнадцати рассветов и закатов. И они видят своими глазами всю линию, которая делит наш стоп-кадр: день … и ночь, где спит почти миллиард, почти весь в обеих Америках.» | SP19: real ISS orbit footage (NASA, PD) «≈ 1,5 ч» → sunrise from orbit «≈ 16 рассветов в сутки» (16 ticks) → the terminator in real footage → MATCH-CUT to our `NightMap` line; «ДЕНЬ» (work green) / «НОЧЬ · ≈ 1 МЛРД СПИТ» (indigo) labels on the words |
| 6.06 | 487.1–489.47 | (gap) | tail → flash |

### Chapter 7 — ВЫ В ЭТОМ КАДРЕ (489.47–585.14, `pn_c7`, builder B, TOTAL 2870)
| # | film s | narration | picture |
|---|---|---|---|
| 7.00 | 489.47–490.47 | (card) | card «7 · ВЫ В ЭТОМ КАДРЕ» (`size={84}`) over the blurred frozen crowd |
| 7.01 | 490.4–495.3 | «Вернёмся вниз. Сегодня день рождения примерно у двадцати трёх миллионов человек.» | real: candles on a cake / friends from behind → «≈ 23 млн» (наш расчёт: население / 365) on «двадцати трёх» (gold) |
| 7.02 | 496.1–503.4 | «А пока идёт это видео, родятся больше двух тысяч человек. Наш стоп-кадр устарел, ещё не закончившись.» | 2D: counter rolls to «> 2 000» (наш расчёт); the c0 `StopClock` — its second hand STARTS running again on «устарел» (joke beat) |
| 7.03 | 504.1–520.5 | «За последние сутки на Земле родились около трёхсот шестидесяти трёх тысяч человек. Все они … младше одного дня. Больше чем каждый шестой из них родился в Индии. Следом идут Китай и Нигерия, почти вровень, а потом Пакистан.» | real: a baby's hand holding a finger (only) → «≈ 363 тыс.» → map: gold dots in India (1 из 6), China, Nigeria, Pakistan pop in order on the names |
| 7.04 | 521.2–535.9 | «А теперь обещанный вопрос. Людей, которым сто лет и больше … около шестисот семидесяти тысяч. Это почти вдвое больше, чем тех, кому меньше одного дня. Столетних на Земле уже почти целый Люксембург.» | the c0 «100+ / < 1 дня» layout (`Ages` in `pn_c0/scenes/Graphic.tsx`) answers: «≈ 672 тыс.» on the cake side, «≈ 363 тыс.» on the baby side, a bar ×2; then «≈ ЛЮКСЕМБУРГ (691 тыс.)» |
| 7.05 | 536.5–559.8 | «В одном и том же полдне кто-то делает первый вдох, а кто-то отмечает сто первый день рождения. Между ними целая жизнь, и все мы где-то на этой линии.» + **MUSIC PAUSE 547.27–559.81** | real: old and young hands (or two hands cut together), very slow push; on «на этой линии» a thin gold line draws between them; **pause: no text**, keep the push, maybe one soft cut to the second hand clip |
| 7.06 | 559.7–566.8 | «Почти миллиард спит. Десять смотрят сверху. И никто из восьми миллиардов не знает, что попал в наш стоп-кадр.» | recap fast cuts: night city (9400 other trim) / ISS / frozen crowd (6387 other trim) with the stop clock |
| 7.07 | 567.5–572.5 | «Кроме вас. Вы тоже в этом кадре: один из тех, кто не спит, а смотрит в экран.» | real: a face lit by a screen in the dark, from behind/side (no face legible) or a phone screen glow; tag «ВЫ В КАДРЕ» |
| 7.08 | 573.2–584.2 | «А где вы в этом кадре? В среду в полдень по Москве вы спите, летите, едете в метро, работаете или сидите за партой? Напишите свой город и одно слово.» | SP20: five icons on the five words (moon, plane, metro, work, desk); «ГОРОД + ОДНО СЛОВО» on «напишите» |
| 7.09 | 584.2–585.14 | (end) | hold ≤ 1 s; film ends at frame 17554 |

## 5. Kit (`src/lib/pn/`, director's; extend with OPTIONAL props only, or copy into `lib/pn/a|b/`)
- `theme.ts` — palette `PN` (sleep, sky, under, work, orbit, care, life), `TYPE`, `MOMENT` ({utc: 9, decl: −22.9, label}), `kf`, `clamp`, `rng`.
- `Grade.tsx` — `PnGrade look="map|sky|night|under|day|orbit"`, `PnBg`, `Darken` (from nd).
- `NightMap.tsx` — `NightMap` (w, utc, decl, pins `{lat, lon, label, sub, color, at, side, size}`, night, line, nightTint, children), `MapFrame`
  (focus [lon, lat], zoom [from,to], drift, dur; map width inside = 2160), `mapXY(lat, lon, w)`, `isNight`, `terminatorLat`, `subsolarLon`.
  Textures `public/pn/img/earth_day.jpg` (4096×2048) / `earth_night.jpg` (2048×1024), NASA PD (hard links of `public/ws/img`). Zoom > 2.6
  gets soft (texture limit): keep city-level shots as real footage.
- `Clock.tsx` — `StopClock` (at, stopAt, size, label), `CityClock` (city, time, night), `FreezeFx` (at: real footage freezes), `PauseBadge`.
- `Icons.tsx` — `Icon`/`IconChip`/`IconRow`: plane, moon, bed, metro, ship, desk, work, hospital, station, baby, cake, globe, clock, sun,
  person, check, cross, phone, pin.
- `DotGrid.tsx` (from nd: n, cols, cell, lit, litAt, litColor, ring), `Money.tsx` (`Bars`, `PriceTag`, `Stamp`), `Depth25.tsx`.
- `Type.tsx` — `Kicker`, `Strike`, `Caption` (sky accent; pass `hlColor` to change), `Counter`, `BigNumber`, `ClockPlate`, `Tag`, `Leader`,
  `rollInt`, `thin`, `CitationCard`, `Plate`, `PnChapterCard`, `OutlineText`.
Look-dev board: composition `PN-Kit` (`src/pn/KitTest.tsx`).

## 6. Footage
Pixabay (env `PIXABAY_API_KEY`, never print it), Coverr (proxy key; ids are case-sensitive: `yhlq…` is a lower-case L), Wikimedia Commons
PD/CC only, **NASA** (images.nasa.gov / nasa.gov video, public domain; credit «NASA») via `fetch.py url <mp4> <name> <ss> <dur> 1 pn_cN "NASA"
<page> "Public domain (NASA)"`. Everything goes through `tools/pn/fetch.py` (registers `studio/footage.json`, validates JSON). Names
`cN_<what>`. Searches that worked: «airplane window clouds», «crowd crossing street», «subway train arriving platform», «night city lights
window». Expect AI/anime results for «sleeping», «bedroom», «night city», «subway girl» — refuse. Airline tails/liveries and cruise names must
not be legible. Delete raw downloads right after prep (`rm` the literal file path).

## 7. Audio
- Voice: `people_now/vo_clone/vo.mp3` (585.14 s, −16 LUFS, never changed).
- Music: ONE bed `people_now/music_full.wav` (`tools/pn/music_bed.py`), Mixkit Stock Music Free License (commercial use incl. YouTube, no
  attribution required): 563 «Red Lights Adhafera» (Eugenio Mininni) 0–156.2 · 548 «A Voice from The Past» (Eugenio Mininni) 151.2–305.9 ·
  616 «What it Takes» (Eugenio Mininni) 300.9–489.5 · 599 «Possible Dreams» (Eugenio Mininni) 484.5–end (its natural ending). 5 s
  crossfades just before the cards of ch.2, ch.4, ch.7. Music pause 547.8–559.8 gets +3 dB.
- SFX: `tools/pn/sfx_pn_cN.py` like `sfx_pn_c0.py`; `mix_audio.py` keeps SFX ≥ 18 dB under the voice, −14 LUFS per chapter.

## 8. Render
`tools/pn/render_pn.sh pn_cN` (chunked, resumable; `BUNDLE=` reuses a bundle; `CONC=2`, `nice -n 10`, one worker per builder). Output
`ru_geo/studio/out/episodes/people_now/pn_cN.mp4`.
