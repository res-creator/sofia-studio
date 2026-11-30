# SCENE PLAN: «Что если бы солнце зимой вставало в 10 утра?» (director pass, 30.11.2026)

Builders' working document. Binding: `ru_geo/docs/VISUAL_STANDARD.md` (recipes Г*/П*, owner's «средний путь»: per chapter 2–3
strong 3D scenes where 3D explains scale / mechanism / motion; the rest real footage, 2.5D photos, compositing, fast 2D; 4–6 h per
episode) and `ru_geo/becoming_dad/PRODUCTION_V2.md` (owner's diagnosis: show ideas not sentences, no empty frames, graphics inside
footage, one coherent film). Bar for the whole film = the finished cold open
`ru_geo/studio/out/episodes/winter_sun/ws_c0.mp4` (source `studio/src/chapters/ws_c0/`).

Times are FILM seconds (= `vo_clone/vo.mp3` seconds, 545.26 s). Cut on real pauses: `winter_sun/pauses.txt` (silencedetect
−38 dB / 0.18 s, whole file) and word starts `winter_sun/words.json` ([start, end, word], faster-whisper small; good to ±0.1 s,
digits are written as numbers). The caption times in film.json are ESTIMATES: do not cut on them. Narration never changes.
Numbers on screen = numbers in the narration with the same hedges («около», «почти», «≈», «> »).

## 0. The film in one paragraph
A film about LIGHT and CLOCKS, played between two worlds: the deep-blue PRE-DAWN world (Варя's 8:15 walk under 23 street lamps,
snow, dark windows) and the WARM LOW SUN (the sun as a character that arrives late). Data lives on navy/graphite and is always
tied back to those two worlds (city dots glow sodium-warm when the sun is up, cool blue when it is not). Signature devices that
recur and evolve: (1) **the terminator over Russia** — a real-feeling 3D Earth with the day/night line for 21 December and our
173 cities as dots; (2) **Варя's route** — a 3D miniature-figure girl (never a stock child's face) walking past 23 lamps;
(3) **the sun that lags behind the clock hand** («полдень опаздывает»); (4) **the 173-city map** waking up as the wall clock runs.
The film closes the loop: Варя leaves school, the lamps are not lit yet, she doesn't count them.

## 1. Rules for every builder (avoid ALL known defects of the previous film)
- One thought = 3–6 visual decisions, real ↔ graphic alternating; real plans 1–3 s, graphic scenes 4–12 s with an event every
  1–1.5 s. Max 12 s of one type in a row. No two identical solutions in a row.
- No graphic shot opens on an empty/dark frame: the first frame of every shot already shows the subject (things may grow,
  but the frame is composed at frame 0). Subject 40–70 % of frame; foreground + background in 3D shots; camera always drifts.
- Type: main words/numbers ≥ 6 % of frame height (≥ 65 px; we use 72–250), secondary captions ≥ 3.2 % (≥ 35 px; we use 38–46).
  Nothing cut off: keep text inside 90 % title-safe, check every held frame. Never overlap text (tags vs counters: fade one out).
- NO split-flap / random-glyph effects. Times and numbers ROLL in clean digit columns (`lib/ws/Type.tsx ClockPlate`, `rollInt`)
  or step on whole minutes (`MapClock`) — every held frame shows a valid number.
- One stock clip is used ONCE in the film (a second use only as a blurred background under a plate). Footage must fit the words:
  winter, dark morning, lamps, snow, Petersburg-like (Neva, spires, embankments) — never generic «business» stock, never off-style
  (no illustrated/AI-looking Christmas villages: Pixabay tags them «ai generated» or they look painted; refuse both).
- The middle must not be number-heavy and slow: every number is a physical event (a dot lights, a pad drops, a coin flips) and
  then we go back to footage within ≤ 8 s. Maximum one data plate per 10 s.
- Finale ≤ 37 s (ch.7 is 474.57–545.26 = 70.7 s including its card; keep the last image ≤ 4 s after the last word).
- SFX are quiet: whooshes/scrapes soft and low-passed; the SFX bus is gain-matched ≥ 18 dB under the voice by
  `tools/ws/mix_audio.py` (do not bypass it). No hits except the flash into a chapter card.
