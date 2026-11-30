# SCENE PLAN: «Что если бы вы платили налог за то, что дышите?» (director pass, 30.11.2026)

Builders' working document. Binding: owner's «средний путь» (`ru_geo/docs/VISUAL_STANDARD.md`, end): close to the reference
https://youtu.be/iUT5JvkZJf0 — real footage with 3D/2D graphics INSIDE it, big numbers; per chapter 2–3 strong 3D scenes (each
≤ 8 s: software WebGL is slow), the rest footage, 2.5D, compositing and fast 2D. Bar for the whole film = the finished cold open
`ru_geo/studio/out/episodes/breath_tax/bt_c0.mp4` (source `studio/src/chapters/bt_c0/`).

Times are FILM seconds (= `vo_clone/vo.mp3` seconds, 568.40 s, 30 fps → 17 052 frames). Cut on real pauses: `breath_tax/pauses.txt`
(silencedetect −38 dB / 0.18 s, whole file) and word starts `breath_tax/words.json` ([start, end, word], faster-whisper small, ±0.1 s;
digits written as numbers; after long silences the first word start can be ~0.4 s early — trust the pause end instead). `film.json`
caption times are ESTIMATES: never cut on them. Narration never changes. Numbers on screen = numbers in the narration with the same
hedges («около», «примерно», «больше», «≈», «>»). Facts: `RESEARCH.md`; our maths: `calc/calc_out.txt`; critics: `review/`.

## Chapters (film s → frame)
| # | chapter | start s | frame | length | builder |
|---|---|---|---|---|---|
| 0 | ХОЛОДНЫЙ СТАРТ | 0.00 | 0 | 57.04 s | director — BUILT (`bt_c0`) |
| 1 | ВЫДОХ ЧЕЛОВЕЧЕСТВА | 57.04 | 1711 | 80.77 s | A (`bt_c1`) |
| 2 | КУРЬЕР ПЛАТИТ БОЛЬШЕ | 137.81 | 4134 | 93.47 s | A (`bt_c2`) |
| 3 | НАШ РАСЧЁТ | 231.28 | 6938 | 74.34 s | A (`bt_c3`) |
| 4 | ДОЛГ, КОТОРЫЙ ВОЗВРАЩАЕТСЯ | 305.62 | 9169 | 89.12 s | B (`bt_c4`) |
| 5 | ВОЗДУХ УЖЕ ОБЛАГАЛИ | 394.74 | 11842 | 90.90 s | B (`bt_c5`) |
| 6 | ЗА ЧТО ПЛАТИТЬ | 485.64 | 14569 | 82.76 s → end 568.40 (frame 17052) | B (`bt_c6`) |

Each chapter's voice starts ~1.0 s after the chapter time (the card sits in that gap): FILM_FROM = round(start × 30), TOTAL = next
chapter's frame − FILM_FROM. The previous chapter's last shot has `out: "flash"`.

## 0. The film in one paragraph
A film about a BILL that turns out to be addressed to the wrong thing. Three worlds: **AIR** (people breathing, crowds, sky; cool clean
daylight; white-teal breath puffs = people's CO2), **PAPER** (our FAKE invoice on a warm wood desk; red «ВЫДУМАНО» stamp; rubles in
lime), **CARBON** (where the real bill lies: fossil = oil-black/flare-orange puffs that pile up; the loop = wheat gold/leaf green that
returns). Signature devices that recur and evolve: (1) **the invoice** (SP1) — arrives in c0, thickens for Миша in c2, gets two real
sums in c3, is torn by Миша in c6; (2) **breath puffs** — white for people, ORANGE for fuel/methane: the colour IS the argument
(«по тоннам, но не по градусам»); (3) **Миша, the figurine courier** (SP3) — never a stock face; (4) **the breathing Earth** (SP2).
The film closes the loop: Миша tears the invoice, rides off at sunrise breathing freely; final question with three words ВЫДОХ /
БЕНЗОБАК / ТАРЕЛКА.

## 1. Rules for every builder (design out the owner's defect list from the start)
- **No split-flap / random glyphs**, ever. Numbers ROLL in clean digit columns (`lib/bt/Type.tsx` `ClockPlate`/`RubleRoll`, `rollInt`)
  or appear whole (printed on paper). Check held frames.
