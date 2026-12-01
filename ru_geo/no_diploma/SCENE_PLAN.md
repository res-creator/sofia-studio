# SCENE PLAN: «Требовать диплом перестали. А без диплома всё равно не берут» (director pass, 01.12.2026)

Builders' working document. Binding: **owner's decision 30.11** (`ru_geo/HANDOFF_MYSL.md`, last section): **ZERO 3D** (no ThreeCanvas;
`lib/DepthPhoto` renders BLACK in this headless Chromium anyway). Everything is real footage, **2.5D via `lib/nd/Depth25`** (real photo →
`tools/depth.py image` → `tools/nd/layers.py` → CSS layers), and fast 2D graphics, above all the episode's signature devices: **OUR drawn JOB AD**
with the line «Высшее образование обязательно» (`JobAd`), **THE ⌫ KEY** (`DeleteKey`), **PEOPLE AS DOTS** (`DotGrid`), **$ → ₽ tags**
(`UsdRubTag`), **«ДВОЙНИК»** (`TwinPair`, faceless, max 3 scenes) and paper **citation cards**. No other character, no figurine: the viewer
is «вы». Tone: curious, clear, a little ironic, never preachy.
**No brands/logos legible, no real job-site UI (hh.ru, LinkedIn…): every vacancy on screen is OUR drawing. No news clips, no politicians
(Maryland = a state-house building as architecture at most, no governor), no university crests readable, no hospital gore.**
Bar for the whole film = the built cold open `ru_geo/studio/out/episodes/no_diploma/nd_c0.mp4` (source `studio/src/chapters/nd_c0/`,
contact sheet `no_diploma/review/nd_c0_contact.jpg`). Visual rules otherwise as `ru_geo/docs/VISUAL_STANDARD.md` (type, pacing, П2 flash).