- Grades: wrap each shot in `<WsGrade look="night|sun|data">` (lib/ws/Grade.tsx); labels go in `top`.
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `ChapterCardV2` 1.0–1.3 s (number + title over the
  chapter's own world, blurred) → straight into the chapter's strongest shot.

## 2. Set pieces (13; one line each, chapter, 3D or not)
| # | Set piece | Where | Kind |
|---|---|---|---|
| SP1 | **Варя's route**: miniature girl, ochre coat, cream hat, reflector on the backpack, 23 lamps, snow, Petersburg courtyard blocks | c0 (8:15, reflector, 23 lamps, «придумали» wireframe), c2 (mum with a pram at 9:00, lamps still on), c3 (alarm 7:00 at her window), c7 (finale: leaves school, lamps off) | 3D (`lib/ws/Diorama.tsx`) |
| SP2 | **Terminator over Russia**: Earth with the 21-Dec day/night line, 173 city dots lit by our sunrise calc | c0 (dive to SPb), c1 (longitude → solar noon: Москва 12:30, Петербург ~13:00, Новосибирск 13:26 as clock faces pinned to cities), c2 (2012 clocks: 9:57 / 11:00 / 11:19), c5 (Spain → Kashgar 10:12) | 3D (`lib/ws/Earth.tsx`) |
| SP3 | **Полдень опаздывает**: a big wall clock; the sun disc physically lags behind the minute hand, catches up at 12:30/13:00/13:26 | c1 | 3D/2.5D (build `ClockSun`, spec §4) |
| SP4 | **Пояса**: Earth turns, longitude bands slice into wide clock strips; 1930 decree as a stamped document (own mock, PD style) that pushes all the strips one hour | c1 | 2.5D + 3D Earth |
| SP5 | **Три зимы**: three tear-off pads 2011–12 / 2012–13 / 2013–14 (physical object), sun arrives late to «3 УРОК» | c0, c2 (pads darken one by one; 27.03.2011 page torn; 26.10.2014 page returns) | 2.5D (`Objects.tsx WinterPad`, `Timetable`, `SunDisc`) |
| SP6 | **Опрос 73 % → 34 %**: 4 lit windows of a block (3 of 4 lit) → after two winters only 1 of 3 lit; numbers roll | c2 | 2D/2.5D composite over real night facade |
| SP7 | **Часы внутри**: a translucent head silhouette with a second clock inside drifting later vs the alarm clock 7:00; «социальный джетлаг» = an airplane window cut into the bedroom wall | c3 | 3D (clock reuse from SP3) + footage |
| SP8 | **Миллиард походов**: field of walkers (1 dot = 1 child × 1 morning) swallowed by a night band; > 1 млрд → ≥ 2 млрд | c0, c4 | 2D (`TripField`) |
| SP9 | **Две стороны монеты**: UK 1968–71 as a heavy 3D coin: «утро: больше аварий» / «вечер: меньше»; flips, wobbles, doesn't settle («спорят до сих пор») | c4 | 3D |
| SP10 | **Compact country cards** in one system: a card = real footage strip + local sunrise on a ClockPlate + pin on the Earth (Mississippi 2 млн → 20+ млн; Spain 9:03 A Coruña; Kashgar 10:12) | c4, c5 | footage + 2D |
| SP11 | **173 cities wake up**: the map runs 8:00 → 10:30; now vs «+1 ч»; 4 из 10 → 9 из 10; sunsets before 16:00: half → almost nobody, ≈ 33 млн | c0 teaser, c6 | 2D (`CityMap`, `MapClock`) |
| SP12 | **Свет переезжает**: a single daylight bar (< 6 ч for SPb) slides one hour from morning to evening; can't stretch | c6 end, c7 | 2D/2.5D |
| SP13 | **Утро или вечер**: split frame light morning \| light evening, one sun leaning to whoever gets it; ≈ 30 млн; Варя leaves school, lamps not lit | c0, c7 | footage + SP1 |

## 3. Chapter plans (film seconds; shots are suggestions on real pauses — builders refine, never weaken)

### ХОЛОДНЫЙ СТАРТ 0–61.64 — BUILT (ws_c0, the bar)
| shot | film s | voice | picture |
|---|---|---|---|
| 0.01 frostSun | 0.00–3.17 | «Солнце встаёт на втором уроке.» | real frost on a window, low sun burning through; «2-Й УРОК» contour word |
| 0.02 earthSpb | 3.17–6.80 | «Это не шутка, это Петербург, 21 декабря.» | SP2: 3D Earth at 8:15 MSK, day already over Siberia, dive to SPb; pin; silver plate «21 ДЕКАБРЯ» |
| 0.03 varyaWalk | 6.80–9.90 | «Восемь пятнадцать, вы семиклассница Варя.» | SP1 front-3/4; «8:15» contour; tag ВАРЯ · 7-й класс pinned to her |
| 0.04 reflector | 9.90–14.0 | «На рюкзаке светоотражатель…» | SP1 low behind her; a car comes from behind, the reflector flares; tag СВЕТООТРАЖАТЕЛЬ |
| 0.05 lampsReal | 14.0–16.7 | «…Варя считает фонари.» | 2 real lamp-lit snowy streets; counter 1…6 |
| 0.06 lamps23 | 16.7–21.1 | «Их двадцать три, и все горят. Варю мы придумали.» | SP1 rises over the route, lime rings ripple 7→23; back down, she dissolves into a wireframe; «ПЕРСОНАЖ ПРИДУМАН» |
| 0.07 sunrise | 21.1–23.97 | «А рассвет настоящий: около десяти.» | real low sun over snow; «≈ 10:00 рассвет в Петербурге, 21 декабря» |
| 0.08 spbWord | 23.97–27.87 | «…для Петербурга … почти не «что если».» | Peter-and-Paul spire at dusk; 3D word «ЧТО ЕСЛИ» on the Neva, 82 % struck out |
| 0.09 counter11 | 27.87–30.7 | «…солнце вставало в одиннадцать.» | silver plate rolls 10:00 → 11:00 over the blurred Gulf (Lakhta) |
| 0.10 threeWinters | 30.7–36.0 | «Три зимы подряд … как опоздавший двоечник.» | SP5 pads drop; timetable; the sun arrives late into «3 УРОК»; red «2» |
| 0.11 usSuburb | 36.0–41.6 | «А в Америке … законом. Навсегда.» | dark US suburb drone; «ТЁМНОЕ УТРО — ЗАКОНОМ?»; 3D word НАВСЕГДА |
| 0.12 billion | 41.6–48.4 | «Учёные уже посчитали … больше миллиарда.» | SP8 walkers swallowed by night; counter → «> 1 млрд» |
| 0.13 split | 48.4–54.1 | «Сегодня вы решаете … Обоим не хватит.» | SP13 split morning \| evening; the sun leans left/right, light can't fill both |
| 0.14 mapTeaser | 54.1–59.53 | «А в конце будет одно число …» | SP11 173 cities wake 8:00 → 10:00; still-dark cities pulse; «? млн» |
| 0.15 title | 59.53–61.64 | — | title over real lamps in falling snow → П2 flash |

### 1 ЧАС, КОТОРОГО НЕТ 61.64–112.84 (51 s) — 3D: SP2 Earth noon, SP3 ClockSun
- 61.64–62.9 card «1 ЧАС, КОТОРОГО НЕТ» (bg: blurred ClockSun).
- 62.64–71.0 «Когда полдень? Часы говорят … Солнце говорит … редко договариваются.» → **SP3** big clock in a snowy courtyard
  (real footage plate: courtyard/roofs with a clock tower, Pixabay «clock tower winter»), hands run to 12:00; the sun disc is
  still LOW and late; at «договариваются» hand and sun are visibly apart (lime gap arc «+30 мин»? NO new numbers: just the arc).
  Cut to 1–2 real shots: shadow on snow at noon («winter shadow snow sun», «sundial»).
- 71.81–78.0 «Земля поворачивается на градус за 4 минуты…» → **SP2** Earth from above the pole turning, a 1° wedge lights;
  «1° = 4 мин» plate. 78.0–82.6 «часы делят страну на пояса» → wide clock strips (SP4) peel over Russia on the Earth.
- 82.6–91.0 «В Москве … 12:30 … Петербурге почти в час дня … Новосибирске 13:26» → **SP2** camera glides west→east; clock faces
  pinned to 3 cities (small 3D/2D clocks), each with the sun icon at its solar-noon position; BigNumber «13:26 солнечный полдень
  в Новосибирске, 21 декабря». Between: 1 real shot Novosibirsk-like winter city (Pixabay «siberia winter city»).
- 91.72–101.0 «Почему так поздно? В тридцатом году … декретным временем.» → own mock decree document 1930 in 2.5D (paper,
  stamp «ДЕКРЕТ», year rolls 1930) + PD archive photo of a Soviet street clock if found on Commons (gently); all strips shift +1 h.
- 101.57–112.84 «Дальше будут три зимы … Подпишитесь, пока светло…» → SP5 pads preview (2 s) → real dark window with frost /
  Petersburg evening; subscribe line over a real shot (no fake YouTube UI): a lamp switches ON as the line ends (wit:
  «ненадолго»). Last shot out:"flash".

### 2 ТРИ ЗИМЫ БЕЗ ПЕРЕВОДА 112.84–198.12 (85 s) — 3D: SP2 (2012 clocks), SP1 (pram walk)
- card; 113.84–128.0 «27 марта 2011 … последний раз перевела стрелки … Осенью назад не вернули … сбивает самочувствие» →
  SP5 tear-off page «27 МАРТА 2011» torn off a pad; real alarm-clock close-up (Pixabay «alarm clock morning»); a tired person
  (back/hands only, «tired alarm clock bed»).
- 128.83–139.4 «А потом пришёл декабрь. Москва к десяти, Петербург к одиннадцати, Архангельск почти к 11:20» → **SP2** Earth at
  2012 offsets (`EarthScene` with `shift` = +1 for 2012: pass clockMsk accordingly), three pins appear in sequence with
  ClockPlates 9:57 / 11:00 / 11:19; ONE BigNumber line at the end «9:57 / 11:00 / 11:19 — рассвет 21.12.2012».
- 139.99–160.3 «Варя тогда только родилась … коляской в 9 утра, и фонари ещё горели … в садик ведёшь ночью … сдвигали начало
  дня» → **SP1 variant**: the same street, a taller figurine (mum) pushes a pram, lamps on, «9:00» contour; then 2–3 real night
  shots (kindergarten/school entrance lights, «school entrance night», «parent child winter night» back view only); a wall clock
  with its hand turned back by hand (macro footage «clock hands» reversed + speed ramp).
- 160.86–171.5 «ВЦИОМ … почти три из четырёх … примерно треть» → **SP6** real facade at night (Pixabay apartment block night
  windows) with 4 windows highlighted: 3 lit → after a whip to «2013» only 1 of 3 lit; BigNumber «73 % → 34 % одобряли отмену
  перевода часов (ВЦИОМ, 2011 → 2013)».
- 172.02–198.1 «Осенью 2014 … час назад … несколько регионов попросили вернуть … Новосибирск … Кто же прав? Спросим у тела.» →
  pads: «26.10.2014» page returns (ClockPlate roll back one hour); map (SP11 style, quick) with the regions that moved back
  flashing; real Novosibirsk-like evening; last shot: Варя's window at night (SP1 diorama, close on a lit window) → flash.

### 3 ЧАСЫ ВНУТРИ 198.12–256.39 (58 s) — 3D: SP7 head clock, SP1 alarm at 7:00
- card; 199.12–207.5 «Внутри у вас свои часы … утренний свет раньше, вечерний позже» → real morning light through a window
  (warm) / evening lamp (warm-orange), then **SP7** translucent head silhouette (3D glass bust, no face detail) with a glowing
  clock inside; morning light from the left pushes its hands back, evening light from the right pushes them forward.
- 208.06–231.0 «Если утром темно … уезжают на более позднее … Будильник у Вари в семь … глубокая ночь … социальный джетлаг …
  из другого пояса … разница между вами и будильником» → **SP1** Варя's window from outside at 7:00, dark; inside the alarm clock
  7:00 rings (real alarm clock footage close-up) vs the inner clock showing night (SP7 clock reads ~4:xx — no numbers on screen
  except 7:00); «СОЦИАЛЬНЫЙ ДЖЕТЛАГ» 3D word over a real airplane window at night (Pixabay «airplane window night»).
- 232.74–256.3 «Учёные из Коми … Европейского Севера … самый большой разрыв … годы вечного летнего времени … небольшая, но
  заметная … В Америке посчитали по каждой школе» → real northern town in winter (Pixabay «arctic town winter», «syktyvkar» if any),
  students silhouettes; a simple bar pair «2011–14» slightly taller (NO invented values: two bars, labelled «разрыв», no axis numbers);
  map pin jump to the USA on the Earth (SP2 swing west) → flash.

### 4 МИЛЛИАРД ПОХОДОВ В ШКОЛУ 256.39–360.17 (104 s) — 3D: SP9 coin, SP2 Earth → USA (14 states)
- card; 257.39–282.6 «Исследование … «Каррент Байолоджи» … Вашингтонский университет … 14 штатов … адрес, число детей, начало уроков
  … около восьми … занижена» → own journal-cover mock (title text only, no logo copy) + school aerials (Pixabay «school building
  aerial», «suburb morning drone»); **SP2** Earth over the USA with 14 states outlined (Natural Earth admin-1 if available; else
  pins), pins on schools; «≈ 8:00» clock.
- 283.18–295.6 «Один поход = один ребёнок в одно утро … больше миллиарда … не меньше двух миллиардов» → SP8 again but now
  CLOSE (a few walkers big, one with a reflector) then pull back: «> 1 млрд» → «≥ 2 млрд на всю страну (оценка авторов)».
- 296.21–308.9 «Представьте американскую Варю в Миссисипи … 2 млн … 20+ млн … Алабаме так же» → SP10 card: real rural road / school
  bus at dawn (Coverr/Pixabay «school bus morning» — NOT the AI-tagged bus 370907), BigNumber «2 млн → 20+ млн».
- 309.35–322.0 «…риск смертельного наезда … примерно вдвое … Подробностей нет» → real crosswalk at night in rain, reflective
  vest close-up; «≈ ×2» plate with the hedge caption; quiet, no drama.
- 322.78–347.4 «Но у монеты есть вторая сторона … Британия 1968–71 … утром больше, вечером меньше, в сумме немного меньше …
  пьяная езда … спорят» → **SP9** 3D coin (worn metal, PBR) flips: «УТРО ↑» / «ВЕЧЕР ↓»; PD/CC archive London street 1960s
  (Commons «London 1968 street», check licence) in 2.5D (`DepthPhoto`); coin wobbles and never settles.
- 347.94–360.1 «закон прошёл нижнюю палату … Сенат … есть место, где солнце встаёт после десяти …» → real Capitol exterior
  (Pixabay/Commons PD «capitol building»), then SP2 Earth swings to Asia (Kashgar hint) → flash.

### 5 КАК ЖИВУТ ДРУГИЕ 360.17–408.86 (49 s) — 3D: SP2 Spain + China
- card; 361.17–386.9 Spain: **SP2** Earth: Spain sits under the Central-European clock strip while its longitude is London's (the
  strip visibly overhangs); Madrid ~8:30, A Coruña 9:03 pinned (BigNumber «9:03 рассвет в Ла-Корунье, 21 декабря»); real Madrid
  morning street, Galicia coast; late family dinner (Pixabay «spanish dinner night», no faces close) with a 22:00 clock.