- **Subject on frame 0** of every shot: no empty/dark openings, no fades from black; 3D shots open already composed.
- **Stock max 2 uses in the film, different trims** (second use as a heavily blurred bg counts as a use). Check `studio/footage.json`
  (all `bt/` records) before fetching. c0 uses: breath woman (Coverr g6EacQ7hY2 ×2 — DONE, don't reuse), reading 212508, shop
  B5tZwTq3xh, plane window F2WKi7byQJ, Roman Baths 145602 (×2 — done), metro crowd 7723 (×2 — done), takeoff 176930, wheat 166439
  (1 use left: c4 may use a different trim), private jet Coverr c9QWX5kH4L (1 use left: c6 paradox may reuse a different trim).
- **Text**: ≥ 80 px from every edge, never overlapping other text; main words/numbers ≥ 65 px, captions ≥ 38 px (`TYPE` in
  `lib/bt/theme.ts`). Long Cyrillic lines: check the still at the END of the shot (title of c0 had to drop to 84/100 px).
- **Off-style stock is refused**: no smiling call-centre/business clichés, no AI/illustrated clips (fetch.py refuses Pixabay
  «ai generated»; also refuse anything painted/too-perfect: e.g. Pixabay 264862/265858 airliners, 296335 jet, 388467 Christmas mailbox),
  **no news clips, no politicians**, no real tax-service visuals.
- **Миша** = the `Courier3D` figurine (orange jacket, graphite backpack, faceless head) or a 2D silhouette/hands only. Real stock
  couriers only from behind/far and never captioned as Миша.
- **The invoice** = `lib/bt/Invoice.tsx` design only (no coat of arms, logos, QR, barcodes, form numbers, agency names); «ВЫДУМАНО» on
  every appearance.
- **Number-heavy stretches**: ≤ 12 s on one graphic, ≤ 2 numbers on screen at once, every number is an EVENT (a coin drops, a puff
  swells, a stamp lands, a bar slides), back to footage within ≤ 8 s. Chapter 3 (НАШ РАСЧЁТ) is the danger zone: alternate
  number → footage → number.
- Real plans 1–3 s; graphic scenes 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row without a real
  shot between (except one continuous scene). Camera always drifts.
- **SFX** soft: `tools/bt/mix_audio.py` gain-matches the SFX bus ≥ 18 dB under the voice (do not bypass); whooshes low-passed and
  quiet; no hits except the flash into a chapter card. Breath swells (`breath_swell` in `sfx_bt_c0.py`) are the episode's sound.
- **Finale ≤ 30 s of picture after «Поэтому настоящий вопрос…» (538.5)**; last image ≤ 1 s after «комментариях.» (567.62).
- Grades: wrap each shot in `<BtGrade look="air|paper|fossil|field|data">` (`lib/bt/Grade.tsx`); neutral overlays in `top`.
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `ChapterCardV2` 1.0 s (number + title over the chapter's own
  world, blurred) → straight into the chapter's strongest shot.

## 2. Set pieces (13; 3D marked ★ — each ★ shot ≤ 8 s)
| # | Set piece | Where | Kind |
|---|---|---|---|
| SP1 | **КВИТАНЦИЯ** — our invoice on a warm wood desk, slides out of a kraft envelope, rows type, total printed, stamp «ВЫДУМАНО» | c0 (built), c2 (Миша's invoice is a THICK stack next to the accountant's single sheet: pass `name`), c3 (two invoices 3 600 ₽ / 2 300 ₽), c6 (Миша tears it) | ★ `InvoiceDesk3D` + 2D `InvoiceCard` |
| SP2 | **ДЫШАЩАЯ ЗЕМЛЯ** — NASA Earth, every population centre exhales white puffs | c0 (built), c1 (1985 thin → 2015 thick: `opacity`/`n` grow; «нас просто стало больше»), c5 (pins: Дания, Новая Зеландия), c6 (≈ 174 млрд € over the whole planet) | ★ `lib/bt/Earth.tsx` + `BreathPuffs` |
| SP3 | **МИША** — figurine courier on a miniature street; breathing rate = puff rate | c0 (built), c2 (intro «ему 32 … придумали» tag ПЕРСОНАЖ ПРИДУМАН; uphill = puffs every 0.4 s; holds breath = puffs stop, cheeks… then a big burst; sleeps = slow puffs), c6 finale (sunrise ride, deep breath) | ★ `Courier3D` (+ add a bed/sofa prop in `lib/bt/a/`) |
| SP4 | **ОДИН ВЫДОХ = ПАРА РИСИНОК** — one breath puff on a tiny brass scale balanced by two rice grains (real rice macro around it) | c1 | ★ (small 3D: copy desk lighting; or 2.5D over rice macro footage) |
| SP5 | **ВОДА С МЕТКАМИ** — glass of water (real), two coloured tagged atoms (O-18 orange, H-2 teal) leave a silhouette body: one only as water, one also as CO2; the difference = the gas | c1 | 2D over footage |
| SP6 | **СТРАНА ВЫДОХА** — ranked bars Китай / США / Индия; a breath-teal bar «СТРАНА ВЫДОХА» slides into № 4 above Россия; then «по тоннам, но не по градусам» thermometer stays flat | c1 | 2D `CountryBars` |
| SP7 | **ПЕЧКА В КЛЕТКЕ** — food burns in a cell (warm glow), CO2 travels by blood to `Lungs`, lungs only carry it out | c2 | 2.5D (microscope-like footage + `Lungs`) |
| SP8 | **ТАРИФЫ ТЕЛА** — breath «bags» on a balance: ночь сна 180 г vs час бега 240 г; марафон ≈ 1 кг; stadium real footage with thousands of puffs → ≈ 6 т; airliner with ORANGE puffs ≈ 7,6 т/ч (fuel) | c2 | 2D + footage composites (`Puffs2D`) |
| SP9 | **ТОННА ИЗ ВОЗДУХА** — a translucent 3D cube of one tonne of CO2 (≈ 8 m side: 1 t ÷ ≈1,9 kg/m³ ≈ 520 m³ at ~10–15 °C — add this line to calc/calc.py before captioning the size; otherwise no size label; the narration does not say it, so it is a visual scale only) next to the figurine Миша; price tag ≈ 85 € swings on it | c3 | ★ (new `lib/bt/a/TonneCube.tsx`) |
| SP10 | **КОПЕЙКИ** — a ruble coin fills over ~4 h (clock + `RubleCoin`), «≈ 4 коп.» drop for this video | c3 | 2D `Coin.tsx` |
| SP11 | **ДВА УГЛЕРОДА** — the loop: one green carbon dot flies field → bread → Миша → air → field (closes); an orange dot rises from underground oil and never goes back — the orange pile grows | c4 | ★ (3D ring over a wheat-field plate, `lib/bt/b/CarbonLoop.tsx`) |
| SP12 | **КОРОВА** — cows on a meadow (real); white CO2 puffs (free) vs ORANGE methane puffs (×dozens warming) from the same cow; Denmark pin; «1 корова ≈ 20 человек» | c4 end, c5 | footage + `Puffs2D` + SP2 pin |
| SP13 | **НАЛОГИ НА ВОЗДУХ В ИСТОРИИ** — English house: windows brick up one by one (2.5D on a real/PD photo); Руси «от дыма» = chimney smoke counted; 1724 «душа» tally; German Luftkurort sign (own design) + 1–5 €/ночь | c5 | 2.5D (`DepthPhoto`) + 2D |
| SP14 | **ПАРАДОКС ЧЕКОВ** — two thermal receipts print side by side: КУРЬЕР ≈ 10 ₽ (long) vs ПАССАЖИР ЧАСТНОГО САМОЛЁТА ≈ 6 ₽ (short); a balance tips the «wrong» way; then a calm seat vs pedalling legs | c6 | 2D (copy `lib/hg/Ticket.tsx` → `lib/bt/b/`) |

## 3. Cold open as built (0–57.04, 16 shots, cuts on pauses) — `src/chapters/bt_c0/timeline.ts`
breath (real, СЧЁТ ЗА ВОЗДУХ) → ★ invoice (3D desk, 2 100 ₽) → reading (×2) → shop / plane window struck out → just breathing + lungs →
★ stamp ВЫДУМАНО → metro crowd + puffs «ТОННЫ — НАСТОЯЩИЕ» → Roman Baths «БАТ, АНГЛИЯ» → ★ breathing Earth «> 2 млрд т» → crowd
(number holds) → takeoff + bars «больше чем вдвое» → wheat + flat thermometer «ПОЧЕМУ?» → lungs + tariff gauge «заплатить … уменьшить»
→ ★ figurine courier «ПЛАТИЛ БЫ БОЛЬШЕ» → private jet «ПЛАТИЛ БЫ МЕНЬШЕ» → title over steam → flash.

## 4. Chapter plans (film s; suggestions on real pauses — builders refine, never weaken)

### 1 ВЫДОХ ЧЕЛОВЕЧЕСТВА 57.04–137.81 (80.8 s) — ★ SP4 rice scale, ★ SP2 Earth 1985→2015
- 57.04–58.10 card «1 ВЫДОХ ЧЕЛОВЕЧЕСТВА» (bg: blurred real breath/crowd).
- 58.10–63.4 «Один спокойный выдох … 30 или 40 миллиграммов» → real slow exhale in cold light (new clip, not the c0 woman; Coverr/Pixabay
  «exhale», «breath fog», back-lit profile) → ★ SP4: the puff sits on a tiny scale pan; BigNumber «≈ 30–40 мг CO2 в одном выдохе (наш
  расчёт)» at «миллиграммов».
- 63.55–69.7 «Примерно как пара рисовых зёрнышек. Но вы делаете так около 20 000 раз в сутки, даже во сне» → rice macro (real) with two
  grains highlighted; then a counter `rollInt` 0 → 20 000 over a night bedroom window (real) — one number per shot.
- 71.37–93.84 «Как сложить … от младенцев до стариков … вода с метками … по разнице …» → real: baby hands / elderly hands (no faces needed),
  lab sample tubes, a glass of water → SP5 two tagged atoms (O-18 orange, H-2 teal) leave a silhouette: «ТОЛЬКО С ВОДОЙ» vs «С ВОДОЙ И
  CO2»; the gap glows = «выдохнул». Event every ~1.5 s; back to footage at 84.7.
- 94.63–103.34 «В 1985 … чуть больше миллиарда … через 30 лет два миллиарда» → ★ SP2 Earth: puffs thin (1985) → thick (2015), year
  plate rolls 1985 → 2015 (`ClockPlate`), BigNumber «1,18 → 2,05 млрд т» (exact pair from SCRIPT big; narration says «чуть больше
  миллиарда … два миллиарда» — use «> 1 млрд → 2 млрд т» if the fact-checker prefers narration wording) ≤ 8 s.
- 104.06–114.25 «Мы стали больше дышать? Почти нет … на седьмую часть … больше 60 % роста … нас просто стало больше» → real maternity ward
  (babies, no faces) / station crowd timelapse; split bar: «+1/7 на человека» small vs «> 60 % — нас больше» (two segments, no axis).
- 115.03–132.63 «выдох стал отдельной страной … четвёртой: после Китая, США и Индии. Впереди России. По тоннам, но не по градусам» →
  real factory chimneys at dusk (Pixabay «chimney smoke dusk») → SP6 bars (the teal «СТРАНА ВЫДОХА» slides into № 4) → «по тоннам»:
  the bars stay, a thermometer next to the teal bar stays flat (callback to c0).
- 133.37–137.81 «Но с кого в этой стране брать налог?» → real crowd faces BLURRED/back view → SP1 2D invoice with an empty «Плательщик:
  ?» row → flash.

### 2 КУРЬЕР ПЛАТИТ БОЛЬШЕ 137.81–231.28 (93.5 s) — ★ SP3 Миша (intro + breath-hold), ★ SP1 thick invoice
- card; 138.87–152.13 «Знакомьтесь, Миша. Ему 32 … на велосипеде, и его мы тоже придумали. Квитанция у Миши толще, чем у соседа-бухгалтера.
  Все цифры про Мишу дальше мы посчитали сами» → ★ SP3 figurine intro (Tag «МИША, 32 · ПЕРСОНАЖ ПРИДУМАН»), real city courier from far
  behind (Pixabay «bicycle courier», back view only), ★ SP1 desk: Миша's invoice stack (thick) vs accountant's sheet; BigNumber «× 1,5 выдох
  курьера против офисного дня (наш расчёт)».
- 152.88–167.64 «Углекислый газ рождается не в лёгких, а в клетках … тело сжигает еду … лёгкие только выносят … чем больше крутит педали»
  → SP7: real microscope-style cells footage (Pixabay «cells microscope», check not CGI-AI) with a warm «печка» glow → `Lungs` carry
  puffs out → real cyclist pedalling uphill (legs only).
- 168.39–181.16 «Миша решает схитрить и задерживает дыхание. Бесполезно … ждёт в крови, как квитанция в почтовом ящике … выдохнет всё»
  → ★ SP3: puffs STOP, a stopwatch plate rolls 0:00 → 0:40 (clean digits), a CO2 «envelope» counter fills; then one big burst of puffs.
  Real stopwatch close-up between.
- 181.90–187.79 «Пока Миша не дышит, подпишитесь … единственное, что бесплатно» → keep it on the figurine frozen mid-breath + our own
  subscribe pill (no YouTube UI copy): «0 ₽» stamped green.
- 188.56–201.92 «больше спать … 180 г … час бега дороже … марафон ≈ 1 кг» → SP8 balance: «НОЧЬ СНА 180 г» vs «ЧАС БЕГА 240 г» (2 numbers
  max), real bedroom at night / runner in a park at dawn (back/legs), «марафон ≈ 1 кг» on real marathon crowd.
- 202.65–209.91 «стадион на 80 000 … около шести тонн … крик «Гол!»» → real stadium crowd (Pixabay «stadium crowd», no team logos
  readable, no faces close) with `Puffs2D` over the stands; BigNumber «≈ 6 т за матч (наш расчёт)».
- 210.64–219.78 «меньше, чем лайнер за час … по тоннам, но не по градусам: тонны лайнера пришли из нефти» → real airliner cruising
  (Coverr «airplane above clouds»), its puffs ORANGE (fossil) «≈ 7,6 т/ч»; the 6-т white cloud next to it is smaller.
- 220.55–231.28 «странный налог. Спортсмены и курьеры платят больше всех, дешевле всего лежать на диване. Но сколько это в рублях?» →
  real athlete training / a man on a sofa (feet + remote only) → `RubleCoin` spins in on «в рублях» → flash.

### 3 НАШ РАСЧЁТ 231.28–305.62 (74.3 s) — ★ SP9 tonne cube, ★ SP1 two invoices. DANGER ZONE: alternate number ↔ footage
- card; 232.33–247.74 «Цену тонны придумывать не нужно. В Европе заводы и электростанции покупают на бирже разрешения … ≈ 85 €» → real
  European power plant / cooling towers (no logos), then ★ SP9 tonne cube with price tag «≈ 85 € тонна CO2 в системе квот ЕС, конец
  ноября 2026». No exchange UI copies (own generic ticker line if needed).
- 248.45–260.45 «Средний человек … 275 кг … курс ЦБ … около 2 100 ₽» → real family walking in a park (back view) → a chain that converts
  in THREE steps, one number at a time: «≈ 275 кг» (puff on a scale) → «≈ 23 €» (coin) → «≈ 2 100 ₽» (the c0 invoice total, callback).
- 261.23–271.45 «У Миши своя квитанция: ≈ 3 600 ₽. У соседа-бухгалтера ≈ 2 300 ₽ … платит больше» → ★ SP1 desk: two invoices side by
  side (`name` «МИША» / «СОСЕД-БУХГАЛТЕР»), totals printed one after the other; real office desk with an accountant's hands between.
- 272.20–279.70 «рубль набегает за 4 часа … вы надышали на 4 копейки» → SP10 coin fills on a clock face (4 h) → real person watching a
  phone at night (hands/screen glow only) → «≈ 4 коп.» coin drops.
- 279.70–287.43 «вся Россия ≈ 40 млн т … чуть больше 2 % …» → real Moscow metro / Russian city night lights (Pixabay, no politicians,
  no news) → a pie/strip: «≈ 2 %» sliver of Russia's fuel+cement CO2.
- 288.17–305.62 «налог посчитать можно … главная оговорка … углекислый газ из нашего выдоха планету не греет. Почему?» → real scientist
  writing (hands) → Earth from space (SP2 still frame or NASA PD footage) → the thermometer (c0 callback) → «ПОЧЕМУ?» → flash.

### 4 ДОЛГ, КОТОРЫЙ ВОЗВРАЩАЕТСЯ 305.62–394.74 (89.1 s) — ★ SP11 carbon loop, ★ SP3 short (Миша eats a bun → exhales)
- card; 306.68–323.22 «Утром Миша съел булку. Углерод … летом летал в воздухе. Его поймала пшеница … зерно … мука. Миша выдохнул обратно.
  Воздух забрал своё, одолженное прошлым летом» → real bakery bread close-up → wheat in summer wind (166439 different trim, or a new
  clip) → flour mill → ★ SP11 green dot closes the loop (field → bread → Миша figurine → air → field). Tag «ДОЛГ ВОЗВРАЩЁН».
- 323.94–338.35 «С нефтью, газом и углём иначе … миллионы лет … добавляем … главная причина потепления» → real oil pump jack / coal mine
  / car exhaust in a city (no brands) → SP11 orange dots rise from underground and pile up; the thermometer finally RISES (contrast
  with c0's flat one).
- 339.15–352.08 «Учёные так и пишут: мы не говорим, что дыхание меняет климат … точный учёт» → real scientist notes (hands), forest
  canopy drone; one quote card in our type (no journal logos): «Мы не говорим, что дыхание меняет климат» — авторы исследования.
- 352.84–374.08 «честная вторая сторона … дорога булки до тарелки … тракторы, удобрения, фуры, холодильники, вырубка … в 8–9 раз» → fast
  real montage (tractor, fertiliser spreading, truck on highway, supermarket fridge, deforestation aerial — 1–1.5 s each, each tagged
  with one word) → BigNumber «≈ × 8–9 выбросы системы питания против выдоха, 2015».
- 374.83–394.74 «коровы … метан … в десятки раз сильнее … одна страна уже решила брать деньги» → SP12 real cows on a meadow, white vs
  ORANGE puffs; a methane molecule (2D, CH4) «× десятки» → flash.

### 5 ВОЗДУХ УЖЕ ОБЛАГАЛИ 394.74–485.64 (90.9 s) — ★ SP2 Earth pins (Дания → Новая Зеландия), SP13 2.5D history
- card; 395.80–418.21 «Это Дания. С 2030 года фермеры будут платить … первый такой налог … деньги вернуть … 1 корова ≈ 20 человек …
  её тонны греют, наши нет» → ★ SP2 Earth swings to Denmark (pin «ДАНИЯ · С 2030»), real Danish farm/dairy barn (no farmer faces close),
  balance: 1 cow (orange) = 20 figurines (white) «1 корова ≈ 20 человек (наш расчёт)».
- 418.94–442.22 «Новая Зеландия: коров и овец в 6+ раз больше … почти половина выбросов … 2003 … «налог на пуки» … трактор к парламенту
  … отказались» → ★ SP2 Earth whip to NZ (pin), real NZ sheep hills; our OWN newspaper mock (invented masthead, marked «ВЫДУМАННАЯ
  ГАЗЕТА» small, headline «НАЛОГ НА ПУКИ?») — NO real newspapers, NO news footage, NO politicians; a toy-like tractor silhouette rolls
  across a stylised parliament outline (generic dome, not the real Beehive).
- 443.01–455.69 «Англия, 155 лет налог с окон … «налог на свет и воздух» … окна закладывали кирпичом» → SP13 real old English house
  with bricked windows (Commons CC/PD, credit) in `DepthPhoto`; windows brick up one by one; «1696–1851».
- 456.46–469.03 «На Руси «от дыма» … Пётр I, 1724, с каждой мужской души» → real old wooden village in winter, chimney smoke (Pixabay),
  smoke columns counted «1, 2, 3 …» (rolling), then «1724» plate; a ledger page (own design, no archive scans needed).
- 469.81–485.64 «Германия, «воздушные курорты» … курортный сбор 1–5 €/ночь … едут за воздухом» → real Alpine village / mountain air
  (Pixabay «bavaria village», «alps fresh air»), own sign «LUFTKURORT» styled as a generic road sign (no state emblems), BigNumber
  «1–5 € / ночь» → flash.

### 6 ЗА ЧТО ПЛАТИТЬ 485.64–568.40 (82.8 s) — ★ SP2 Earth total, ★ SP3 finale ride (+ SP1 tear can be 2D)
- card; 486.70–498.65 «Если бы всё человечество … > 170 млрд € … Россия ≈ 310 млрд ₽» → ★ SP2 Earth wrapped in puffs; BigNumber
  «≈ 174 млрд € в год» → real Russian city aerial → «≈ 310 млрд ₽» (one number per shot).
- 499.37–519.39 «обещанный парадокс … частный самолёт за час — тонны … налог только на выдох, в кресле дышат спокойно … день на
  велосипеде ≈ 10 ₽, день в частном самолёте ≈ 6 ₽» → real private-jet interior (Pixabay «private jet interior», no faces) / jet exhaust
  ORANGE puffs; the courier figurine; SP14 two receipts print: «≈ 10 ₽» long, «≈ 6 ₽» short.
- 520.14–537.78 «Самый большой счёт тому, кто больше двигается, а не кто больше жжёт … налог с головы: семья с тремя детьми … богатая
  или бедная … через год снова вырастет пшеницей» → real big family dinner (back view/hands), a balance «двигается ⇄ жжёт», wheat
  sprouting timelapse (real).
- 538.53–550.70 «настоящий вопрос не в дыхании … долг, который сразу возвращаем … настоящий счёт: труба электростанции, бензобак,
  тарелка» → three fast real shots, each tagged: ТРУБА / БЕНЗОБАК / ТАРЕЛКА (power-plant chimney, fuel nozzle, dinner plate).
- 551.46–558.15 «Миша рвёт выдуманную квитанцию, садится на велосипед и дышит полной грудью. Бесплатно.» → SP1 invoice torn in two (2D
  paper halves fall, or 3D if time allows) → ★ SP3 Миша rides off at sunrise (warm light, slow deep puffs), «БЕСПЛАТНО» stamp green.
- 558.91–568.40 the question: three words ВЫДОХ / БЕНЗОБАК / ТАРЕЛКА appear on «на выдох, на бензобак или на тарелку?», hold to the end
  with «Напишите одно слово в комментариях» as a small line. Last image ends ≤ 1 s after the last word. No end card.

## 5. Kit (studio/src/lib/bt — use it; builders extend in `lib/bt/a/` (A) or `lib/bt/b/` (B); don't edit other episodes' kits)
- `theme.ts` — BT palette (air / breath / paper / stamp / ruble / fossil / wheat / courier), `TYPE` minimums (+ `safe: 80`), `clamp`,
  `lerp`, `lerp3`, `rub()` (thin-space thousands).
- `Grade.tsx` — `BtGrade look="air|paper|fossil|field|data"`.
- `Type.tsx` — re-exports ws `BigNumber`, `ClockPlate`, `Tag`, `Leader`, `rollInt`, `thin`; adds `RubleRoll`, `Strike` (marker line),
  `Kicker` (caps line ≥ 38 px). `₽` renders from the fallback font (Montserrat files have no ₽) — fine; write «CO2» (the subscript ₂ is
  not in our font files).
- `Invoice.tsx` — `drawInvoice(g,W,H,{rows, shown, total, name, title, sub})` + 2D `InvoiceCard`. `INVOICE_ROWS`.
- `Invoice3D.tsx` — ★ `InvoiceDesk3D` (f, cam, slide, shown, total, name, stampAt, envelope); `useTex`, `useCanvasTex` (redraws a canvas
  texture and HOLDS the frame until it is uploaded — use it for any canvas text inside a ThreeCanvas, otherwise stills render black).
- `fontGate.ts` — `useFontGate()` (blocks the frame until fonts are ready; any canvas text must wait for it).
- `Breath3D.tsx` — ★ `BreathPuffs` (frame-driven 3D puffs; emitters {pos, dir, period, size, weight, life}; color white = people,
  BT.fossil = fuel/methane; `additive` over the Earth).
- `Earth.tsx` — ★ `EarthScene` (copy of ws Earth without city dots; `inner` = three.js children inside the canvas), `earthToScreen`,
  `ll2v`, `POP_CENTERS` (population-weighted emitters).
- `Courier3D.tsx` — ★ `CourierScene` (t, x, cam, cadence, breathPeriod, puffs), `CourierFigure`, `courierHead()` for tags.
  Bike at the origin, street slides by −x. Variants (uphill tilt, breath-hold, bed, sunrise) → copy into `lib/bt/a|b/`.
- `Lungs.tsx` — `Lungs` (inflate with `breathCycle(t, perMin)`), `BreathGauge` (tariff dial).
- `Bars.tsx` — `CountryBars` (ranked, breath row slides in), `TwoBars` (A vs B inside footage).
- `Coin.tsx` — `RubleCoin` (spins in), `CoinStack`.
- `Objects.tsx` — `Puffs2D` (breath puffs from screen points — composite on crowds/stadiums/cows; set `color` "232,116,42" for fossil
  or methane), `Thermometer` (level 0..1).
- To build: A — `TonneCube` (SP9), cell/lungs SP7, balance SP8; B — `CarbonLoop` (SP11), `ReceiptPrint` (SP14: copy `lib/hg/Ticket.tsx`),
  window-bricking SP13.
- Shared lib (read-only): `Footage`, `Word3D`, `OutlineText`, `ChapterCardV2`, `Edit`, `Transitions`, `DepthPhoto`, `three/*`, `ws/Type`.
- Textures in `public/bt/` are hard links (no extra disk): `bt/img/earth_*.jpg` (NASA, PD), `bt/tex/wood_*` (Poly Haven CC0).

## 6. Footage (record EVERYTHING in studio/footage.json via `tools/bt/fetch.py`)
- Search: `python3 tools/bt/pxsheet.py <dir> <tag> "q1" "q2"` (Pixabay contact sheet; key from env, never printed), `tools/bt/cvsheet.py`
  (Coverr, proxy-injected key). Look at the sheet, then pull a raw clip with `fetch.py … <ss> 0` and make an 8-frame strip to pick the
  trim (see the c0 workflow); final: `python3 tools/bt/fetch.py px|cv <id> c<N>_<what> <ss> <dur> [speed] bt_c<N>` →
  `public/footage/bt/<name>.mp4` + record in footage.json. Delete `raw/bt/<file>.mp4` right after prep (disk is ~1 GB). Poly Haven
  (CC0) for textures/HDRIs, NASA (PD) for Earth, Commons only PD/CC with credit (`credit=` on Footage/`SourceCredit`).
- Per-chapter queries — c1: «exhale cold», «breath fog backlit», «rice grains macro», «bedroom night window», «baby hands», «old hands»,
  «lab test tubes», «glass of water», «maternity ward», «train station crowd timelapse», «factory chimney dusk»; c2: «bicycle courier»,
  «cyclist uphill», «cells microscope», «stopwatch», «man sleeping bed», «runner park morning», «marathon runners», «stadium crowd»,
  «airplane above clouds», «man on sofa remote»; c3: «power plant cooling tower», «family walking park», «office desk calculator»,
  «phone at night hands», «moscow metro crowd», «gas flare», «scientist writing»; c4: «bread bakery», «wheat field summer», «flour mill»,
  «oil pump jack», «coal mine», «car exhaust», «forest canopy drone», «tractor field», «fertilizer spreading», «truck highway»,
  «supermarket fridge», «deforestation aerial», «cows meadow»; c5: «danish farm», «dairy barn», «new zealand sheep», «old english house»,
  Commons «bricked up window», «wooden village winter chimney smoke», «bavaria village», «alps village»; c6: «private jet interior»,
  «family dinner», «wheat sprouting timelapse», «power plant chimney», «fuel nozzle», «dinner plate», «cyclist sunrise».

## 7. Audio
Voice untouched. ONE continuous music bed `breath_tax/music_full.wav` (569.4 s, gitignored; built by `tools/bt/music_bed.py` from Mixkit
Stock Music Free License tracks in `breath_tax/music_src/`, no vocals): 634 «Your Breath» film 0–137.8 → 568 «Focus on Yourself»
132.8–394.8 → 594 «River Flow» 389.7–end (its natural ending closes the film). Crossfades (5 s) sit under the cards at 137.81 and
394.74. `tools/bt/mix_audio.py` ducks the bed under the voice (sidechain), gain-matches the SFX bus ≥ 18 dB under the voice, low-passes
it at 4 kHz and normalises each chapter window to −14 LUFS. SFX per chapter: `tools/bt/sfx_bt_cN.py` (copy `sfx_bt_c0.py`; helpers in
`tools/bt/sfx_common.py`): breath swells, city hush, paper slides, soft ticks/pops; fossil shots = low rumble; NO loud whooshes.

## 8. Render
`BUNDLE=$(pwd)/out/.bundle_bt_a setsid nohup nice -n 10 tools/bt/render_bt.sh bt_cN > out/bt_cN.log 2>&1 &` (ONE worker; CONC=2; chunks
resumable; bundle `node tools/bt/bundle_bt_lowdisk.mjs out/.bundle_bt_a` — hard-links public/, ~no disk; output
`out/episodes/breath_tax/bt_cN.mp4`; chunks + silent mp4 + bundle deleted at the end, `KEEP_BUNDLE=1` keeps the bundle). Look-dev:
`SERVE_URL=$(pwd)/out/.bundle_bt_a node tools/stills.mjs <dir> BT1-ChapterName:0,45,90 BT1-03-shotName:0` (frames 0 / middle / end of
each shot). 3D frames cost 2–8 s each on CPU (invoice desk ≈ 7 s, Earth ≈ 2 s, courier ≈ 3 s): test at stills, render once.
