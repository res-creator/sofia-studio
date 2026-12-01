# SCENE PLAN: «Что если бы вместо стипендии вам платили нейросетью?» (director pass, 01.12.2026)

Builders' working document. Binding: **owner's decision 30.11** (`ru_geo/HANDOFF_MYSL.md`, last section): this film has **ZERO 3D** (no
ThreeCanvas at all; `lib/DepthPhoto` renders BLACK in this headless Chromium anyway). Everything is real footage, **2.5D via
`lib/as/Depth25`** (real photo → `tools/depth.py` → `tools/as/layers.py` → CSS layers), cut-outs, and fast 2D graphics, above all the
episode's three signature devices: the **TOKEN METER**, our own **neutral chat/screen UI**, and **ruble price tags / the balance**.
No character, no figurine: the viewer is «вы». Bar for the whole film = the finished cold open
`ru_geo/studio/out/episodes/ai_stipend/as_c0.mp4` (source `studio/src/chapters/as_c0/`, contact sheet `ai_stipend/review/as_c0_contact.jpg`).
Visual rules otherwise as `ru_geo/docs/VISUAL_STANDARD.md` (type, pacing, П2 flash, no clichés).

Times are FILM seconds (= `vo_clone/vo.mp3` seconds, **591.70 s**, 30 fps → **17 751 frames**). Cut on real pauses:
`ai_stipend/pauses.txt` (silencedetect −38 dB / 0.18 s) and word starts `ai_stipend/words.json` ([start, end, word], faster-whisper small,
±0.1 s; numbers come out as digits, Chinese names come out garbled: «ХФЭ» = Хэфэй, «Тунзи» = Тунцзи; after a long silence the first word
can be missing or ~0.5 s early — trust the pause end). Sentence times below were matched automatically (± 0.3 s; «~» = estimated):
**re-check every cut in words.json/pauses.txt**. `film.json` caption times are ESTIMATES: never cut on them. `env.json` = voice
loudness per frame. Narration never changes. On-screen numbers = narrated numbers with the same hedges («до», «почти», «около»,
«примерно», «≈», «больше») and «наш расчёт» where SCRIPT says so. Facts: `RESEARCH.md` (§10 = on-screen captions → sources); maths
`calc/calc_out.txt` (re-run 30.11.2026 with CBR 30.11 + live price pages: unchanged); critics + fact-check `review/`.

## Chapters (film s → frame)
| # | chapter | start s | frame | length | builder |
|---|---|---|---|---|---|
| 0 | ХОЛОДНЫЙ СТАРТ | 0.00 | 0 | 53.36 s | director — BUILT (`as_c0`) |
| 1 | ЗАРПЛАТА В ТОКЕНАХ | 53.36 | 1601 | 81.03 s | A (`as_c1`) |
| 2 | СТО МИЛЛИОНОВ ЭТО СКОЛЬКО | 134.39 | 4032 | 57.30 s | A (`as_c2`) |
| 3 | СКОЛЬКО ЭТО В РУБЛЯХ | 191.69 | 5751 | 87.72 s | A (`as_c3`) |
| 4 | НА ЧТО ИХ ТРАТЯТ | 279.41 | 8382 | 80.50 s | A (`as_c4`) |
| 5 | КОСТЫЛЬ | 359.91 | 10797 | 105.64 s | B (`as_c5`) |
| 6 | РЕПЕТИТОР | 465.55 | 13966 | 64.01 s | B (`as_c6`) |
| 7 | ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ | 529.56 | 15887 | 62.14 s → end 591.70 (frame 17751) | B (`as_c7`) |

Each chapter's voice starts ~1.0 s after the chapter time (the card sits in that gap): FILM_FROM = round(start × 30), TOTAL = next
chapter's frame − FILM_FROM (c1 2431, c2 1719, c3 2631, c4 2415, c5 3169, c6 1921, c7 1864). The previous chapter's last shot has `out: "flash"`.
Card titles (long Cyrillic → `size={92}` or smaller, check the LAST frame): «СТО МИЛЛИОНОВ ЭТО СКОЛЬКО» and «ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ» need
`size={84}` or two lines.

## 0. The film in one paragraph
A film about **an allowance that can't be spent on anything but thinking**. Four worlds: **CAMPUS** (real students, campuses without
crests/logos, libraries, desks — backs, hands, far shots; cool modern daylight; grade `campus`), **SCREEN** (the signature 2D world:
deep graphite-teal `ScreenBg` with a faint grid; the TOKEN METER, our own chat window, bars; grade `screen`), **NIGHT** (desk lamps,
keyboards, empty seats, midnight — the weekly burn; grade `night`), **CITY** (Shanghai and other Chinese cities at dusk; grade `city`)
plus PAPER for price tags / citation cards (grade `paper`). Colours ARE the argument: TOKEN teal `AS.token` · RUBLE gold `AS.rub` ·
BURN ember `AS.burn` (tokens expiring at midnight; ash grey after) · GOOD green `AS.good` (learned) · BAD crimson `AS.bad` (worse on
the test). Lime `C.lime` = numbers only. Recurring devices: (1) **THE METER** (SP1) — fills on Monday 08:00 (c0), measured in books /
people / coursework (c2), priced (c3), burns at midnight with ≈ 2,5 % used (c4), the film's last image (c7: Monday again, refill →
burn); (2) **OUR CHAT** (SP2) — neutral window titled «нейросеть», token-hex avatar, token cost chip under each answer (c2 coursework,
c4 helpers, c5 «gives the answer» vs «hints», c6 tutor steps); (3) **RUBLE TAGS + BALANCE** (SP3) — c0 «> 100 000 ₽», c3 price ladder
and stipend, c7 the final choice on the balance; (4) **THE TEST BARS** (SP6) — c0 «почти × 1,5 → хуже» → c5 full +48 % → −17 %,
+127 % → 0.