- 387.48–401.2 China: one clock over the whole country (one strip from Kashgar to Shanghai), Kashgar pin, sunrise rolls to
  **10:12** (BigNumber «10:12 рассвет в Кашгаре, 21 декабря»), real Kashgar old town / desert sunrise (Pixabay «kashgar»,
  «xinjiang»; else Commons CC with credit). «Вот оно, наше название» = the cold-open title words reappear over Kashgar (callback).
- 401.77–408.8 «А как у нас? … посчитали сами» → the map of Russia appears empty, a pen/notebook real close-up → flash.

### 6 НАШ РАСЧЁТ 408.86–474.57 (66 s) — 3D: SP2 Earth over Russia (+1 h), the rest SP11 map
- card; 409.86–424.0 «Росстат … около 170 городов … больше 100 тыс. … 77 млн … рассвет 21 декабря» → SP11 dots pop in by
  population (big first), counter «≈ 170 городов · 77 млн человек»; quick real shot of a big Russian city at night (Pixabay
  «moscow winter night» etc.).
- 424.51–442.1 «Мурманск и Норильск не в счёт … Новый Уренгой ~10:30 … Северодвинск, Архангельск, Березники, Петрозаводск …
  Дербент 7:11» → map: polar-night dashed rings on Murmansk/Norilsk; MapLabels in order (the 5 latest), then Derbent;
  BigNumber «7:11 – 10:30»; 1 real arctic city + 1 Caucasus morning shot between.