Times are FILM seconds (= `vo_clone/vo.mp3` seconds, **567.70 s**, 30 fps → **17 031 frames**). Cut on real pauses: `no_diploma/pauses.txt`
(silencedetect −38 dB / 0.18 s) and word starts `no_diploma/words.json` ([start, end, word], faster-whisper small, ±0.1 s; numbers come out as
digits; «Нэйчер» comes out as «Nature»; the first word after a long silence can be ~0.5 s early (e.g. «Вы@0.00» in c0: trust the pause end).
Sentence times below are ASR sentence spans (± 0.2 s): **re-check every cut in words.json/pauses.txt**. `film.json` captions are estimates,
never cut on them. `env.json` = voice loudness per frame. Narration never changes. On-screen numbers = narrated numbers with the same hedges
(«примерно», «почти», «больше», «≈») and «наш расчёт» where SCRIPT says so. Facts: `RESEARCH.md` (section «Источники подписей v2»), SCRIPT cue
lines `>> {"big":…}` (= the EXACT on-screen number + label), maths `calc/calc_out.txt`, critics + fact-check `review/`.

Voice: fish.audio clone of the channel voice (`voices_free/make_clone_vo.py`, read-forms in `no_diploma/vo_subs.json`: «Nature» → «Нэйчер»,
«от айти» → «от ай-ти» because the first take fused into «отойти»; re-checked with faster-whisper medium). vo_check: all 36 paragraphs OK
(the 4 «CHECK» flags are digit/punctuation artefacts only, see `vo_clone/check.txt`).

## Chapters (film s → frame)
| # | chapter | start s | frame | length | TOTAL frames | builder |
|---|---|---|---|---|---|---|
| 0 | ХОЛОДНЫЙ СТАРТ | 0.00 | 0 | 65.41 s | 1962 | director — BUILT (`nd_c0`) |
| 1 | БУМАЖНЫЙ ПОТОЛОК | 65.41 | 1962 | 73.32 s | 2200 | A (`nd_c1`) |
| 2 | ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА | 138.73 | 4162 | 84.55 s | 2536 | A (`nd_c2`) |
| 3 | ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ | 223.28 | 6698 | 64.36 s | 1931 | A (`nd_c3`) |
| 4 | ОДИН ИЗ СЕМИСОТ | 287.64 | 8629 | 86.77 s | 2603 | B (`nd_c4`) |
| 5 | А В РОССИИ? | 374.41 | 11232 | 81.32 s | 2440 | B (`nd_c5`) |
| 6 | ГДЕ ДИПЛОМ НЕ ОБОЙТИ | 455.73 | 13672 | 67.73 s | 2032 | B (`nd_c6`) |
| 7 | ЦЕНА ОДНОЙ СТРОЧКИ | 523.46 | 15704 | 44.24 s → end 567.70 (frame 17031) | 1327 | B (`nd_c7`) |

Each chapter's voice starts ~1.0 s after the chapter time (the card sits in that gap): FILM_FROM = round(start × 30), TOTAL = next chapter's
frame − FILM_FROM (table). The previous chapter's last shot has `out: "flash"`. Card titles: «ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА», «ЧЕГО ЭТА ЦИФРА НЕ
ЗНАЧИТ», «ГДЕ ДИПЛОМ НЕ ОБОЙТИ», «ЦЕНА ОДНОЙ СТРОЧКИ» need `size={80}`–`{84}` (or two lines); «БУМАЖНЫЙ ПОТОЛОК», «ОДИН ИЗ СЕМИСОТ», «А В
РОССИИ?» `size={96}`; check the LAST frame.

**Music pauses: none.** The script has no `>> {"pause":N}` lines; the 2.6 s chapter gaps carry the music. Music = one bed
`no_diploma/music_full.wav` (4 Mixkit tracks, see §7).

## 0. The film in one paragraph
A data story about **one line in a job ad**. Five worlds: **NIGHT** (a laptop at night, hands, the private job search; grade `night`),
**OFFICE** (real offices, corridors, hiring, crowds; cool neutral; grade `office`), **WORK** (skilled hands: workshop, warehouse, trucks,
electricians, hospital corridors, building sites; warm; grade `work`), **AD** (the signature 2D world on cool slate `NdBg`: the job ad, the
⌫ key, dot grids, the twins, counters, bars; grade `ad`) and **RU** (Moscow City / a university building / a factory shift; grade `office`/`work`
+ gold ruble tags). Colours ARE the argument: LINE crimson `ND.line` (the diploma line = the paper ceiling) · OPEN green `ND.open` (a person
WITHOUT a diploma who got in, the erased line, the open door) · GRAD blue `ND.grad` (a diploma holder, the graduate «рядом») · TWIN grey
`ND.twin` (the double) · RUB gold `ND.rub` · LAW steel `ND.law` (laws, licences, реестр). Lime `C.lime` = numbers only.
Recurring devices: (1) **THE AD** (`JobAd`): c0 the line lights up and is backspaced; c1 the logistics ad (76 % of ads demand it); c1 the
channel's own «ad» with the line struck (subscribe gag); c4 the «рерайт» ad («Диплом не требуется» → «Но очень приветствуется»); c7 the
same ad as c0, the line disappears but **stays as a faint outline** (`ghost`). (2) **THE KEY** (`DeleteKey`): c0 and c7 only (same place).
(3) **DOTS** (`DotGrid`): c0 «1 из 700» (built), c1 62 % of 100, c4 «+1 на 100» then «1 из 700» again (the two numbers side by side),
c4 37/45/18 % split. (4) **$ → ₽** (`UsdRubTag`): c2 +4 600 $ → ≈ 31 500 ₽/мес; c2 ≈ 23 000 $ за 5 лет (наш расчёт). (5) **TWIN**
(`TwinPair`): exactly 3 scenes, all builder A (c2 ×2, c3 ×1).

## 1. Rules for every builder (owner's defect list, designed out from the start)
- **3D: none.** No ThreeCanvas, no `lib/DepthPhoto`. 2.5D = `Depth25` (real photo layers, ≤ 6 s per shot).
- **Subject on frame 0** of every shot: no empty/dark openings, no fades from black. Check stills at frame 0 AND the last frame of every shot.
- **No split-flap / random glyphs.** Numbers roll via `Counter`/`rollInt` (integers) or appear whole (`BigNumber`, `UsdRubTag`).
- **People**: faces only in passing, far or out of focus; hands, backs, crowds. Never caption a stranger as a person from the story. **The
  only «character» is the faceless TWIN pair**, 3 scenes max (SCRIPT TWIN 1–3). **No AI images or AI clips** (fetch.py / pximg.py refuse
  AI-tagged items; Pixabay «office»/«laptop» searches contain anime/AI clips: tags «ai generated», anime/too-perfect look → never).
- **Medical** (c6): no blood, no incisions, no patient on the table; corridors, hands in gloves, a stethoscope, lights.
- **No brands / logos / readable shop or company names**: no job-site screenshots, no app UIs, no laptop logos (crop/blur with
  `lib/bt/BrandBlur`), no bank logos, no university crests readable, no «Harvard»/«Росстат»/«ВШЭ»/«HeadHunter» logos — real institutions go
  on a `CitationCard`/`Tag` in Russian text (e.g. «Гарвардская школа бизнеса», «Росстат», «ВШЭ», «опрос пользователей «ХэдХантера»»).
- **Russian text only on screen.** «Nature» → «журнал из семьи «Нэйчер»»; «IT» → «айти»; units «$», «₽», «%» are fine.
- **Stock max 2 uses in the film, different trims.** c0 uses (Pixabay videos): 52823 laptop hands, 1048 key press, 59139 counting dollars,
  143683 pages, 4723 office corridor (**×2 already: 0.05 and 0.10 — do not reuse**), 20459 padlocked door, 166808 carpenter hands, 201
  blurred crowd (**×2 already: 0.12 and title — do not reuse**). Clips 1048 and 20459/166808 are reserved for c7 callbacks (B may reuse
  each ONCE, other trim). Check `studio/footage.json` (`nd/` records) before fetching.
- **Text**: ≥ 80 px from every edge, never overlapping; main words/numbers ≥ 65 px (`Caption` default 72), captions ≥ 38 px. Long Cyrillic
  lines: check the LAST frame. `JobAd` at scale < 0.65 makes its lines < 38 px — fine as a picture, but the ONE line that matters must be
  restated ≥ 65 px (Caption/Kicker) or the ad must be ≥ 0.8.
- **Number-heavy stretches** (c1 62 % / 76 % / 46 % / 3 из 4 / 2022 / 20+; c2 −10 %+ / 4 600 $ / 31 500 ₽ / 5 лет / 23 000 $; c3 4–23 % /
  6 000 → 4 600 $ / 1 400 $; c4 +1 на 100 / 1 из 700 / 3–4 из 100 / 37·45·18 % / +25 % / 58·48 %; c5 +70–75 % / 1/5 / 212·250·308·344 ₽/ч /
  28 %; c6 21,6 % / 5–10 лет): ≤ 12 s on one graphic, ≤ 2 numbers on screen at once, every number is an EVENT (bar grows, dot lights,
  counter rolls, tag lands), back to footage within ≤ 8 s.
- Real plans 1–3 s (enumerations 0.8–1.2 s); graphic scenes 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row
  without a real shot between (one continuous scene is fine). Camera always drifts (`Footage` scale/pan, slow push on graphics, `Depth25`).
- **SFX** soft and sparse: `tools/nd/mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice (do not bypass). Episode sounds
  (`tools/nd/sfx_nd_c0.py`): `keyclick`, backspace ticks, `chip`, `paper`, `coin`, dot-grid shimmer, beds.
- Grades: wrap each shot in `<NdGrade look="night|office|work|paper|ad">`; type and plates in `top`; darken footage under text with
  `Darken` (a layer, never a CSS filter on `<Footage>`).
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `NdChapterCard` 1.0 s (number + title over the chapter's own world,
  blurred) → straight into the chapter's strongest shot.
- Finale: last image ≤ 1 s after «…профессию и одно слово.» (word ends ≈ 566.74 s); the film ends at 567.70.

## 2. Set pieces (all 2D / 2.5D / footage — no 3D)
| # | Set piece | Where | Means |
|---|---|---|---|
| SP1 | **ОБЪЯВЛЕНИЕ И КЛАВИША** — our ad, the line lights crimson, ⌫ backspaces it | c0 (built), c7 (return: line gone but a faint outline stays) | `JobAd` (`hlAt`, `eraseAt`, `ghost`), `DeleteKey` |
| SP2 | **БУМАЖНЫЙ ПОТОЛОК** — 100 dots, 62 lit grey «без диплома»; a crimson ceiling line drops over them | c1 66–80 | `DotGrid` n=100 + 2D ceiling bar |
| SP3 | **ЛОГИСТЫ 76 / 46** — two bars «в объявлениях» vs «у работников»; then 4 small ads, 3 of them closed with ✕ | c1 88–103 | `Bars` (lib/nd/Money) + `JobAd` ×4 at 0.4 + `IconChip` ✕ |
| SP4 | **КАРТА СТИРАНИЯ** — Maryland first (2022), then «20+ штатов» к 2024: a US map of simple tiles (our own tile-grid map, no real map data needed) lighting up green | c1 106–122 | own `UsTiles` (A builds in `lib/nd/a/`) |
| SP5 | **ОБЪЯВЛЕНИЕ КАНАЛА** — the same ad, title «МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ», role «Подписчик», line struck; a subscribe button pops (2D, no YouTube UI) | c1 127.8–136.6 | `JobAd title role strikeAt` + own button |
| SP6 | **ДВОЙНИК 1** — two faceless figures, two doors: left door's sign has a struck line, right door plain; they walk to their doors | c2 164.9–183 | `TwinPair doors walk` |
| SP7 | **+4 600 $ → ≈ 31 500 ₽** and **ДВОЙНИК 2**: a coin counter between the figures grows over 5 calendar sheets → ≈ 23 000 $ «наш грубый расчёт» | c2 183.7–205.4 | `UsdRubTag`, `TwinPair`, `Counter` |
| SP8 | **СТУПЕНЬКА ПОВЫШЕ** — a stair of 3 doors «для выпускников» one step up; green person-dots walk in (one colour; the three groups are named by tags, never by skin colour of dots) | c2 206–221 | 2D stairs + `DotGrid` |
| SP9 | **ДВОЙНИК 3** — the two figures, «?» between them, «ВЫ» quietly steps ahead (`stepAhead`) — last twin scene | c3 224.3–237.7 | `TwinPair stepAhead` |
| SP10 | **ПОГРЕШНОСТЬ** — an error bar 4 % … 23 % with the point at 13 %; then a paper draft «6 000 $» crossed in red → «4 600 $» in the journal; «−1 400 $» falls off | c3 238.4–261 | 2D bar + paper `CitationCard` + `Strike` |
| SP11 | **РЯДОМ ВЫПУСКНИК** — two desks side by side (our 2D): OPEN-green «без диплома» vs GRAD-blue «с дипломом», salary bar of the green one shorter; «ЗАРПЛАТНЫЕ РАСХОДЫ ↓» | c3 262–285 | 2D desks + bars |
| SP12 | **+1 НА 100 и 1 ИЗ 700** — 100 dots, +1 green; then the camera pulls back: the 100 become 1 block of a wall of 700…; «3–4 должности из 100» tiles | c4 289–321 | `DotGrid` ×2 + pull-back |
| SP13 | **ТРИ ГРУППЫ КОМПАНИЙ** — 37 / 45 / 18 %: three office blocks; the middle one only rewrites the ad «Диплом не требуется» → «Но очень приветствуется» | c4 322–339 | `JobAd replace`, `DotGrid`/blocks |
| SP14 | **ПРИВЫЧКИ** — the line is deleted from the ad but stays in a reader's head (a 2D head outline with the faint line inside) — set up for the finale | c4 340–352 | 2D |
| SP15 | **ВЫ ВЧЕРА / ВЫ СЕГОДНЯ** — +25 % vs own previous job; retention 58 % vs 48 % after 2 years as two dot groups | c4 353–372 | `BigNumber`, `DotGrid` |
| SP16 | **ЦЕНА ДИПЛОМА В РОССИИ** — +70–75 % (Капелюшников, Росстат 2005–2017) as a bar; Тихонова's hourly ladder 212 → 250 → 308 → 344 ₽/ч as 4 steps; 28 % «строго по специальности» | c5 384–453 | `Bars`, `CitationCard`, ruble gold |
| SP17 | **ЗАКОН ПИШЕТ СТРОЧКУ** — the ad's line becomes a LAW plate (steel); врач: diploma + аккредитация; ГИП: вуз + стаж 5–10 лет + экзамен, «ГрК РФ, ст. 55.5-1»; США: 21,6 % with a licence; electrician: apprenticeship + exam, no вуз | c6 | `JobAd` variant / `IconChip` (steth, helmet, bolt, law), `CitationCard` |
| SP18 | **ФИНАЛ** — the c0 ad and the same ⌫ key; the line disappears but its outline stays; «пропуск или просто бумага?» as two words | c7 | `JobAd ghost`, `DeleteKey`, `Caption` |

## 3. The built cold open (`nd_c0`, 0.00–65.41, 1962 frames)
| shot | frames | film s | narration | picture |
|---|---|---|---|---|
| 0.01 laptop | 0–96 | 0.00–3.20 | «Вы открываете вакансию мечты.» | real: hands on a laptop at night (52823); «ВАКАНСИЯ МЕЧТЫ» on «мечты» |
| 0.02 ad | 96–282 | 3.20–9.40 | «И видите строчку: «Высшее образование обязательно». Диплома у вас нет.» | 2D: OUR ad from frame 0, key line lights on «высшее»; ДИПЛОМ chip lands, ✕ on «нет» |
| 0.03 key | 282–320 | 9.40–10.67 | «Теперь представьте:» | real: a finger presses a key (1048) |
| 0.04 erase | 320–380 | 10.67–12.67 | «эту строчку стёрли.» | 2D: same ad, same place; backspaced on «стёрли»; ⌫ key presses ×3 |
| 0.05 hired | 380–470 | 12.67–15.67 | «Те, кого после этого взяли, получали» | real: office corridor, people walk in (4723); tag «ВЗЯЛИ БЕЗ ДИПЛОМА» |
| 0.06 cash | 470–620 | 15.67–20.67 | «…примерно на 4 600 долларов в год больше, чем похожие люди без диплома.» | real: counting dollars (59139); «+4 600 $ в год, в среднем · США» on «4600» |
| 0.07 two | 620–835 | 20.67–27.83 | «Только те устроились туда, где диплом не спрашивали никогда. И разница держалась минимум пять лет.» | 2D: two ads («ТУТ СТРОЧКУ СТЁРЛИ» / «ТУТ ЕЁ НЕ БЫЛО НИКОГДА»), a 5-year ruler, «МИНИМУМ 5 ЛЕТ» |
| 0.08 pages | 835–915 | 27.83–30.50 | «Это не мнение блогера. Это новое» | real: pages (143683); «НЕ МНЕНИЕ БЛОГЕРА» |
| 0.09 study | 915–1115 | 30.50–37.17 | «исследование … «Нэйчер». Почти полмиллиона наймов в США за 10 с лишним лет.» | 2D: citation card «ИССЛЕДОВАНИЕ · 2026»; counter 446 500 «наймов в США, 2011–2021»; «10+ ЛЕТ ДАННЫХ» |
| 0.10 catch | 1115–1215 | 37.17–40.50 | «Но в той же статье есть подвох.» | real: corridor, other trim (4723); «ЕСТЬ ПОДВОХ» |
| 0.11 door | 1215–1392 | 40.50–46.40 | «Строчку компании убирали. А вот брать … почти не стали.» | 2D: the ad backspaced, «СТРОЧКУ УБРАЛИ»; ДВЕРЬ chip gets ✕; «А БРАТЬ БОЛЬШЕ ПОЧТИ НЕ СТАЛИ» |
| 0.12 dots | 1392–1572 | 46.40–52.40 | «По всей Америке … меньше одного лишнего … на 700 наймов.» | 700 dots over a blurred crowd (201); ONE dot green on «одного»; «1 из 700» |
| 0.13 locked | 1572–1693 | 52.40–56.43 | «Почему компании стёрли строчку, но не открыли дверь?» | real: padlocked door (20459); «СТРОЧКУ СТЁРЛИ. А ДВЕРЬ?» |
| 0.14 price | 1693–1773 | 56.43–59.10 | «Сколько эта строчка стоит в рублях?» | 2D: the line as a paper strip; gold «? ₽» on «рублях» |
| 0.15 hands | 1773–1894 | 59.10–63.13 | «И на какую работу … даже с золотыми руками?» | real: carpenter's hands (166808); «ДАЖЕ С ЗОЛОТЫМИ РУКАМИ?» |
| 0.16 title | 1894–1962 | 63.13–65.40 | (no voice) | title «ТРЕБОВАТЬ ДИПЛОМ ПЕРЕСТАЛИ. / А БЕЗ ДИПЛОМА / ВСЁ РАВНО НЕ БЕРУТ» over the crowd (201, later trim) → П2 flash |

## 4. Chapters 1–7, shot by shot (film s; ASR sentence spans; cut in the pause right before each sentence unless noted)

### Chapter 1 — БУМАЖНЫЙ ПОТОЛОК (65.41–138.73, `nd_c1`, builder A, TOTAL 2200)
| # | film s | narration | picture |
|---|---|---|---|
| 1.00 | 65.41–66.41 | (card) | `NdChapterCard number="1" title="БУМАЖНЫЙ ПОТОЛОК"` over a blurred US street crowd |
| 1.01 | 66.41–69.2 | «Почти две трети взрослых американцев,» | real: a US street crowd from above/behind (not the c0 crowd 201) |
| 1.02 | 69.2–72.3 | «шестьдесят два процента, не имеют диплома бакалавра.» | SP2: 100 dots, 62 turn grey-white on «62» (≈ 70.0); «62 % · взрослых в США без диплома» |
| 1.03 | 72.5–77.2 | «Для них одна строчка в вакансии может закрыть дверь ещё до собеседования.» | real (2.5D): an office door / reception from behind, door closes; or `Depth25` of a glass door; Caption «ЗАКРЫТЬ ДВЕРЬ ДО СОБЕСЕДОВАНИЯ» |
| 1.04 | 77.5–80.9 | «В США это прозвали «бумажным потолком».» | 2D continue of 1.02 (same dots): a crimson ceiling bar «БУМАЖНЫЙ ПОТОЛОК» drops onto the 62 dots (title device of the chapter) |
| 1.05 | 81.2–83.5 | «Иногда он висит ниже, чем нужно.» | real: a low ceiling / warehouse racks from below; Caption «НИЖЕ, ЧЕМ НУЖНО» |
| 1.06 | 83.6–88.0 | «Возьмём логистов, которые планируют, как грузы едут по складам и дорогам.» | real: warehouse planner's hands on a tablet/clipboard (1.0–1.2 s) → trucks on a highway aerial → forklift (enumeration rhythm on «складам», «дорогам») |
| 1.07 | 88.0–96.1 | «Диплом требовали в 76 % объявлений. А у самих логистов диплом только у 46 %.» | SP3 2D: two bars: «76 % в объявлениях» (crimson, on «76») / «46 % у логистов» (blue, on «46»); gap 30 п.п. highlighted |
| 1.08 | 96.1–103.5 | «Выходит, больше половины логистов, которые эту работу уже делают, не прошли бы по трём объявлениям из четырёх.» | real 1.5 s (logistics worker from behind) → 2D: 4 small ads, 3 get a crimson ✕ on «трём … из четырёх»; Kicker «БОЛЬШЕ ПОЛОВИНЫ НЕ ПРОШЛИ БЫ» |
| 1.09 | 104.0–106.2 | «Потом строчку начали стирать.» | 2D callback: the ad backspaced (`JobAd eraseAt`), 2 s only, caret only — no ⌫ key (reserved for c0/c7) |
| 1.10 | 106.3–114.4 | «В 2022 году первым стал штат Мэриленд: примерно на половине госдолжностей диплом разрешили заменить опытом.» | real 2 s: a state government building exterior (architecture only, no people/flags close) → SP4 tile map: MD lights green «2022 · ПЕРВЫЙ»; «≈ ½ из 38 000 мест» |
| 1.11 | 114.5–118.6 | «К 2024 году так сделали больше двадцати штатов.» | SP4 continues: tiles light one by one to 20+; counter «20+ ШТАТОВ · к 2024» |
| 1.12 | 118.6–122.8 | «И крупные частные компании, от ай-ти, до банков.» | real: office lobby / server room / bank-like hall (no logos), 1.2 s each; tags «АЙТИ», «БАНКИ» |
| 1.13 | 123.4–126.9 | «Убрать строчку легко. Но изменилось ли что-то для людей?» | real: a person thinking at a window from behind; Caption «А ДЛЯ ЛЮДЕЙ?» |
| 1.14 | 127.8–136.6 | «Ответ сейчас будет. А пока: в правилах этого канала строчки … нет. Подписаться может любой.» | SP5: the ad with title «МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ», role «Подписчик», lines «Любопытство», «Свободные 10 минут», key line struck on «нет» (≈ 133.5); a 2D subscribe button pops on «подписаться» (no YouTube UI) |
| 1.15 | 136.6–138.73 | (gap) | footage tail (crowd/office) → `out:"flash"` |

### Chapter 2 — ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА (138.73–223.28, `nd_c2`, builder A, TOTAL 2536)
| # | film s | narration | picture |
|---|---|---|---|
| 2.00 | 138.73–139.73 | (card) | card «2 · ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА» (`size={80}`) over a blurred campus |
| 2.01 | 140.1–144.6 | «Трое американских исследователей взяли огромную базу объявлений о работе.» | real: university campus in autumn (no crest legible) → 3 small tags «КЕНТУККИ · ИЛЛИНОЙС · МТИ» (Russian) |
| 2.02 | 144.6–151.7 | «И сверили её с данными Бюро переписи США: кого на самом деле наняли и сколько ему потом платили.» | 2D: two stacks merge: our ad cards ⟷ census form cards (`CitationCard` style, «БЮРО ПЕРЕПИСИ США»), lines connect; two tags «КОГО НАНЯЛИ», «СКОЛЬКО ПЛАТИЛИ» on the words |
| 2.03 | 152.5–155.4 | «Первый вывод: работодатели правда уступили.» | real: office meeting from behind / hands on papers; Caption «РАБОТОДАТЕЛИ УСТУПИЛИ» |
| 2.04 | 155.9–164.3 | «С 2011 по 2021 год доля объявлений с требованием диплома упала больше чем на 10 %.» | 2D: a line chart 2011→2021 drawn left→right, falls; «−10 %+ · объявлений с «нужен диплом»» on «10» |
| 2.05 | 164.9–171.0 | «Представьте, что у вас есть двойник.» | **TWIN 1** (SP6): two identical faceless figures appear on «двойник» (≈ 168.5), labels ВЫ / ДВОЙНИК |
| 2.06 | 171.0–175.2 | «Тот же возраст, тот же опыт, и диплома у него тоже нет.» | TWIN 1 continues: three tiny chips under both on the three facts (ВОЗРАСТ = · ОПЫТ = · ДИПЛОМ with a drawn ✕ via `IconChip gone`) |
| 2.07 | 175.6–182.9 | «Вы устроились туда, где строчку … недавно стёрли. А двойник туда, где её не было никогда. Учёные сравнивали…» | TWIN 1: doors appear; ВЫ walks to the left door (struck line) on «вы устроились», the twin to the plain door on «двойник»; doors open |
| 2.08 | 183.7–188.8 | «Вы в среднем получали бы примерно на 4 600 долларов в год больше двойника.» | real 1.5 s: counting dollars — NOT 59139 again? It is allowed once more with another trim; better a new clip (pay slip, wallet) → `UsdRubTag usd="+4 600 $ в год"` |
| 2.09 | 189.3–195.4 | «По курсу на конец ноября это около 31,5 тыс. рублей в месяц, до налогов.» | 2D: the tag converts on «тридцати одной» → «≈ 31 500 ₽ в месяц», note «≈ +13 %, до налогов · курс ЦБ 28.11.2026 · наш расчёт» |
| 2.10 | 196.1–205.4 | «Разница держалась минимум пять лет. За это время набегает около 23 000 долларов. Это мы посчитали сами, грубо и без инфляции.» | **TWIN 2** (SP7): the two figures, between them a coin counter rolls 0 → 23 000 $ over 5 calendar sheets (1…5 on the years); «НАШ ГРУБЫЙ РАСЧЁТ, БЕЗ ИНФЛЯЦИИ» on «посчитали сами» |
| 2.11 | 206.2–207.1 | «Почему так много?» | real: an elevator / stairs going up (1 s) |
| 2.12 | 207.5–214.5 | «Работа «для выпускников» обычно и платит больше. Стерев строчку, компания открывает дверь на ступеньку повыше.» | SP8 2D: a stair of doors; the top door labelled «ДЛЯ ВЫПУСКНИКОВ», salary tag higher; on «стерев строчку» the line on its sign is struck, the door opens |
| 2.13 | 215.0–220.9 | «И входят в неё чаще, чем их предшественники, женщины, чернокожие и латиноамериканцы.» | real: a diverse team in an office from behind/far (faces in passing), 3 quick tags on the three words |
| 2.14 | 220.9–223.28 | (gap) | footage tail → flash |

### Chapter 3 — ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ (223.28–287.64, `nd_c3`, builder A, TOTAL 1931)
| # | film s | narration | picture |
|---|---|---|---|
| 3.00 | 223.28–224.28 | (card) | card «3 · ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ» (`size={80}`) |
| 3.01 | 224.4–226.6 | «А теперь о том, чего эта цифра не значит.» | 2D: «+4 600 $» from c2 with a crimson «?» stamp |
| 3.02 | 226.6–232.3 | «Вас взяли не по жребию. Может, вы просто сильнее двойника и пробились бы и так.» | real 1.5 s: lottery balls / a dice roll (no casino branding) → **TWIN 3** (SP9): «?» between the figures, ВЫ steps ahead on «сильнее» |
| 3.03 | 232.8–237.7 | «Учёные сравнивали похожих людей, но всего о человеке в данных не увидишь.» | real: a magnifier over printed data / spreadsheet on paper (no app UI); Caption «ВСЕГО В ДАННЫХ НЕ УВИДИШЬ» |
| 3.04 | 238.3–245.6 | «И точность скромная. С учётом погрешности прибавка может быть и 4 %, и 23.» | SP10: an error bar 4 % … 23 %, point 13 %; «4 %» on «четыре», «23 %» on «двадцать три» |
| 3.05 | 245.6–255.1 | «А в черновике … в 2025 году стояло 6 000 долларов. В итоговой версии в журнале 4 600.» | real 1.5 s: a red pen on a manuscript → 2D paper: «ЧЕРНОВИК 2025: 6 000 $» struck in red, «ЖУРНАЛ 2026: 4 600 $» |
| 3.06 | 255.8–261.1 | «Тысяча четыреста долларов потерялись где-то по дороге. И всё это только про США.» | 2D continue: «−1 400 $» falls off the paper; then a stamp «ТОЛЬКО США» (or real fog over a US city 2 s) |
| 3.07 | 261.9–266.6 | «И главное. Вы не стали получать больше выпускника, который сидит рядом.» | SP11 2D: two desks side by side, green «БЕЗ ДИПЛОМА» / blue «С ДИПЛОМОМ» |
| 3.08 | 266.9–272.3 | «По ранней версии работы, на той же должности человек без диплома обычно получал меньше.» | SP11: salary bars, the green one shorter; tag «РАННЯЯ ВЕРСИЯ СТАТЬИ» |
| 3.09 | 272.8–280.5 | «Учёные прямо пишут: отказ от требования снижает расходы на зарплату. Работа та же, а платить можно меньше.» | real: an accountant's hands with a calculator / payroll papers (no logos); quote card «…снижает расходы на зарплату» |
| 3.10 | 280.5–285.1 | «Казалось бы, бери таких людей. Но брать их больше почти не стали.» | real: a hiring desk / stack of CVs pushed aside; Caption «НО БРАТЬ НЕ СТАЛИ» |
| 3.11 | 285.1–287.64 | (gap) | tail → flash |

### Chapter 4 — ОДИН ИЗ СЕМИСОТ (287.64–374.41, `nd_c4`, builder B, TOTAL 2603)
| # | film s | narration | picture |
|---|---|---|---|
| 4.00 | 287.64–288.64 | (card) | card «4 · ОДИН ИЗ СЕМИСОТ» |
| 4.01 | 289.1–290.0 | «Вот он, подвох.» | real 1 s: an orientation room of new hires from behind |
| 4.02 | 290.4–297.0 | «Там, где строчку убрали, среди новичков прибавился всего примерно один человек без диплома на сотню.» | SP12: 100 dots, ONE more turns green on «один» (≈ 294.5); «+1 на 100 · новичков без диплома (+1,2 п.п.)» |
| 4.03 | 297.6–300.0 | «А по всей стране вышло ещё скромнее.» | real: a huge crowd aerial / stadium crowd (new clip) |
| 4.04 | 300.4–311.1 | «Гарвардская школа бизнеса с коллегами посчитала: за 2023 год … меньше одного из семисот.» | `CitationCard` «ГАРВАРДСКАЯ ШКОЛА БИЗНЕСА + КОЛЛЕГИ · 2024» → 700-dot grid (as c0) → «1 из 700 · ≈ 97 тыс. из 77 млн наймов, 2023» |
| 4.05 | 311.7–321.3 | «Это не спор двух цифр. Один на сотню там, где строчку убрали. А убрали её всего в трёх-четырёх должностях из ста. Поэтому на всю страну так мало.» | SP12 pull-back: the 100-block with +1 sits as ONE tile; around it a 10×10 of job tiles, only 3–4 green («3–4 ИЗ 100 ДОЛЖНОСТЕЙ»); result «1 из 700» |
| 4.06 | 322.2–326.9 | «Компании разделились. Чуть больше трети правда стала брать людей без диплома.» | real 1.2 s: office buildings → SP13 three blocks; the first lights green «37 % · ПРАВДА СТАЛИ БРАТЬ» |
| 4.07 | 327.1–333.5 | «Почти половина поменяла только текст объявления. Диплом больше не требуется. Но очень приветствуется.» | SP13 middle block «45 % · ТОЛЬКО ТЕКСТ» → `JobAd replace`: line erased, «Диплом не требуется» types on «не требуется», 2nd line «Но очень приветствуется» on «приветствуется» (the joke lands on the type) |
| 4.08 | 334.0–338.6 | «А примерно каждая пятая в итоге стала брать … даже реже, чем раньше.» | SP13 third block crimson «18 % · ОТКАТ», arrow backwards |
| 4.09 | 339.5–344.3 | «Почему так? Строчку удалили, а привычки тех, кто нанимает, остались.» | SP14 2D: a head outline (side profile, no face details) with the faint line still inside |
| 4.10 | 344.8–352.4 | «В ранней версии статьи учёные нашли и намёки похуже: давние сотрудники встречали новичков … не слишком тепло.» | real: coworkers talking in a hallway from behind / a newcomer alone at a lunch table (back view); tag «РАННЯЯ ВЕРСИЯ СТАТЬИ» |
| 4.11 | 353.2–361.0 | «А тем, кого всё-таки взяли, это пошло на пользу. В среднем … на четверть больше, чем на своей прошлой работе.» | real: handshake (hands only) → BigNumber «+25 % · к своей прошлой зарплате» |
| 4.12 | 361.3–365.3 | «Это другой подсчёт: не с двойником, а с самим собой вчерашним.» | 2D: «ВЫ ВЧЕРА → ВЫ СЕГОДНЯ» as two chips (`IconChip person`) — NOT the twin figures (twin quota is used up) |
| 4.13 | 365.3–372.1 | «А в компаниях, которые довели дело до конца, такие люди ещё и реже уходили, чем коллеги с дипломом.» | SP15: two dot groups «остались через 2 года: 58 % без диплома / 48 % с дипломом» |
| 4.14 | 372.1–374.41 | (gap) | tail → flash |

### Chapter 5 — А В РОССИИ? (374.41–455.73, `nd_c5`, builder B, TOTAL 2440)
| # | film s | narration | picture |
|---|---|---|---|
| 5.00 | 374.41–375.41 | (card) | card «5 · А В РОССИИ?» over a blurred Moscow skyline |
| 5.01 | 375.2–379.3 | «А теперь вы. Такого большого исследования про Россию мы не нашли.» | real: Moscow business district / a Russian city at dusk (no logos on towers legible) |
| 5.02 | 379.5–383.2 | «Но посмотреть, сколько у нас платят с дипломом и без, можно.» | real: a university building (architecture) → factory shift (backs) |
| 5.03 | 384.1–396.5 | «По обследованиям Росстата 2005–2017 человек с высшим … почти на три четверти больше, чем похожий … только со школой.» | SP16: two bars «ШКОЛА» vs «ВЫСШЕЕ», the second grows to «+70–75 %» on «три четверти»; `CitationCard` «РОССТАТ, 2005–2017» |
| 5.04 | 396.9–399.6 | «Так посчитал экономист Ростислав Капелюшников.» | the same card adds «Расчёт: Р. Капелюшников» (no photo of the person) |
| 5.05 | 400.0–410.7 | «По более свежим данным, 2019–2021, у молодых каждая ступень высшего … примерно с пятой частью прибавки.» | real 2 s: graduation caps (no crest) → 2D: steps «БАКАЛАВР → МАГИСТР» each «≈ +1/5» |
| 5.06 | 411.3–420.5 | «Социолог Наталья Тихонова из ВШЭ сравнила, сколько … за час … специалисты: инженеры, врачи, учителя, экономисты.» | real: a wall clock in an office → 4 quick shots on the four professions (0.8–1 s each: engineer at a drawing, doctor's hands, a classroom from the back, an economist at papers) |
| 5.07 | 420.5–434.1 | «С заочным … меньше чем на пятую часть. С очным … не по профилю почти на половину. По профилю больше чем на половину.» | SP16 ladder: 212 ₽/ч (без вуза) → 250 (заочно) → 308 (не по профилю) → 344 (по профилю), one step per phrase; ≤ 2 numbers emphasised at once (old ones dim) |
| 5.08 | 434.9–440.1 | «Это не чистая цена диплома: такие люди могут работать в других профессиях и городах. Но у нас диплом связан с деньгами…» | real: a commuter train / city windows at night; Caption «НЕ ЧИСТАЯ ЦЕНА ДИПЛОМА» |
| 5.09 | 440.3–446.2 | «…даже там, где им не пользуются. А не пользуются многие.» | real/2.5D: a diploma in a drawer (`Depth25` photo) |
| 5.10 | 446.7–453.4 | «По ноябрьскому опросу пользователей «ХэдХантера», строго по специальности работает чуть больше четверти людей с высшим.» | 2D: 100 dots, 28 lit «28 % · строго по специальности»; small card «опрос пользователей «ХэдХантера», ноябрь 2026» (no logo) |
| 5.11 | 453.4–455.73 | (gap) | tail → flash |

### Chapter 6 — ГДЕ ДИПЛОМ НЕ ОБОЙТИ (455.73–523.46, `nd_c6`, builder B, TOTAL 2032)
| # | film s | narration | picture |
|---|---|---|---|
| 6.00 | 455.73–456.73 | (card) | card «6 · ГДЕ ДИПЛОМ НЕ ОБОЙТИ» (`size={84}`) over a blurred hospital corridor |
| 6.01 | 456.5–461.6 | «Теперь о работе, где строчку не уберёт ни одна компания. Её пишет закон.» | SP17: the ad's line turns into a steel LAW plate on «закон»; the ⌫ caret blinks but nothing erases |
| 6.02 | 462.6–469.1 | «Врач в России может лечить, только если у него высшее медицинское образование и пройденная аккредитация.» | real: hospital corridor → stethoscope close-up; chips «ВЫСШЕЕ МЕДИЦИНСКОЕ» + «АККРЕДИТАЦИЯ» on the words |
| 6.03 | 469.6–475.4 | «Золотые руки без диплома в операционную не пустят. И никакое тестовое задание диплом не заменит.» | real: operating-room lights / gloved hands (no patient, no blood); Caption «ТЕСТОВОЕ НЕ ЗАМЕНИТ» |
| 6.04 | 476.0–488.5 | «Главный инженер проекта … в государственном реестре. Туда берут только с профильным высшим, стажем 5–10 лет и сданным экзаменом.» | real: building under construction / crane → 2D checklist ВУЗ · СТАЖ 5–10 ЛЕТ · ЭКЗАМЕН with drawn ticks (`Icon check`), card «ГрК РФ, ст. 55.5-1» |
| 6.05 | 489.2–492.7 | «В США похожий барьер это лицензия от государства.» | real: a US city / a licence-like card (our drawing, «ЛИЦЕНЗИЯ») |
| 6.06 | 493.0–498.3 | «В 2024 году она была больше чем у пятой части работающих американцев: у врачей, медсестёр, электриков, инженеров…» | 2D: «21,6 % · занятых в США с лицензией, 2024» + 4 icon chips on the four words (steth, person, bolt, helmet) |
| 6.07 | 498.5–505.9 | «Но лицензия не всегда значит диплом. Электрик получает её через годы ученичества и экзамен, без вуза.» | real: electrician wiring a panel (hands) → apprentice training; tag «ЛИЦЕНЗИЯ ≠ ДИПЛОМ» |
| 6.08 | 505.9–521.2 | «Когда ошибка может стоить жизни, нужен не просто умелый человек, а проверенный. Иногда проверка это диплом. Иногда экзамен и годы практики.» | real: a bridge structure / safety inspection checklist (hands) → two chips «ДИПЛОМ» / «ЭКЗАМЕН + ПРАКТИКА» on the two «иногда» |
| 6.09 | 521.2–523.46 | (gap) | tail → flash |

### Chapter 7 — ЦЕНА ОДНОЙ СТРОЧКИ (523.46–567.70, `nd_c7`, builder B, TOTAL 1327)
| # | film s | narration | picture |
|---|---|---|---|
| 7.00 | 523.46–524.46 | (card) | card «7 · ЦЕНА ОДНОЙ СТРОЧКИ» (`size={84}`) |
| 7.01 | 524.6–527.6 | «Так что было бы, если бы на работу брали без диплома?» | real: the c0 laptop at night — NOT 52823 again unless another trim; or the c0 ad in 2D at small scale |
| 7.02 | 528.1–532.6 | «Те, кого правда взяли, в среднем получали на тысячи долларов больше похожих людей.» | 2D recap chip «+ тысячи $» (green) |
| 7.03 | 533.0–535.8 | «Но лишних людей без диплома по всей стране набралось меньше одного на семьсот наймов.» | 2D recap: the 700 dots, one green («1 из 700») |
| 7.04 | 535.8–541.7 | «Строчку из объявления стирают одной клавишей. Из головы того, кто читает ваше резюме, так быстро её не сотрёшь.» | SP18: the c0 ad, SAME layout (`AD` constant from nd_c0/scenes/Graphic.tsx) + the ⌫ key: erased on «клавишей», but with `ghost` the outline stays; on «из головы» the faint line glows once |
| 7.05 | 542.1–549.5 | «Выходит, бумага не всё. Но и не пустое место. На одной и той же должности выпускнику пока платят больше.» | real: a craftsman in a workshop (other trim than 166808 or new clip) → 2D: GRAD blue bar a little higher |
| 7.06 | 549.5–557.0 | «А путь наверх без диплома есть. Он просто уже и дольше.» | real: a person climbing stairs (from behind) → sunrise over a city |
| 7.07 | 559.5–566.8 | «А в вашей профессии диплом сегодня пропуск или просто бумага? Напишите в комментариях профессию и одно слово.» | 2D: two words «ПРОПУСК» / «БУМАГА» as two chips; Caption «ПРОФЕССИЯ + ОДНО СЛОВО» on «напишите» |
| 7.08 | 566.8–567.70 | (end) | hold ≤ 1 s, film ends at frame 17031 |

## 5. Kit (`src/lib/nd/`, director's; extend with OPTIONAL props only, or copy into `lib/nd/a|b/`)
- `theme.ts` — palette `ND` (line, open, grad, twin, rub, law, paper/ink), `TYPE`, `kf`, `clamp`, `rng`, `CBR` (82,2732 ₽/$, 28.11.2026).
- `Grade.tsx` — `NdGrade look="night|office|work|paper|ad"`, `NdBg` (cool slate), `Darken`.
- `JobAd.tsx` — our ad: `title`, `role`, `salary`, `lines`, `keyLine`, `keyIndex`, `hlAt`, `eraseAt`/`eraseDur` (backspace + caret), `ghost`
  (outline stays — finale), `strikeAt`, `replace` (typed lines after erasing), `noKey` (an ad without the line), `scale`, `rot`.
- `DeleteKey.tsx` — the ⌫ key, `press=[frames]`. Reserved for c0 and c7.
- `Twins.tsx` — `TwinPair` (`walk`, `doors` + `openAt`, `stepAhead`, labels), `Figure`. 3 scenes max (all A).
- `DotGrid.tsx` — people-dots, `n`, `cols`, `cell`, `lit=[indices]`, `litAt`, `litStagger`, `dimAt`.
- `Money.tsx` — `UsdRubTag` ($ lime → ₽ gold with kicker + footnote), re-exports `Bars`, `PriceTag`, `Stamp` from `lib/as/Money`.
- `Icons.tsx` — `Icon`/`IconChip`/`IconRow`: diploma, door, doorOpen, resume, dollar, ruble, calc, wrench, hammer, steth, helmet, bolt, law,
  clock, chart, person, check, cross.
- `Type.tsx` — `Kicker`, `Strike`, `Caption` (green accent), `Counter`, `BigNumber`, `ClockPlate`, `Tag`, `Leader`, `rollInt`, `thin`,
  `CitationCard` («ИСТОЧНИК»), `Plate`, `NdChapterCard`, `OutlineText`.
- `Depth25.tsx` — 2.5D photo layers (no WebGL).
Look-dev board: composition `ND-Kit` (`src/nd/KitTest.tsx`). Known kit limits: `TwinPair` labels sit close to the door tops when `doors` is
on (pass `labels` with an empty string or move `y`); `DotGrid` with > 700 dots gets slow (~1 s/frame).

## 6. Footage
Pixabay (env `PIXABAY_API_KEY`, never print it), Coverr (proxy key), Wikimedia Commons PD/CC only (`fetch.py url …`). Everything goes through
`tools/nd/fetch.py` (registers `studio/footage.json`, validates JSON). Names `cN_<what>`. Searches that worked: «typing laptop night»,
«keyboard button press», «busy office people», «money count cash», «flipping pages book», «door lock old», «carpenter hands», «crowd blur».
Expect AI/anime results for «laptop night», «office» — refuse. For Russia (c5): «moscow city», «university building», «factory workers»;
check towers for legible logos (blur with `BrandBlur` or skip). For c6: «hospital corridor», «surgeon gloves», «stethoscope», «construction
crane», «electrician panel». Delete raw downloads right after prep (`rm` the literal file path).

## 7. Audio
- Voice: `no_diploma/vo_clone/vo.mp3` (567.70 s, −16 LUFS, never changed).
- Music: ONE bed `no_diploma/music_full.wav` (`tools/nd/music_bed.py`), Mixkit Stock Music Free License (commercial use incl. YouTube, no
  attribution required): 552 «Masking the Masters» (Eugenio Mininni) 0–138.7 · 571 «Voxscape» (Eugenio Mininni) 133.7–287.6 · 565 «Fallen
  (Asper)» (Eugenio Mininni) 282.6–523.4 · 587 «Discover» (Eugenio Mininni) 518.4–end (its natural ending). 5 s crossfades just before the
  cards of ch.2, ch.4, ch.7. No music pauses.
- SFX: `tools/nd/sfx_nd_cN.py` like `sfx_nd_c0.py`; `mix_audio.py` keeps SFX ≥ 18 dB under the voice, −14 LUFS per chapter.

## 8. Render
`tools/nd/render_nd.sh nd_cN` (chunked, resumable; `BUNDLE=` reuses a bundle; `CONC=2`, `nice -n 10`, one worker per builder). Output
`ru_geo/studio/out/episodes/no_diploma/nd_cN.mp4`. The c0 render took ≈ 15 min on a shared 4-core box.