## 1. Rules for every builder (owner's defect list, designed out from the start)
- **3D: none.** No ThreeCanvas. 2.5D = `Depth25` (real photo layers, ≤ 6 s per shot). Not `lib/DepthPhoto` (renders black here).
- **Subject on frame 0** of every shot: no empty/dark openings, no fades from black. Check stills at frame 0 of every shot.
- **No split-flap / random glyphs.** Numbers roll via `Counter`/`rollInt`/`ClockPlate`/`TokenMeter` (continuous real values) or appear whole.
- **No real brands, logos, product or model names on screen**: no chat-bot UIs (ours only: `ChatWindow` «нейросеть»), no company logos,
  no university crests, no laptop logos (reframe, or `lib/bt/BrandBlur`), no app/OS notification UIs (ours: `Notice`), no journal
  mastheads (`CitationCard` only), no Chinese signage that names a company in close-up. Narration never names a company or model: on
  screen likewise («дешёвая китайская модель», «американский флагман», «большая китайская интернет-компания», «оператор связи»).
- **Faces**: real people from behind, far, hands, or anonymous crowds; a visible face only in passing and NEVER captioned or treated
  as a character. No AI images or AI clips (fetch.py refuses AI-tagged clips; never use Pixabay items tagged «ai generated»).
- **Real places ≠ named universities.** Generic campus footage is never captioned as SUFE / Tsinghua / USTC / Harvard / MIT etc. The
  institution goes on a `Tag` / `CitationCard` (or the city name: «ШАНХАЙ», «ХЭФЭЙ»), not as a label on a random building.