- 442.70–455.7 «после девяти … 4 из 10 … час вперёд … 9 из 10» → map clock at 9:00: dots lit/dark; then «+1 ч» flips the whole map
  (shift=1): most dots go dark; BigNumber «4 из 10 → 9 из 10». Use **SP2** Earth once here (terminator jumps 15°).
- 456.28–474.5 «Зато закаты … раньше 16:00 у половины … почти ни у кого … ≈ 33 млн … Свет никуда не исчезает, он просто
  переезжает» → map in SUNSET mode (dots glow until their `ss`), real winter sunset city/ice rink in evening; **SP12** the
  daylight bar slides one hour → flash.

### 7 СВЕТЛОЕ УТРО ИЛИ СВЕТЛЫЙ ВЕЧЕР 474.57–545.26 (70.7 s, keep the end tight) — 3D: SP1 finale
- card; 475.57–490.9 «Вернёмся к Варе … каток засветло … с лишним часом … два урока ночь, третий в сумерках … светлым вечер»
  → **SP1** two states of the same street (now: dark morning / light 15:00 rink; +1 h: darker morning / light 16:00 rink);
  real ice rink in the evening (Pixabay «ice rink evening», «skating outdoor»), classroom window dark (real).
- 491.54–506.0 «Совсем без темноты не выйдет … меньше шести часов … кому отдать эти шесть часов» → SP12 bar «< 6 ч светового дня
  в Петербурге, 21 декабря», the bar slides between «по дороге в школу» and «на катке».
- 506.61–527.6 «обещанное число … ≈ 30 млн … сейчас около миллиона … каждое утро в самые тёмные недели» → SP11 map at 10:00 with
  shift +1: dark cities pulse; BigNumber «≈ 30 млн рассвет после 10:00, если все часы на час вперёд (наш расчёт)»; then real dark
  morning crowd/commute (one shot).
- 528.19–545.26 «Правильного ответа нет … Варя выходит из школы. Фонари ещё не горят, она их не считает. … утро или вечер?» →
  **SP1** Варя walks out of school in low warm light, lamps OFF (lampsOn=0), counter absent; SP13 split frame returns for the
  question with «УТРО / ВЕЧЕР»; last image (≤ 3 s after «утро или вечер»): the split frame with the sun centred. No end card.

## 4. Kit (studio/src/lib/ws — use it, extend in your own subfolder, don't edit others)
- `theme.ts` WS palette (night blues, lamp, sun, navy), `TYPE` minimum sizes, `hm()` time format.
- `Earth.tsx` **EarthScene** (utc, cam {lat, lon, dist, tlat, tlon, tdist, fov}, clockMsk, shift, nightBoost) + `earthToScreen(lat, lon,
  cam)` for 2D pins, `ll2v`, `sunDir`. Textures NASA Blue Marble/Black Marble (PD) in `public/ws/img/`.