- **Stock max 2 uses in the film, different trims** (a blurred card bg counts). c0 uses (×1 each): Coverr Rpv1QpABdN (wake), Pixabay
  10822 (keyboard), Pixabay 212404 (Shanghai skyline day→night, trim 1.0–7.8 s), Coverr wd2inZ4eee (campus back, 0.2–3.8 s), Coverr
  xiUbcsdoCt (empty seats), Coverr 6nBYhsmLOz (hands writing 0–3.6 s; after 3.8 s a face — don't use), Pixabay 131990 (test writing),
  Pixabay 90933 (campus park aerial), Pixabay image 869061 (library, 2.5D). Check `studio/footage.json` (`as/` records) before fetching.
- **Text**: ≥ 80 px from every edge (rotated price tags too!), never overlapping other text; main words/numbers ≥ 65 px (`Caption`
  default 72), captions ≥ 38 px. Check the LAST frame of each shot (long Cyrillic lines!). `PriceTag` grows with its text (no clipping).
- **Number-heavy stretches** (c2 600/27/16 000/3 %/84 %, c3 2 160/131 600/×60/300/2 296/2 %, c4 12 000/30 млрд/2,5 %/340 млрд,
  c5 89 %/+48 %/−17 %/+127 %/54, c6 × 2,3/6 недель/1,5–2 года): ≤ 12 s on one graphic, ≤ 2 numbers on screen at once, every number is
  an EVENT (meter moves, tag swings, bar grows/sinks, chip lands), back to footage within ≤ 8 s.
- Real plans 1–3 s; graphic scenes 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row without a real shot
  between (one continuous scene is fine). Camera always drifts (`Footage` scale/pan, slow push on graphics, `Depth25` parallax).
- **SFX** soft: `tools/as/mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice (do not bypass). Episode sounds (see
  `tools/as/sfx_as_c0.py`): `chime` (our notification), `fill` (meter fills), `crackle` (burn), `coin` (token/coin lands), ticks for counters.
- Grades: wrap each shot in `<AsGrade look="campus|night|screen|city|paper">`; type and plates in `top`.
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `AsChapterCard` 1.0 s (number + title over the chapter's own
  world, blurred) → straight into the chapter's strongest shot.
- Finale: last image ≤ 1 s after «…деньги или токены.» (word ends ≈ 591.1 s); the film ends at 591.70.

## 2. Set pieces (12; ALL 2D / 2.5D / footage — no 3D)
| # | Set piece | Where | Means |
|---|---|---|---|
| SP1 | **ТОКЕН-МЕТР** — weekly allowance bar: fills Monday 08:00, lime counter, ПН…ВС strip, burns at midnight (ember edge, sparks, ash) | c0 (built: fill + burn), c2 (meter → books/people), c4 (≈ 2,5 % used, rest burns «в полночь»), c7 finale (Monday refill → burn) | `TokenMeter` (`lib/as/Meter.tsx`) |
| SP2 | **НАШ ЧАТ** — neutral chat window «нейросеть», messages type in, token-cost chip under each answer | c0 (built: «реши задачу 5 → Ответ»), c2 coursework ×100 (new chat vs one chat), c4 helpers (законы / справочник), c5 two bots side by side, c6 tutor steps | `ChatWindow`, `Notice` (`lib/as/Chat.tsx`) |
| SP3 | **ЦЕННИКИ И ВЕСЫ** — paper/gold ruble tags swing in, coral strike; balance coins vs tokens | c0 (built), c3 (price ladder + stipend), c7 (the choice) | `PriceTag`, `Stamp`, `Balance` (`lib/as/Money.tsx`) |
| SP4 | **ШАНХАЙ / ХЭФЭЙ** — real city timelapse + date tags; ≥ 8 universities light up as 8 token hexes on a simple 2D map of eastern China (our own outline, no satellite brand) | c1 | footage + 2D map (copy idea, `lib/as/a/`) |
| SP5 | **ТОКЕН ЭТО КУСОЧЕК** — a Russian word splits into ≈ 1,9 hex tokens (our measurement) | c1 83.4–93.8 | 2D type split (`lib/as/a/TokenSplit.tsx`) |
| SP6 | **КНИГИ И ЛЮДИ** — 100 млн → ≈ 600 books stack (Depth25 library + 2D book spines counting), 27 people reading round the clock (27 desk lamps light up in a grid) | c2 135–153 | `Depth25` + 2D grid |
| SP7 | **КУРСОВАЯ ×100** — new chat each time: meter loses ≈ 3 %; one chat: the transcript grows and the meter drains to ≈ 84 % | c2 153–188 | `ChatWindow` + `TokenMeter` |
| SP8 | **ЛЕСТНИЦА ЦЕН** — one week priced: cheap (night) ≈ 2 160 ₽ / day ×2 / flagship ≈ 131 600 ₽, «× 60»; bus vs helicopter (real footage) | c3 192–226 | `PriceTag` ×2 + footage |
| SP9 | **СТИПЕНДИЯ НА ВЕСАХ** — 2 296 ₽ gold tag → buys ≈ 1 week (night) / ½ week (day) / < 2 % (flagship) of the meter | c3 249–279 | `PriceTag gold` + `TokenMeter` (3 short fills) |
| SP10 | **40 ОБЕДОВ** — 40 plates, one eaten; ≈ 2,5 % of the meter used, the rest burns at 00:00 | c4 296–321 | 2D grid + `TokenMeter burn` |
| SP11 | **КОСТЫЛЬ** — test bars: +48 % → −17 % (crimson sink); tutor: +127 % → 0 (flat); plus «пустое обучение» loop (two chat windows talking to each other, nobody learns) | c5 | `Bars` + `ChatWindow` ×2 |
| SP12 | **ДЕНЬГИ ИЛИ ТОКЕНЫ** — balance 2 296 ₽ vs 100 млн; tag «от ≈ 300 ₽ до 100 000+ ₽»; next Monday 08:00 the meter refills and burns; comment question with the two words | c7 | `Balance`, `PriceTag`, `TokenMeter`, `Notice` |

## 3. Cold open as built (0–53.36, 12 shots, cuts on pauses / before words) — `src/chapters/as_c0/timeline.ts`
person in bed reaches for the phone, outline «ПН · 08:00», our notification card «НАЧИСЛЕНИЕ · студенческий аккаунт» (real) → ₽ tag
«РУБЛИ» struck, **SP1** meter fills to «до 100 000 000 токенов нейросети», «В НЕДЕЛЮ КАЖДОМУ» (2D) → hands on a keyboard, «НА ДОРОГОЙ
МОДЕЛИ», tag «> 100 000 ₽ если платить самому», stamp «В НЕДЕЛЮ» (real) → library aisle in 2.5D (`Depth25`), «СТОЛЬКО ТЕКСТА»,
«≈ 186 суток чтения без сна (наш расчёт)» → Shanghai skyline day→night, «21 НОЯБРЯ 2026», «НОРМА: ДО 100 МЛН ТОКЕНОВ В НЕДЕЛЮ», «ОДИН
УНИВЕРСИТЕТ В ШАНХАЕ» (real) → **SP3** balance: coins, tokens drop on top «ТОКЕНЫ СВЕРХУ», «А ЕСЛИ ВЫБИРАЕТЕ ВЫ?», ДЕНЬГИ / НЕЙРОСЕТЬ
(2D) → student crossing a campus plaza, gold tag «СТИПЕНДИЯ», «ХВАТИТ НА НЕДЕЛЮ?» (real) → empty seats + the meter burns down to ash
(ПН…ВС), «НЕ МОГУТ ПОТРАТИТЬ» (real + 2D) → hands writing + our chat «реши задачу 5 → Ответ: x = 12», «ШКОЛЬНИКИ С НЕЙРОСЕТЬЮ» (real
+ 2D) → bars «почти × 1,5» (2D) → test writing, the bar sinks crimson «НА КОНТРОЛЬНОЙ ХУЖЕ» (real + 2D) → title in three outline lines
over a campus park from above → flash. Shares: real 8 of 12 shots (5 with graphics inside), 2.5D 1, 2D-only 3, 3D 0.

## 4. Chapter plans (film s; sentence starts ± 0.3 s — refine on words.json/pauses.txt; builders improve, never weaken)

### 1 ЗАРПЛАТА В ТОКЕНАХ 53.36–134.39 (81.0 s) — Builder A
- 53.36–54.36 card «1 ЗАРПЛАТА В ТОКЕНАХ» (bg: blurred Shanghai city / campus).
- 54.36 «Это Шанхайский университет финансов и экономики.» → real: a generic modern campus / Shanghai street at dusk (NOT captioned as
  SUFE's building); `Tag` «ШАНХАЙСКИЙ УНИВЕРСИТЕТ ФИНАНСОВ И ЭКОНОМИКИ» (two lines, 42 px). 57.96 «Токены получают все … вход по
  студенческому.» → our `Notice`/login card «ВХОД ПО СТУДЕНЧЕСКОМУ» over hands with a phone/laptop (screen not readable).
- 62.88 «Для вуза они теперь как книги в библиотеке: положены каждому.» → real library shelves (new clip, NOT the c0 photo) → token hexes
  sit on the shelves like books (2D over footage), «ПОЛОЖЕНЫ КАЖДОМУ».
- 67.68 «Кто платит?» → `Kicker` big. 68.92 «Часть токенов … подарила большая китайская интернет-компания, а вычислительный кластер вуз
  строил вместе с оператором связи.» → real server-room / cable racks footage (no brand plates) + two plain 2D icons «КОМПАНИЯ» (gift box)
  and «ОПЕРАТОР СВЯЗИ» (antenna) — no names; big «подарок / часть токенов от компании» (SCRIPT big). 77.20 «Подарок понятный: кто
  привык … может остаться с ней и потом.» → real: student walks off campus → graduation-cap → office desk (backs): a thin teal thread
  of tokens follows them.
- 83.42 «Токеном называют кусочек текста …» → **SP5**: the word «стипендия» splits into hex tokens; 87.86 «На одно русское слово …
  почти два токена, у разных моделей по-разному.» → «≈ 1,9 токена на русское слово (наш замер)».
- 93.78 «Шанхай не первый.» → **SP4** 2D map of eastern China (our own simple outline) with 8 hex pins lighting; 95.60 «Цинхуа … ваучеры
  на тысячу юаней, это около двенадцати тысяч рублей.» → a voucher card (our design) «1 000 ¥ ≈ 12 000 ₽» (one number pair);
  103.94 «Тунцзи … до ста миллионов токенов в неделю.» → pin + small meter «до 100 млн / неделя»; 107.48 «… в городе Хэфэй … сто
  миллионов в день.» → pin Хэфэй, the meter fills 7× faster («100 млн / день»); 115.54 «… как минимум восемь китайских вузов.» →
  «≥ 8 вузов Китая в 2026 году» (all 8 pins lit). Keep it ≤ 12 s per graphic: cut to real Chinese campus/city footage between.
- 120.02 «Калифорния и Эстония тоже открыли … чат-ботов.» → two fast real plans (California palm campus far shot; Tallinn old town roofs),
  1.5 s each, Tag «КАЛИФОРНИЯ», «ЭСТОНИЯ». 124.58 «Но здесь нейросеть выдают почти как стипендию: каждому, по норме.» → our `Notice`
  cards drop for many students (grid of 12 small notices) «КАЖДОМУ · ПО НОРМЕ». 129.60 «Только сколько это, сто миллионов?» → **SP1**
  meter full, the counter «100 000 000» with a «?» → flash.

### 2 СТО МИЛЛИОНОВ ЭТО СКОЛЬКО 134.39–191.69 (57.3 s) — Builder A
- card; 135.39 «На русском это около шестисот толстых книг. Каждую неделю.» → **SP6** Depth25 of a NEW library/bookshop photo (not c0's
  869061): book spines count up «≈ 600 книг», sub «≈ 54 млн слов в неделю»; 138.70 «Каждую неделю.» → ПН…ВС strip ticks.
- 140.72 «… двадцать семь человек должны читать круглые сутки.» → a 9×3 grid of desk lamps lights one by one (2D) over a dark reading
  room (real, night) «27 человек / читают круглые сутки 7 дней». 147.16 «Самый честный отзыв дал студент из Тунцзи: недельной нормы,
  говорит, вполне хватает.» → our quote card (paper) «Недельной нормы вполне хватает» — студент Тунцзи (no photo, no name).
- 153.84 «Примерьте на себя.» → real: printed coursework pages on a desk (hands). 155.22 «Курсовая на тридцать страниц … шестнадцати
  тысяч токенов.» → stack of 30 pages → «≈ 16 000 токенов». 159.62 «… сто раз … каждый раз в новом чате, уйдёт около трёх процентов
  недельной нормы.» → **SP7**: our `ChatWindow`, «перепиши курсовую» ×100 (counter 1→100 in the corner), each NEW chat; the meter drops
  only «≈ 3 %».
- 169.12 «Кстати, подписка на этот канал стоит ноль токенов. Даже на самой дорогой модели.» → our own minimal 2D «ПОДПИСАТЬСЯ» button
  (not YouTube's UI/logo) with a chip «0 токенов»; on «на самой дорогой» a gold price tag «0 ₽» swings. Light gag, 5 s.
- 175.02 «А вот в одном чате те же сто раз съели бы почти всю неделю: машина каждый раз заново перечитывает всю переписку.» → **SP7b**:
  ONE chat window whose transcript grows (the scroll bar shrinks, the cost chip under each answer grows), the meter drains to «≈ 84 %»
  used. 182.74 «Поэтому токены тают быстрее, чем кажется.» → real: hourglass / ice melting macro (no logo) with a teal tint. 185.60
  «Остаётся главный вопрос: сколько такая неделя стоит в рублях?» → the meter turns into a gold price tag with «? ₽» → flash.

### 3 СКОЛЬКО ЭТО В РУБЛЯХ 191.69–279.41 (87.7 s) — Builder A
- card; 192.69 «Цены на токены открыты, мы всё посчитали по прайсам на тридцатое ноября этого года.» → real calculator / hands with a
  pen + Tag «ПРАЙСЫ НА 30.11.2026 · КУРС ЦБ». 198.68 «Скидки за повторно прочитанный текст не считаем …» → `Tag` «БЕЗ СКИДКИ ЗА ПОВТОР»;
  SCRIPT big «¾ читает, ¼ пишет» as a split meter (¾ teal / ¼ white).
- 204.84 «На одной из самых дешёвых китайских моделей … примерно в две тысячи рублей, если работать ночью по льготному тарифу.» →
  **SP8** night city (real, new clip) + tag «≈ 2 160 ₽ / неделя · ночью»; 212.88 «Днём вдвое дороже.» → the same tag flips to day
  footage «× 2». 214.36 «А на флагманской модели одной американской компании больше ста тридцати тысяч рублей в неделю.» → a heavy
  gold tag «≈ 131 600 ₽» drops and outweighs (balance or tag size). 220.70 «Разница в шестьдесят раз.» → «× 60». 222.78 «Как одна и
  та же дорога на автобусе или на вертолёте.» → two fast real plans: a city bus (no operator logo readable) / a helicopter far in
  the sky, 1.5 s each.
- 226.88 «Студентам в Хэфэе, например, дают китайские модели.» → real Chinese campus/city (Hefei-like, generic) + Tag «ХЭФЭЙ».
  230.54 «А разработчик из Чунцина по фамилии Се показал журналистам свой счёт.» → Chongqing night city (real) → our receipt card
  (paper, no app UI) «14 млн токенов · < 50 ₽»; 243.84 «Недельная норма стоила бы около трёхсот.» → «≈ 300 ₽ / 100 млн по счёту
  разработчика»; 246.76 «Но это счёт одного человека.» → Tag «ОДИН СЧЁТ».
- 249.48 «А теперь ваша стипендия.» → real: Russian-looking university building far (no signage readable) / student counting coins
  (hands). 251.58 «Минимальная академическая с первого сентября … две тысячи двести девяносто шесть рублей в месяц.» → **SP9** gold tag
  «2 296 ₽ / месяц · с 01.09.2026». 258.40 «… по ночному тарифу это примерно одна шанхайская неделя.» → the tag pours into the meter:
  fills to ≈ 1 week («ваш месяц = их неделя»); 265.88 «Днём хватит на полнедели.» → fills to ≈ ½; 267.82 «… на американском флагмане
  меньше чем на два процента.» → a sliver «< 2 %». 271.60 «Выходит, студенты в Шанхае богачи.» → real Shanghai (other trim than c0) +
  coins/hexes rain lightly; 274.50 «Вопрос, что они делают с этим богатством.» → «?» → flash.

### 4 НА ЧТО ИХ ТРАТЯТ 279.41–359.91 (80.5 s) — Builder A
- card; 280.20 «Вузы перечисляют одно и то же: ищут источники, чинят код, разбирают таблицы для курсовых и собирают маленьких
  помощников.» → FOUR fast beats (1 s each), each a real plan + an icon chip: library search (hands, books) · code on a screen (no IDE
  brand, blurred) · spreadsheet-like grid (our 2D) · our chat window building a «помощник» card. 288.87 «Не программистам советуют
  попробовать: юристу сделать поисковик по законам, медику справочник.» → law books (real) / anatomy-like reference (real book, no
  gore) + our chat answers «поиск по законам», «справочник».
- 295.93 «И вот что странно.» → beat. 297.20 «В Хэфэе … больше двенадцати тысяч человек … около тридцати миллиардов токенов в день.» →
  12 000 tiny dots (2D) → a meter. 306.66 «При норме сто миллионов на каждого это в среднем около двух с половиной процентов.» → **SP1**:
  each person's meter shows «≈ 2,5 %» used. 311.42 «Как будто вам дают сорок обедов, а вы съедаете один.» → **SP10** 40 plates (2D,
  top view) on a cafeteria tray (real cafeteria footage behind), one empties. 315.96 «Правда, считали всех, кто хоть раз заходил.» →
  Tag «СЧИТАЛИ ВСЕХ, КТО ЗАХОДИЛ». 319.30 «Остальное сгорает в полночь.» → `ClockPlate` 23:59 → 00:00 + meter burns (c0 look).
- 321.80 «В Пекинском университете раздают бесплатного помощника для программирования, но мест мало.» → Beijing campus far shot / seats
  (real) + Tag «ПЕКИНСКИЙ УНИВЕРСИТЕТ · МЕСТ МАЛО»; 327.38 «Кто за месяц тратит меньше трети лимита, у того аккаунт могут забрать …»
  → a meter at < ⅓ with a lock icon, account card slides to another student (2D). 333.66 «Обычно студентов ругают за нейросеть. А тут
  её могут отобрать за то, что пользуешься мало.» → light gag: red «НЕЛЬЗЯ» stamp flips to «МАЛО!». 340.04 «Похоже, большинству пока не
  на что тратить токены.» → real empty study room.
- 343.66 «Хотя на конкурсе нейросетевых агентов … больше шестисот студентов сожгли больше трёхсот сорока миллиардов токенов.» → real
  hackathon-like footage (teams at laptops from behind) + a meter burning fast «340 млрд / за один конкурс». 351.28 «Когда есть задача,
  токены кончаются быстро.» → «ЗАДАЧА → ТОКЕНЫ КОНЧАЮТСЯ». 353.96 «Но есть вопрос пострашнее: а чему всё это учит?» → slow push on a
  dark screen glow (hands still) → flash.

### 5 КОСТЫЛЬ 359.91–465.55 (105.6 s) — Builder B (the longest: keep it moving)
- card; 360.66 «В России нейросети в учёбе уже обычное дело.» → real Russian-looking lecture hall / students with laptops (backs).
  364.54 «Экономисты петербургской Высшей школы экономики опросили больше пятисот студентов …: почти девять из десяти …» → `CitationCard`
  (НИУ ВШЭ, Санкт-Петербург · опрос 500+ студентов · 2026) + 10 student icons, 9 light teal «≈ 89 %». 375.90 «Опрос не по всей стране,
  но картина ясная.» → Tag «НЕ ВСЯ СТРАНА».
- 379.50 «Учит ли это чему-нибудь? Вот обещанный эксперимент.» → beat on a real math class (backs). 382.90 «В Турции почти тысяче
  старшеклассников на уроках математики дали чат-бота.» → Tag «ТУРЦИЯ · ≈ 1 000 СТАРШЕКЛАССНИКОВ». 388.70 «Одним обычного, который
  сразу выдаёт ответ. Другим настроенного как репетитор …» → **SP11** two of OUR chat windows side by side: left «Ответ: 12», right
  «Подсказка: что будет, если…» (no answer).
- 397.34 «На тренировках с обычным ботом … на сорок восемь процентов лучше …» → bars «+48 %». 403.40 «Потом бота забрали и дали
  контрольную.» → the chat window slides away (real: test papers handed out, hands). 406.18 «Эта группа написала на семнадцать
  процентов хуже …» → the bar sinks crimson «−17 %» (SCRIPT big «+48 % → −17 %»). 411.24 «Учёные назвали это костылём: пока он есть,
  вы идёте быстро.» → real: crutches leaning on a wall / someone walking with crutches far (no face). 416.30 «Убрали, и оказалось, что
  ходить вы не научились.» → the crutch falls (real or 2D cut-out), bar stays crimson.
- 420.36 «А группа с ботом-репетитором … больше чем вдвое лучше, но на контрольной … так же, как без бота.» → bars «+127 % → 0»
  (flat line at baseline). 428.04 «Не навредил, но и чуда не случилось.» → Tag «НИ ВРЕДА, НИ ЧУДА».
- 430.84 «Ещё один опыт, в Массачусетском технологическом институте. Люди писали эссе …, а им записывали работу мозга.» → real EEG-cap
  footage if clean (no lab logos) or 2D brain-wave lines over hands typing; `CitationCard` «MIT · 54 участника · без рецензии».
  440.14 «… связи в мозге были слабее всех, многие не могли процитировать собственный текст.» → 2D network of brain links thins out (our
  simple 2D, NOT anatomical 3D); a quote bubble with «…» empty. 447.48 «Правда, участников всего пятьдесят четыре, и рецензию статья не
  прошла.» → «54 / без рецензии» (SCRIPT big).
- 452.46 «Похожего опасаются и исследователи в Китае. Они называют это пустым обучением.» → Tag «ПУСТОЕ ОБУЧЕНИЕ». 458.56 «Задание пишет
  нейросеть, ответ пишет нейросеть, а не учится никто.» → **SP11b** two chat windows talk to each other in a loop (left «задание», right
  «ответ»), the empty desk between them (real) → flash.

### 6 РЕПЕТИТОР 465.55–529.56 (64.0 s) — Builder B
- card; 466.55 «Но бывает и по-другому.» → warm real: library/study at daylight. 467.88 «В Гарварде первокурсникам на физике дали
  репетитора-нейросеть, которого настроили сами преподаватели.» → physics board / equations (real, no crest) + `CitationCard` (Kestin
  и др., Scientific Reports, 2025). 474.58 «Он вёл по шагам и не выдавал ответ.» → our chat: step 1 → step 2 → step 3 chips, no answer.
- 477.22 «С ним студенты усвоили больше чем вдвое против живого занятия, причём хорошего …» → bars «× 2,3» (with tutor vs active class;
  never «vs lecture»). 485.18 «И быстрее.» → a small clock chip. 486.74 «Правда, это гарвардские студенты, и проверяли всего два
  занятия.» → Tag «2 ЗАНЯТИЯ».
- 491.52 «В Нигерии школьникам дали нейросеть на шесть недель … вместе с учителем.» → real: African students in a computer lab (backs,
  hands, far — no faces as characters) + Tag «НИГЕРИЯ · 6 НЕДЕЛЬ». 498.26 «По оценке самого Всемирного банка … примерно как за
  полтора-два года …» → calendar: 6 weeks ≈ 1,5–2 years strip (SCRIPT big «6 недель ≈ 1,5–2 года / общий прирост, Нигерия, 2024»).
  510.22 «Но это пока рабочий доклад, без рецензии.» → Tag «РАБОЧИЙ ДОКЛАД».
- 513.24 «Разница в одном. Там, где нейросеть помогла, её заранее настроили учителя и задали правила.» → our chat window with a «правила»
  card pinned above it (teacher's checklist). 519.86 «Нейросеть похожа на калькулятор: если вы знаете математику, она вас ускоряет.»
  → real calculator + hands solving on paper (fast). 525.10 «Если нет, она решает за вас.» → the paper stays blank, the calculator shows
  the answer → flash.

### 7 ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ 529.56–591.70 (62.1 s) — Builder B
- card; 530.34 «У такой стипендии свои правила.» → `CitationCard`-like rules card (paper). 533.14 «В Цинхуа ваучеры запрещено продавать и
  передавать.» → the voucher card (c1 design) with a crossed «ПРОДАТЬ / ПЕРЕДАТЬ». 536.52 «В Шанхае обещают следить за академической
  честностью.» → Tag «АКАДЕМИЧЕСКАЯ ЧЕСТНОСТЬ». 540.42 «Токены нельзя отложить, нельзя потратить на еду и нельзя перевести маме.» →
  three FAST real plans 1 s each (piggy bank / jar; grocery checkout hands; phone transfer hands — screen unreadable) each with a coral ✕.
- 545.06 «Зато они дают то, чего не купишь на стипендию: право ошибаться бесплатно.» → real: crumpled drafts, someone redrawing (hands).
  550.04 «Сто раз переделать проект, не думая о счёте.» → our chat: «ещё раз» ×100 counter, the meter barely moves.
- 553.96 «Так что же выбрать?» → **SP12** the c0 balance returns. 555.31 «Две тысячи триста рублей, которые можно потратить на что
  угодно.» → left pan: gold tag «2 296 ₽» (SCRIPT big «2 296 ₽ или 100 млн»); 559.76 «Или сто миллионов токенов, которые стоят от
  трёхсот рублей до ста с лишним тысяч …» → right pan tokens + tag «≈ 300 ₽ … 100 000+ ₽» (the tag stretches). 568.06 «Они сгорают
  каждую неделю и … помогают учиться только тому, кто думает сам.» → the right pan's tokens glow ember, the beam wavers.
- 575.04 «В следующий понедельник у студентов в Шанхае снова будет до ста миллионов токенов на неделю.» → real Shanghai sunrise (new clip)
  + `Notice` «ПН · 08:00 · НАЧИСЛЕНИЕ» drops again; 581.04 «И если там всё как в Хэфэе, почти все они снова сгорят.» → **SP1** the meter
  fills … and burns down to ash (c0 look, slower).
- 585.20 «А вы бы что взяли? Напишите в комментариях одно слово: деньги или токены.» → two big outline words «ДЕНЬГИ» / «ТОКЕНЫ» over a
  dusk campus (backs) — each lights on its word; end ≤ 1 s after the last word (591.70).

## 5. Kit (`studio/src/lib/as/`, director's; extend with OPTIONAL props only, or copy into `lib/as/a/` (A) / `lib/as/b/` (B))
- `theme.ts` — `AS` palette (token teal, ruble gold, burn ember, ash, good, bad, ui), `TYPE` minima, `clamp`, `lerp`, `rng(seed)`,
  `kf(f, [[frame, v], …], easing?)` keyframe helper.
- `Grade.tsx` — `AsGrade look="campus|night|screen|city|paper"` (+ `top` for type); `ScreenBg` (graphite-teal + faint grid).
- `Type.tsx` — read-only re-exports from `lib/fb/Type` + `lib/fb/Cards`: `Kicker`, `Strike`, `Caption` (accent = token teal),
  `Counter`, `BigNumber`, `ClockPlate`, `Tag`, `Leader`, `rollInt`, `thin`, `CitationCard`, `Plate`, `AsChapterCard` (= `FbChapterCard`, `size` prop).
- `Meter.tsx` — **SP1** `TokenMeter` (`keys` = [frame, level 0..1], `max`, `burn` (ember edge + sparks + ash), `count`, `prefix`, `label`,
  `days` ПН…ВС, `dayHi`); `TokenHex` (the token glyph: hexagon + dot — use it everywhere a token appears).
- `Chat.tsx` — **SP2** `ChatWindow` (title «нейросеть», `msgs` [{who: "me"|"bot", text, at, tok?, type?}], `tokens` chip); `Notice`
  (our notification card). NO real UI, brand or model name.
- `Money.tsx` — **SP3** `PriceTag` (paper or `gold`, swings in, `strikeAt`, grows with text), `Stamp`, `Balance` (coins vs tokens,
  `tilt` keys in degrees, `tokensAt` drop, `labelAt`), `Bars` (grow/sink; value text lime).
- `Depth25.tsx` — 2.5D parallax from layers `<name>_L0.jpg`, `_L1.png`, `_L2.png` (`push`, `slide`, `lift`, `darken`, overlay children).
- Shared read-only: `lib/Footage` (`Footage`), `lib/OutlineText`, `lib/Edit` (`ChapterEdit`, `Shot`), `lib/Transitions`, `lib/bt/BrandBlur`.

## 6. Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it; scripts send a User-Agent), Coverr (proxy-injected key), Wikimedia Commons only PD/CC
with credit. Workflow: contact sheet (`tools/as/pxsheet.py <dir> <tag> "q" …`, `tools/as/cvsheet.py`) → `fetch.py … <ss> 0` (raw only)
→ 8-frame strip with ffmpeg to pick the trim → `fetch.py <px|cv> <id> <name> <ss> <dur> [speed] as_cN` → `rm raw/as/<that file>`
(literal path). Every clip goes into `studio/footage.json` via fetch.py (append-only). Names `cN_<what>`. 2.5D: Pixabay image API (same
key; skip «ai generated» tags) → `ffmpeg … scale/crop 1920x1080` → `python3 -I tools/depth.py image <in.jpg> <depth.png>` →
`python3 -I tools/as/layers.py <in.jpg> <depth.png> public/img/as/<name> 0.45,0.72` → `<Depth25 name="img/as/<name>" />`; add an
`as/img/<name>` record (page, author, license) to footage.json by hand (re-read, append, tmp, json-load, replace).
Good queries (tested): «student desk laptop», «students campus», «library», «shanghai skyline», «shanghai night», «keyboard typing»,
«writing notes», «conference seats», «math homework», «university campus aerial»; Coverr returns many unrelated hits — check sheets.
Not found on Pixabay: a clean empty lecture hall (Coverr «conference seats» xiUbcsdoCt used in c0), Russian rubles (use our 2D tags).

## 7. Audio
Voice untouched. ONE continuous music bed `ai_stipend/music_full.wav` (592.7 s, gitignored; built by `tools/as/music_bed.py` from Mixkit
Stock Music Free License tracks in `ai_stipend/music_src/`, all instrumental): 609 «Moon Walk» (Eugenio Mininni, Electronica) film
0–191.7 → 556 «Xceed Thru Johann» (Eugenio Mininni, Electronica) 186.7–359.9 → 554 «Sonnor» (Eugenio Mininni, Underscore; calmer for
КОСТЫЛЬ/РЕПЕТИТОР) 354.9–529.6 → 568 «Focus on Yourself» (Eugenio Mininni, Electronica) 524.6–end (its natural ending closes the film).
Crossfades (5 s) sit under the cards at 191.69, 359.91, 529.56. `tools/as/mix_audio.py` ducks the bed under the voice, keeps the SFX bus
≥ 18 dB under the voice, low-passes it, −14 LUFS per chapter window. SFX per chapter: `tools/as/sfx_as_cN.py` (copy `sfx_as_c0.py`).

## 8. Render
`BUNDLE=$(pwd)/out/.bundle_as_a CONC=2 setsid nohup nice -n 10 tools/as/render_as.sh as_cN > out/as_cN.log 2>&1 &` (ONE worker per builder;
chunks resumable; bundle `node tools/as/bundle_as_lowdisk.mjs out/.bundle_as_a` — hard-links public/, ~no disk; output
`out/episodes/ai_stipend/as_cN.mp4`; chunks + silent mp4 + bundle deleted at the end, `KEEP_BUNDLE=1` keeps the bundle). Look-dev:
`SERVE_URL=$(pwd)/out/.bundle_as_a node tools/stills.mjs <dir> AS1-ChapterName:0,45,90 AS1-03-shotName:0`. 2D/footage frames render in
≈ 0.5–1.5 s each (no WebGL); the CPU is shared with the friend_breakup builders.