- `Diorama.tsx` **Diorama** (s, t, cam, counted[], lampsOn, car, wire, reflector, turn, fog, sky) + `routePoint(s, side, y)`,
  `LAMP_S`, `VARYA_SIDE`; project 3D points with `lib/three/CameraRig project()`. Variants (mum + pram, school door, ice rink)
  = add props in a copy under your folder or extend with new optional children.
- `CityMap.tsx` **CityMap** (clock, shift, cam, highlight), **MapLabel**, **MapClock**; data `data/russia.ts` generated by
  `tools/ws/make_map.py` (Natural Earth + calc/sun_final.json; `ss` = sunset).
- `Type.tsx` **BigNumber** (lime + caption), **ClockPlate** (rolling digit columns, safe on every frame), **Tag**, **Leader**,
  `rollInt`, `thin`.
- `Objects.tsx` **WinterPad**, **SunDisc**, **Timetable**, **SplitFrame**, **TripField**.
- `Grade.tsx` **WsGrade** (night / sun / data).
- To build (c1 builder): `ClockSun` (SP3) — a big wall clock (three.js: chrome rim, glass, white face, black hands, HDRI
  `public/hdri/studio_small_09_1k.hdr`), the SunDisc on an arc behind the glass, its angle = solar time, the minute hand =
  clock time; reuse in c3 (SP7 inner clock). (c4 builder): `Coin3D` (SP9).
- Shared lib (read-only for us): `Footage`, `Word3D`, `OutlineText`, `ChapterCardV2`, `Transitions`, `DepthPhoto`, `three/*`.

## 5. Footage (record EVERYTHING in studio/footage.json via `tools/ws/fetch.py`)
- Search: `python3 tools/ws/pxsheet.py <dir> <tag> "q1" "q2"` (Pixabay contact sheet), `tools/ws/cvsheet.py` (Coverr).
  Fetch + prep + register: `python3 tools/ws/fetch.py px|cv <id> <name> <ss> <dur> [speed] [chapter]` → `public/footage/ws/<name>.mp4`.
  Delete `raw/ws/px*.mp4` after prep (disk is tight). Refuse clips tagged «ai generated» (fetch.py does) and anything that looks painted.
- Already used in c0 (do not reuse as main plates): 246894 frost, 63970 snowy street with lamps, 151231 park lamp, 90453 b&w lamps,
  246391 sunrise over snow, 181863 Peter-and-Paul at dusk, 45590 Gulf + Lakhta (c0 used 8–11.6 s and 28–34.2 s), 27199 US suburb,
  144202 sunrise over town.
- Good unused candidates seen in the searches: 151233 night park snow (orange), 63968/63969 snowy street lamps, 191676 trees + street
  lamps in snow, 110238 lamp in dark, 19627 night street traffic, 730 tram in snow, 15277/15275 icy river, 148182 snow + sun drone,
  144663 winter forest sun, 144200/144203/144204 sunrise over town (same shoot as 144202: use max one more), 7033 Bern sunrise,
  204458/204461 dusk drone, 12127 dawn city lights, 6456/6457 traffic bokeh, 246894 (other parts) frost, 253051 frosty window sunset,
  388506 frost crystals. AVOID (AI/illustrated): 248162, 387909, 318549, 139134, 385740, 385887, 370907, 366698, 366542.
- Per-chapter queries: c1 «clock tower winter», «sundial», «shadow snow noon», «earth rotation» (NASA PD); c2 «alarm clock»,
  «apartment windows night», «stroller winter night» (back view), «kindergarten night», «clock hands»; c3 «sunrise window light»,
  «bedroom alarm clock», «airplane window night», «arctic town winter»; c4 «school aerial», «school bus morning», «crosswalk night
  rain», «reflective vest», «capitol building»; Commons «London 1968 street» (licence!); c5 «madrid street morning», «galicia coast»,
  «spanish dinner», «kashgar», «xinjiang desert sunrise»; c6 «moscow winter night», «murmansk», «arctic city winter», «caucasus
  morning», «ice rink evening», «sunset city winter»; c7 «ice skating outdoor evening», «classroom window», «school door», «winter
  sunset city», «crowd commute dark».

## 6. Audio
Voice untouched. ONE continuous music bed `winter_sun/music_full.wav` (545.3 + 1 s, gitignored; built by `tools/ws/music_bed.py` from
Mixkit Stock Music Free License tracks in `winter_sun/music_src/`): 577 «Cristales» film 0–206 → 593 «Opalescent» 196–478 → 1028
«Fifth of February» 472–end (its natural ending closes the film). Crossfades sit under the cards at 198.12 and 474.57.
`tools/ws/mix_audio.py` ducks it under the voice (sidechain), gain-matches the SFX bus ≥ 18 dB under the voice, low-passes it,
−14 LUFS per chapter window (windows concatenate seamlessly). SFX per chapter: `tools/ws/sfx_<slug>.py` with `sfx_common.py`
(night = wind bed, snow footsteps, soft ticks; data = paper thumps, soft pops; NO loud whooshes/scrapes, no hits except the flash).

## 7. Render
`setsid nohup nice -n 10 tools/ws/render_chapter.sh ws_cN > out/ws_cN.log 2>&1 &` (one worker at a time; CPU shared; CONC=2;
chunks resumable; bundle `tools/ws/bundle_ws.mjs`; output `out/episodes/winter_sun/ws_cN.mp4`). Look-dev stills:
`node tools/ws/bundle_ws.mjs out/.bundle_ws && SERVE_URL=$(pwd)/out/.bundle_ws node tools/stills.mjs <dir> WSx-yy-name:frame`.
3D frames cost 2–4 s each on CPU: test at stills, render once.
