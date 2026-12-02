# SCENE PLAN: «Мир без наличных. Вы в минусе?» (director pass, 02.12.2026)

Builders' working document. Binding: **owner's decision 30.11** (`ru_geo/HANDOFF_MYSL.md`): **NO 3D in this film** (no ThreeCanvas, no
`lib/bt/Earth`, no `lib/DepthPhoto` — it renders BLACK headless). Means: real footage, **2.5D via `lib/cl/Depth25`** (photo →
`tools/depth.py image` → `tools/cl/layers.py` → CSS layers, ≤ 6 s), fast 2D, and the episode's signature devices:
**THE RUNNING «ЧЕК»** (`ChequeHud`: one receipt HUD in the top-right corner for the whole film, slips «+ …» / «− …» print out on events,
data in `lib/cl/cheque.ts`), **OUR TERMINAL** (`ClTerminal`: «К оплате 4 870 ₽» → card tap → «Связь с банком…» → «НЕТ СВЯЗИ»; the SAME
terminal opens and closes the film), **OUR CASH** (`Banknote`/`NoteFan`/`Coin`/`Envelope`: generic drawn notes, no real designs),
**OUR CARD** (`BankCard`, no network marks), **OUR ATM** (`Atm`), **OUR RECEIPT** (`Receipt`, prints line by line), **OUR CALCULATOR**
(`Calculator`: «?????» in the cold open → «17 000» in c5) and line **ICONS** (`IconChip` red ✕ `gone` / green ✓ `ok`).
**No character, no figurine**: the viewer is «вы»; the three «представьте» scenes (c4 the 75-year-old, c4 the child, c6 the vendor) are
hands, backs and silhouettes only. Tone: calm, honest, a little playful (subscribe gag «подпишитесь, пока свет есть», «как огнетушитель»),
never alarmist — the film ends on «в обычный день скорее нет, в день сбоя — да».
**No AI images/clips, no news clips, no politicians (no central-bank heads), no legible brands/logos/Latin, no real bank or payment-app UI,
no card-network marks, no real banknote close-ups (generic drawn notes or soft-focus/far real cash only), no identifiable faces in close-up,
Russian text only on screen.** Bar = the built cold open `ru_geo/studio/out/episodes/cashless/cl_c0_nomusic.mp4` (source
`studio/src/chapters/cl_c0/`). Visual rules otherwise as `ru_geo/docs/VISUAL_STANDARD.md` (type, pacing, П2 flash).

Times are FILM seconds (= `vo_clone/vo.mp3`, **621.05 s**, 30 fps → film ends at frame **18631**). Cut on real pauses:
`cashless/pauses.txt` (silencedetect −38 dB / 0.18 s) and word starts `cashless/words.json` ([start, end, word], faster-whisper small,
±0.1 s; numbers come out as digits). **`cashless/phrases.txt` = every paragraph split at its real pauses with the start time of each phrase
— cut on these.** Known harmless ASR slips: «у касс» → «указ», «в опросе» → «в вопросе», «безналом» → «дизналам», «рупий» → «рублей»
(small model; medium hears «рупий» — `vo_clone/check_medium.txt`), «пин-код» → «пинкот», «на кассах» → «наказах», the first word of a
paragraph is sometimes dropped («Такой», «Ваш», «Теперь»). `film.json` captions are estimates, never cut on them. `env.json` = voice loudness per frame.
Narration never changes. On-screen numbers = narrated numbers with the same hedges («около», «почти», «≈», «примерно», «до») and
«наш расчёт» / «оценка» / «верхняя оценка» where SCRIPT says so; SCRIPT cue lines `>> {"big":…}` = the EXACT on-screen number + label
(write Latin source names in Russian: «Norges Bank» → «Банк Норвегии», «Riksbank» → «Центробанк Швеции», «QJE» → «научный журнал», «RBI»
→ «Резервный банк Индии», «NOK» → «крон», «ОНРНПС» may stay as «ЦБ РФ»). Facts: `RESEARCH.md`, maths `calc/`, critics + fact-check `review/`.

Voice: fish.audio clone of the channel voice (`voices_free/make_clone_vo.py`), 42 paragraphs, 10.35 min. Read-forms in
`cashless/vo_subs.json` (кро́н, ру́пий, блэка́ут, инкасса́ция, Росста́т, пи́н-ко́д, Скандина́вия, Европарла́мент, в оборо́те, глуби́нки,
огнетуши́тель, вздыха́ет о́чередь, сда́чу …). vo_check (small): 38/42 ok, 4 «CHECK» = ASR slips only; all 4 re-checked with
faster-whisper MEDIUM and read correctly (`vo_clone/check.txt`, `vo_clone/check_medium.txt`).

## Chapters (film s → frame = floor(s × 30 + 0.5))
| # | chapter (card) | start s | frame | length | TOTAL frames | builder |
|---|---|---|---|---|---|---|
| 0 | ХОЛОДНЫЙ СТАРТ | 0.00 | 0 | 66.89 s | 2007 | director — BUILT (`cl_c0`) |
| 1 | СТРАНА ПОЧТИ БЕЗ НАЛИЧНЫХ | 66.89 | 2007 | 36.60 s | 1098 | A (`cl_c1`) |
| 2 | ДЕНЬ, КОГДА КАРТЫ ОТКАЗАЛИ | 103.49 | 3105 | 75.76 s | 2273 | A (`cl_c2`) |
| 3 | РАЗВОРОТ | 179.25 | 5378 | 113.10 s | 3393 | A (`cl_c3`) |
| 4 | КТО ПРОИГРЫВАЕТ ПЕРВЫМ | 292.35 | 8771 | 55.04 s | 1651 | A (`cl_c4`) |
| 5 | ЦЕНА УДОБСТВА | 347.39 | 10422 | 69.45 s | 2083 | B (`cl_c5`) |
| 6 | ИНДИЯ: ЗА ОДНУ НОЧЬ | 416.84 | 12505 | 70.81 s | 2125 | B (`cl_c6`) |
| 7 | А В РОССИИ? | 487.65 | 14630 | 77.65 s | 2329 | B (`cl_c7`) |
| 8 | ТАК ВЫ В МИНУСЕ? | 565.30 | 16959 | 55.73 s → end 621.03 (frame 18631) | 1672 | B (`cl_c8`) |

Each chapter's voice starts 1.0 s after the chapter time (the card sits in that gap): FILM_FROM = chapter frame, TOTAL = next chapter's
frame − FILM_FROM (table). The previous chapter's last shot has `out: "flash"`. Card: `Card number="N" title="РАЗВОРОТ" src=…` from
`lib/cl/Ch.tsx` (= `ClChapterCard`, `size={84}`, long titles 72–76; check the LAST frame) 1.0 s over the chapter's own world, blurred.

**Music pauses (no voice, no numbers/text on screen, shots change every 2–3 s, the bed swells — SFX only beds):**
- **c2 end 172.10–179.25** (after «…подпишитесь, пока свет есть.» → card 3): dark city at night, ONE window with candle light, a drawer
  opening on an envelope (SCRIPT pause 5). A builds.
- **c3 end 286.20–292.35** (after «…неделю самого необходимого.» → card 4): the last calendar sheet turns; the EMPTY envelope on a kitchen
  table in morning light (SCRIPT pause 4). A builds.
- **c7 end 558.15–565.30** (after «Пора ответить на главный вопрос.» → card 8): evening city, shop windows, the supermarket of the cold open
  seen from OUTSIDE, a cart in a car park (SCRIPT pause 5). B builds.

## 0. The film in one paragraph
Card first, cash second, almost everywhere. The question: if cash disappears, are YOU in minus? We walk from the cold-open till that goes
silent (blackout in Spain/Portugal) to Sweden/Norway (almost cash-free, yet the central bank asks people to keep 1 000 крон at home), the
days when cards failed (2024 software crash, 2025 Swedish ATM gaps, +15 % cash demand after the blackout), the Nordic U-turn (laws to accept
cash, offline card payments, EU law, ceilings), who loses first (the 75-year-old 25 km from cash, people without e-ID, the child, privacy),
the price of convenience (merchant fees, OUR calculation ≈ 17 000 ₽/год per family, the honest caveat), India's overnight experiment (86 %
of cash invalid, −2 п.п., 99,3 % returned, cash doubled since), Russia (88 % cashless, but 19,7 трлн ₽ cash, 27 % prefer cash, digital
ruble = a third form, not a replacement) and the verdict: «в обычный день скорее нет; в день сбоя вы в большом минусе — на целую
корзину». Worlds: **UI** (our 2D world: terminal, card, cash, ATM, receipt, calculator, signs, `ClBg`; grade `ui`), **STORE** (checkouts,
queues, shops; `store`), **NORDIC** (Stockholm, Oslo, Bergen, red country houses, winter; `nordic`), **DARK** (blackout, candles, night
city; `dark`), **INDIA** (streets, markets, vendors; `india`), **RUSSIA** (winter city, evening shops; `russia`). Colours ARE the argument
(`CL` in `lib/cl/theme.ts`): **CARD blue** `CL.card` = безнал (needs power + network + a server) · **CASH gold** `CL.cash` = наличные ·
**OFF red** `CL.off` = сбой / отказ / «нет связи» / минус · **OK green** `CL.ok` = works / плюс · **FEE orange** `CL.fee` = комиссия, hidden
price · lime `C.lime` = numbers only.
Recurring devices: (1) **ЧЕК HUD** in every chapter (10 slips already in `cheque.ts`: −НЕТ НАЛИЧНЫХ 12.2 s, +УДОБНО 87.6, −СБОЙ ПРОГРАММЫ
112.8, −БАНКОМАТЫ ВСТАЛИ 129.0, +ОПЛАТА БЕЗ СВЯЗИ 218.2, −25 КМ ДО НАЛИЧНЫХ 311.6, −ПОКУПКИ ВИДНЫ 333.0, −КОМИССИЯ ≈ 17 000 ₽/ГОД 383.0,
+МАГАЗИНУ БЕЗОПАСНЕЕ 407.1, +БЫСТРЕЕ 569.9 → tally +4 / −6 before the verdict). (2) **The terminal** — c0 (built, `TILL` layout exported
from `chapters/cl_c0/scenes/Graphic.tsx`), c2 the handwritten notice next to it, c3 card + PIN pad offline ✓, c8 «Вернёмся на ту кассу»
(SAME layout, same «НЕТ СВЯЗИ», a hand takes a note from an envelope). (3) **The envelope** — c0 (1 000 крон), c2 «запас на день, когда не
работает ничего», c3 the 7-day calculation (empties day by day), c3 pause (empty on the table), c8 «наличные хотя бы на неделю?». (4) **The
calculator** — c0 «?????», c5 «17 000», c8 «не на 17 тысяч». (5) **Three dots** Sweden · India · Russia on a map (c7 «Пора ответить»).

## 1. Rules for every builder (owner's defect list, designed out from the start)
- **3D: none.** No ThreeCanvas, no `lib/bt/Earth`, no `lib/DepthPhoto`. 2.5D = `Depth25` (≤ 6 s per shot).
- **Subject on frame 0** of every shot: no empty/dark openings, no fades from black (chips/plates that are the subject get `at` ≤ −6, like
  c0 0.06/0.09). Check stills at frame 0 AND the last frame of every shot.
- **No split-flap / random glyphs.** Numbers roll via `Counter`/`rollInt` (integers) or appear whole (`BigNumber`); the calculator shows
  whole strings.
- **People**: faces only in passing, far or out of focus; hands, backs, silhouettes, crowds. Elderly (c4), child (c4), Indian vendor (c6):
  backs/hands only, never a face in close-up, never captioned as a person.
- **Money**: generic drawn notes (`Banknote kind="krona|rupee|ruble|euro"`) for every close-up. Real cash in footage only far, soft or in
  motion (counting hands at a distance); no sharp portrait/emblem of a real note filling the frame. No dollar-stack clichés (Pixabay
  «money» searches are full of them).
- **No real UI**: no real app screens, no real error screen (c2 «сбой программы»: our drawn error card), no YouTube UI (our
  `SubscribeCard`), no bank/app names, no card-network logos (stock card-tap clips often show them — crop/blur or use our `BankCard`).
- **No brands / logos / Latin**: shop signs, ATM bank logos, chain names in supermarket clips — crop/blur (`lib/bt/BrandBlur` read-only) or
  choose another clip. EU building: wide shot only, flag ok, no people at the podium.
- **No AI images or AI clips** (`tools/cl/fetch.py`, `pxsheet.py`, `pximg.py` refuse items with `isAiGenerated` or an «ai generated» tag;
  refuse CG by eye too: coin-rain, 3D piggy banks, glossy «fintech» renders). After adding footage run
  `python3 ru_geo/studio/tools/aifix/check_ai_footage.py` (no True line for `cl/` clips).
- **Stock max 2 uses in the film, different trims.** c0 uses: Coverr «shopping for frozen food» (`cl/c0_basket`), Pixabay 1735 (carts/tills,
  `cl/c0_queue` — c8 calls back to it: use another trim of the same id or a new till clip), 48686 (Spanish street), 85765 (Stockholm dusk,
  used twice already: 0–6 s and 6.5–11.7 s → NOT again), 8054 (Stockholm by day), 115772 (people at wall ATMs, Russia). Check
  `studio/footage.json` (`cl/`).
- **Text**: ≥ 80 px from every edge, never overlapping, **never under the ЧЕК HUD** (top-right x 1440–1840 × y 70–420 while a slip prints;
  otherwise 1480–1840 × 70–300; keep text out or `hide` the HUD for that shot); main words/numbers ≥ 65 px (`Caption` default 72),
  captions ≥ 38 px. Long Cyrillic lines: check the LAST frame (c0 0.06 wrapped once — give captions `width` 1700+ or shorten).
- **Number-heavy stretches** (c1 3 % / 1 из 3 / 7 из 10 / ≈ 1 из 2; c2 19.07.2024 / до 30 % / +15 %; c3 20 000 крон ≈ 169 000 ₽ /
  01.07.2026 / ЕС / 10 000 крон / 10 000 € / 2 000 крон / ≈ 280 крон / ≈ 7 дней; c5 1,2–2,2 % / 0,4–0,7 % / ≈ 105 000 ₽ / 12–22 тыс. /
  ≈ 17 000 ₽; c6 86 % / вдвое меньше / ≈ −2 п.п. / 99,3 % / ×2; c7 88 % / 19,7 трлн ₽ / +5,4 % vs 5,59 % / 24 % → 27 % / 01.09.2026):
  ≤ 12 s on one graphic, ≤ 2 numbers on screen at once, every number is an EVENT, back to footage within ≤ 8 s.
- Real plans 1–3 s (enumerations 0.8–1.2 s); graphic scenes 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row
  without a real shot between (the c0 0.12 ATM → calculator is ONE shot with a camera slide — allowed). Camera always drifts.
- **SFX** soft and sparse: `tools/cl/mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice (do not bypass). Episode sounds
  (`tools/cl/sfx_cl_c0.py` = template): `chip`, `snap` (fail / ✕), `beep` (terminal keys, calculator), `num`, `paper` (receipt; put one
  on EVERY ЧЕК slip of your chapter — frames in `cheque.ts`), `sigh` (queue), `tick`, `hum` (store), `bed`. NO SFX in the music pauses
  except beds.
- Grades: wrap each shot in `<ClGrade look="ui|store|nordic|dark|india|russia">` (or `Real` from `lib/cl/Ch.tsx`); type and plates in
  `top`; darken footage under text with `Darken` (a layer, never a CSS filter on `<Footage>`; Footage's own `filter` prop is fine).
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `Card` 1.0 s → straight into the chapter's strongest shot.
- Finale: last image ≤ 1 s after «…да, нет или а зачем.» (voice ends 620.45 s); the film ends at 621.03 (frame 18631); the ЧЕК HUD shows
  its final tally on the last shot (or the builder's big verdict receipt replaces it — then `hide` the HUD).

## 2. Set pieces (2D / 2.5D / footage — no 3D)
| # | Set piece | Where | Means |
|---|---|---|---|
| SP1 | **3 ИЗ 100** — Norway: a 10×10 `DotGrid`, 3 dots gold (cash), 97 blue; «3 %» / «Норвегия: наличными при последней покупке, опрос 2026 (Банк Норвегии)» | c1 73.96–78.8 | `DotGrid` + `BigNumber` over an Oslo plate |
| SP2 | **ОТКАЗ** — our door sticker «НАЛИЧНЫЕ НЕ ПРИНИМАЕМ» slaps onto a real café counter; «1 из 3» | c1 79.3–86.1 | `RefuseSign` + footage + `BigNumber` |
| SP3 | **7 ИЗ 10 vs ≈ 1 ИЗ 2** — 10 house icons, 7 light up blue «обойдёмся»; then half of a crowd of dots turns red «плохо» — over a red country house (2.5D) | c1 86.5–101.3 | `DotGrid`/`IconRow`, `Depth25` |
| SP4 | **СБОЙ ПРОГРАММЫ** — OUR error card multiplies over a grid of screens (no vendor), then OUR handwritten notice «КАРТОЙ ОПЛАТИТЬ НЕЛЬЗЯ / ТОЛЬКО НАЛИЧНЫЕ» taped next to OUR terminal | c2 104.8–123.2 | own 2D (`lib/cl/a/`), `HandSign`, `ClTerminal` |
| SP5 | **НЕ ДОВЕЗЛИ** — OUR ATM «НЕ РАБОТАЕТ»; a cash van icon stops short; beat of silence after «не довезли наличные» (133.7–135.3); «до 30 %» = 10 ATM icons, 3 go red | c2 123.7–139.1 | `Atm failText`, `IconRow`, `BigNumber` |
| SP6 | **+15 %** — two bars «29–30.04.2024» vs «29–30.04.2025», the second 15 % taller; «Стоило чему-то сломаться…» | c2 139.6–152.9 | `Bars` |
| SP7 | **ЗАПАС НА ДЕНЬ, КОГДА НЕ РАБОТАЕТ НИЧЕГО** — the c0 envelope returns; then the subscribe gag: our `PriceTag` «Подписка: 0 ₽ · комиссия 0 %», a battery icon at 1 %, a flickering lamp; `SubscribeCard pressAt` on «подпишитесь» (169.84) | c2 153.4–172.1 | `Envelope`, `PriceTag`, `SubscribeCard` |
| SP8 | **20 000 КРОН** — a stack of generic krona notes grows to «20 000 крон», converts to «≈ 169 000 ₽ (курс ЦБ 01.12.2026)»; «штраф» stamp | c3 180.3–200.7 | `NoteFan`, `BigNumber`, `Stamp` |
| SP9 | **БЕЗ СВЯЗИ, НО ОПЛАЧЕНО** — OUR card + OUR terminal with a struck wifi icon: PIN dots → green «ОДОБРЕНО» (`okAt`); three chips ЕДА · ЛЕКАРСТВА · БЕНЗИН ✓ | c3 201.1–221.1 | `ClTerminal okAt`, `BankCard`, `IconRow ok` |
| SP10 | **ЕС: ЗАКОН ЕЩЁ НЕ ПРИНЯТ** — a timeline 19.12.2025 (Совет) → 08.07.2026 (Европарламент) → «переговоры идут» (dashed, no end) | c3 221.6–238.5 | own 2D line + dates |
| SP11 | **ПОТОЛКИ** — two ceilings: «10 000 крон (предложение Центробанка Швеции)», «10 000 € с 10.07.2027 (ЕС)», a note stack hits a glass line | c3 239.1–256.7 | own 2D + `Banknote` |
| SP12 | **НЕДЕЛЯ ИЗ КОНВЕРТА** — «наш расчёт»: 2 000 крон in the envelope, 7 calendar sheets, ≈ 280 крон leave per day, «≈ 7 дней»; then the music pause: last sheet, empty envelope | c3 257.3–292.3 | `Envelope fill`, `Receipt`, calendar |
| SP13 | **25 КМ** — a map line from a red country house to a far ATM pin, «25 км», a walking-figure icon, «пешком полдня» | c4 300.1–314.1 | own 2D map + footage (back view) |
| SP14 | **СЛЕД ПОКУПКИ** — OUR phone `PocketScreen`: the child's tiny purchases appear «где, когда, на сколько»; «7 %» | c4 325.1–341.1 | `PocketScreen`, `BigNumber` |
| SP15 | **КОМИССИЯ** — a 100 ₽ coin row: 1–2 coins slide to a bank icon (card), < 1 coin (СБП); «1,2–2,2 %» / «0,4–0,7 %» | c5 348.2–362.1 | `Coin`, `IconChip`, `BigNumber` |
| SP16 | **17 000** — THE CALCULATOR returns: «105 000» per month → «12 000–22 000» per year → «17 000» glows (callback to c0 «?????»); a receipt prints «наш расчёт, верхняя оценка» | c5 362.7–389.5 | `Calculator keys`, `Receipt` |
| SP17 | **ЧЕСТНАЯ ОГОВОРКА** — a balance: the fee vs «инкассация · охрана · пересчёт» (cash costs), «никто точно не знает» | c5 390.1–408.7 | own 2D + footage |
| SP18 | **ЗА ОДНУ НОЧЬ** — generic rupee notes «500» and «1000» grey out at midnight (clock 00:00); «86 %» of a stack turns grey | c6 418.3–434.4 | `Banknote dim/strikeAt`, `NoteFan count` |
| SP19 | **КУПЮРУ НЕ ВЗЯТЬ** — vendor's hands, a note held out, our ✕; «сдачи нет» | c6 434.9–446.6 | footage (hands) + chips |
| SP20 | **ВДВОЕ МЕНЬШЕ → ВДВОЕ БОЛЬШЕ** — `NoteFan count` halves (to January), «≈ −2 п.п.», QR stand ✓ (ours), then «99,3 %» returned and the stack doubles by 2025 | c6 447.1–485.5 | `NoteFan`, `QrStand ok`, `BigNumber` |
| SP21 | **88 % И 19,7 ТРЛН** — 10 rubles: 9 blue (card) + 1 gold; then a cash stack «19,7 трлн ₽» with «+5,4 % за год · инфляция 5,59 %» | c7 489.1–517.6 | `DotGrid`/`Coin`, `NoteFan`, `BigNumber` |
| SP22 | **ТРИ ФОРМЫ РУБЛЯ** — «страшилки не будет»: our document plate; OUR phone `WalletScreen` «Цифровой рубль» + НАЛИЧНЫЕ ✓ БЕЗНАЛ ✓ ЦИФРОВЫЕ ✓; «01.09.2026» | c7 528.9–555.4 | `Phone WalletScreen`, `BigNumber` |
| SP23 | **ТРИ ТОЧКИ** — map: Sweden · India · Russia dots joined by lines («три страны, три пути»), then the music pause outside the cold-open supermarket | c7 555.8–565.3 | own 2D map + footage |
| SP24 | **ВЕРДИКТ** — a big receipt «ВАШ ЧЕК»: «обычный день … ≈ 0 (≈ 17 000 ₽/год через цены)» vs «день сбоя … −корзина»; the HUD tally lands in it | c8 566.5–588.6 | `Receipt` + HUD |
| SP25 | **ТА САМАЯ КАССА** — c0 `TILL` layout, «НЕТ СВЯЗИ», a hand takes a generic note from the envelope, the basket goes home | c8 589.1–602.5 | `ClTerminal` + footage |
| SP26 | **ОГНЕТУШИТЕЛЬ** — real fire extinguisher on a wall (no brand) + the envelope; last: «А у вас дома есть наличные хотя бы на неделю?» «да / нет / а зачем» | c8 603.0–621.0 | footage + `Envelope` + chips |

## 3. The built cold open (`cl_c0`, 0.00–66.89, 2007 frames)
| shot | frames | film s | narration | picture |
|---|---|---|---|---|
| 0.01 basket | 0–99 | 0.00–3.30 | «Вы стоите на кассе с полной корзиной,» | real: a shopper with a basket from behind (Coverr); kicker «МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ», «ВЫ НА КАССЕ С ПОЛНОЙ КОРЗИНОЙ» |
| 0.02 till | 99–180 | 3.30–6.00 | «прикладываете карту. Терминал молчит,» | 2D: OUR terminal 4 870 ₽, card tap → spinner → «НЕТ СВЯЗИ»; «ТЕРМИНАЛ МОЛЧИТ», «КАРТА НЕ ПРОХОДИТ» |
| 0.03 queue | 180–240 | 6.00–8.00 | «сзади вздыхает очередь.» | real: carts + people at the tills (Pixabay 1735); tag; soft sigh SFX |
| 0.04 phone | 240–388 | 8.00–12.93 | «Телефон тоже не помогает, нет связи, а наличных у вас нет.» | 2D: OUR phone «Оплата» → ✕ «НЕТ СВЯЗИ»; cash chip ✕ + «НЕТ»; **ЧЕК HUD lands (film 330), slip «− НЕТ НАЛИЧНЫХ» (365)** |
| 0.05 spain | 388–600 | 12.93–20.00 | «Так было весной 25-го года в Испании и Португалии. Пропал свет, местами почти на сутки.» | real: Spanish street (48686, 0.7×), the light DROPS on «Пропал»; «28.04.2025 / блэкаут в Испании и Португалии», tags |
| 0.06 stopped | 600–777 | 20.00–25.90 | «Во многих местах встали терминалы и банкоматы, многие магазины просто закрылись.» | 2D: ТЕРМИНАЛЫ · БАНКОМАТЫ · МАГАЗИНЫ chips struck one by one |
| 0.07 sweden | 777–957 | 25.90–31.90 | «А теперь Швеция. 15 лет назад последнюю покупку в магазине наличными оплачивали» | real: Stockholm at dusk (85765 0–6 s); «А ТЕПЕРЬ ШВЕЦИЯ», «15 ЛЕТ НАЗАД» |
| 0.08 bars | 957–1071 | 31.90–35.70 | «40 % шведов. В 25-м году, 5.» | bars 40 % → 5 % over Stockholm by day (8054) |
| 0.09 envelope | 1071–1290 | 35.70–43.00 | «И при этом Центробанк Швеции советует держать дома около 1000 крон наличными на каждого взрослого.» | 2D: OUR envelope with generic krona notes «НА ЧЁРНЫЙ ДЕНЬ»; «≈ 1 000 крон» |
| 0.10 why | 1290–1446 | 43.00–48.20 | «Одна из самых безналичных стран мира просит запасать купюры. Почему?» | real: Stockholm 2nd trim; «ПРОСИТ ЗАПАСАТЬ КУПЮРЫ», «ПОЧЕМУ?» |
| 0.11 russia | 1446–1587 | 48.20–52.90 | «И это не только про Швецию. В России 41 % владельцев карт говорит,» | real: people at wall ATMs, rain, backs (115772); «РОССИЯ», «41 %» |
| 0.12 calc | 1587–1941 | 52.90–64.70 | «что снимает наличные на случай, если безнал не сработает. А ещё мы посчитали… Вышло пятизначное число.» | 2D: OUR ATM dispenses → camera slide → OUR calculator fills «?????», glows; «НАШ РАСЧЁТ», «ПЯТИЗНАЧНОЕ ЧИСЛО» |
| 0.13 title | 1941–2007 | 64.70–66.89 | (no voice) | title «МИР БЕЗ НАЛИЧНЫХ. / ВЫ В МИНУСЕ?» over a faint struck note, HUD hidden → П2 flash |

## 4. Chapters 1–8, shot by shot (film s; cut at the pause or 2–4 frames before the phrase start; phrase times = `phrases.txt`)
Shot lengths: real 1–3 s, graphics 4–10 s. «→» = picture. Every shot list below is a PLAN: improve it, never weaken it. Footage hints =
SCRIPT `b` lists; search terms that work are given where checked.

### 1 · СТРАНА ПОЧТИ БЕЗ НАЛИЧНЫХ (A, 66.89–103.49, FILM_FROM 2007, TOTAL 1098)
- 1.01 card 66.89–67.89 → `Card number="1" title="СТРАНА ПОЧТИ БЕЗ НАЛИЧНЫХ" size≈72` over Stockholm (blur).
- 1.02 67.89–73.78 «Вместе с Норвегией у Швеции меньше всех в мире наличных, если сравнивать с размером экономики.» → real: Stockholm
  aerial by day (Pixabay 85757 or 85758; NOT 85765), tag «МЕНЬШЕ ВСЕХ НАЛИЧНЫХ К РАЗМЕРУ ЭКОНОМИКИ», two flag-free country chips ШВЕЦИЯ · НОРВЕГИЯ.
- 1.03 73.78–76.0 «А в Норвегии…» → real: Oslo street / harbour (Pixabay 254616 Oslo aerial, 137736 Oslo street — check signs).
- 1.04 76.0–79.1 «…наличными при последней покупке платят всего трое из ста.» → SP1 DotGrid 10×10, 3 gold, «3 %» on «трое» (≈ 77.6).
- 1.05 79.1–83.75 «А в Швеции примерно каждый третий, кто хотел заплатить наличными,» → real: café counter / hand holding a note at a counter (far).
- 1.06 83.75–86.3 «хоть раз слышал на кассе отказ.» → SP2 `RefuseSign` slaps on «отказ» (≈ 85.3), «1 из 3» / «хотели платить наличными и получили отказ, Швеция (2025)». **ЧЕК: nothing here.**
- 1.07 86.3–88.33 «И большинству так удобнее.» → real: young people paying by phone in a café (hands, no faces, no phone UI). **ЧЕК slip «+ УДОБНО» at 87.62.**
- 1.08 88.33–92.6 «Семь домохозяйств из десяти говорят, без наличных проживём.» → SP3 10 house icons, 7 light blue, «7 из 10» / «домохозяйств в Швеции: „обойдёмся без наличных“».
- 1.09 92.6–97.25 «Но почти половина шведов считает плохим, что наличных всё меньше,» → real: Swedish countryside red house (2.5D `Depth25`, Pixabay photo «red house sweden»), «≈ 1 из 2» / «шведов: плохо, что наличных всё меньше (2025)».
- 1.10 97.25–101.33 «особенно люди старше 65 и жители глубинки.» → real: elderly hands counting coins / a village road in winter (back view); tags «СТАРШЕ 65», «ГЛУБИНКА».
- 1.11 101.33–103.49 (gap) → last shot holds, `out:"flash"`.

### 2 · ДЕНЬ, КОГДА КАРТЫ ОТКАЗАЛИ (A, 103.49–179.25, FILM_FROM 3105, TOTAL 2273)
- 2.01 card 103.49–104.49 over a server room (blur).
- 2.02 104.49–108.72 «Ваш безнал работает, пока работают свет, связь и серверы.» → 2D: OUR card in the middle, three CARD-blue lines to chips СВЕТ · СВЯЗЬ · СЕРВЕРЫ (one per word, 105.9 / 106.6 / 107.4).
- 2.03 108.72–115.2 «Летом 24 года одно неудачное обновление программы уронило компьютеры по всему миру.» → real: server room / office screens (no vendor badges, no real error screen); then SP4 OUR error card multiplying; «19.07.2024 / мировой сбой компьютеров». **ЧЕК «− СБОЙ ПРОГРАММЫ» at 112.78.**
- 2.04 115.2–123.17 «В британских супермаркетах у касс вешали написанные от руки объявления: картой оплатить нельзя, только наличные.» → real: self-checkout / supermarket tills (1–2 s, brand-free) → SP4 `HandSign` «КАРТОЙ ОПЛАТИТЬ НЕЛЬЗЯ / ТОЛЬКО НАЛИЧНЫЕ» written on with the voice (120.4 / 122.36) next to OUR terminal (c0 `TILL` layout, «НЕТ СВЯЗИ»).
- 2.05 123.17–128.85 «А с мая по сентябрь 25 года в Швеции, где наличными почти не платят,» → real: Stockholm street with an ATM in a wall (blur logos) or a winter Swedish street.
- 2.06 128.85–130.1 «встали банкоматы.» → SP5 OUR `Atm failText="НЕ\nРАБОТАЕТ"` fails on «встали» (128.98). **ЧЕК «− БАНКОМАТЫ ВСТАЛИ» at 128.98.**
- 2.07 130.1–135.15 «Виноваты перебои с инкассацией. Проще говоря, им не довезли наличные.» → real: a cash-transport van in a street (no company livery — blur) → the van icon stops short of the ATM icon; a 0.5 s beat after «наличные» (135.03).
- 2.08 135.15–139.07 «Временами не работали до 30 % аппаратов главной сети.» → 10 ATM icons, 3 turn red; «до 30 %» / «банкоматов главной сети Швеции не работали, май–сентябрь 2025».
- 2.09 139.07–143.3 «А после испанского блэкаута банки и инкассаторы за» → real: Spain at night / cash-counting machine (soft focus, no legible notes).
- 2.10 143.3–149.4 «два дня забрали из Банка Испании на 15 % больше наличных, чем годом раньше.» → SP6 bars, «+15 %» on «15» / «наличных забрали из Банка Испании 29–30.04.2025 к тем же дням 2024».
- 2.11 149.4–152.94 «Стоило чему-то сломаться, и спрос на купюры вырос.» → real: a queue at an ATM in a street (backs).
- 2.12 152.94–155.6 «Вот и ответ на шведскую загадку.» → 2D: the c0 envelope returns («НА ЧЁРНЫЙ ДЕНЬ»), «?» from c0 0.10 resolves to «!».
- 2.13 155.6–161.49 «Запас советуют не потому, что карты плохие, а на день, когда не работает ничего.» → real: a drawer opening on an envelope / dark kitchen with a candle; caption «НА ДЕНЬ, КОГДА НЕ РАБОТАЕТ НИЧЕГО».
- 2.14 162.04–172.10 subscribe gag (SP7): «Кстати,» → `PriceTag` «Подписка: 0 ₽» + «комиссия 0 %» (162.9) → «при блэкауте она тоже не работает» battery 1 % + a flickering desk lamp (real or 2D) (166.4–169.3) → `SubscribeCard pressAt` on «подпишитесь» (169.84) → «пока свет есть» lamp steadies (171.18).
- **MUSIC PAUSE 172.10–179.25** (SCRIPT pause 5): dark city at night → one window with candle light → a drawer with an envelope; shots every 2–3 s; no text; last shot `out:"flash"`.

### 3 · РАЗВОРОТ (A, 179.25–292.35, FILM_FROM 5378, TOTAL 3393)
- 3.01 card 179.25–180.25 over Bergen harbour (blur).
- 3.02 180.25–182.75 «И Скандинавия начала разворачиваться.» → real: Bergen harbour houses / Norwegian town (Pixabay «bergen»; check signs). A U-turn arrow over the map.
- 3.03 182.75–192.77 «В Норвегии с октября 24 года магазин с продавцом, за некоторыми исключениями, обязан принять наличные за покупку до 20 тысяч крон.» → real: shop cashier counter (hands) → SP8 generic krona notes stack up to «20 000 крон» (on «20», ≈ 190.9).
- 3.04 192.77–200.68 «Это около 170 тысяч рублей по курсу на 1 декабря. А с мая 25-го за отказ грозит штраф.» → SP8 converts: «≈ 169 000 ₽ (курс ЦБ 01.12.2026)» (SCRIPT big: «20 000 NOK» → write «20 000 крон»); `Stamp` «ШТРАФ» on «штраф» (≈ 199.8).
- 3.05 200.68–209.2 «В Швеции с 1 июля 26 года наличные на кассах с кассиром обязаны принимать продуктовые магазины и аптеки,» → real: pharmacy shelves / grocery cashier (hands); «01.07.2026» / «Швеция: наличные в продуктовых и аптеках».
- 3.06 209.2–212.3 «тоже с исключениями. И ещё страховка:» → 2D shield icon (`shield`) over OUR card.
- 3.07 212.3–221.05 «С того же дня большинством шведских карт можно оплатить еду, лекарства и бензин даже без связи. Нужны карта и пин-код.» → SP9: OUR terminal with a struck wifi, OUR card, PIN dots, `okAt` green «ОДОБРЕНО» on «без связи» (218.16); chips ЕДА · ЛЕКАРСТВА · БЕНЗИН (icons `basket`, `pill`, `fuel`) on the three words; label «оплата картой без связи (Центробанк Швеции)». **ЧЕК «+ ОПЛАТА БЕЗ СВЯЗИ» at 218.16.**
- 3.08 221.05–224.65 «Евросоюз готовит похожий закон для евро:» → real: EU flags in front of a building (wide, no people at podiums) / euro coins.
- 3.09 224.65–228.7 «отказать в наличных можно будет только в оговорённых случаях.» → 2D: generic euro note + «ОТКАЗ — ТОЛЬКО В ОГОВОРЁННЫХ СЛУЧАЯХ».
- 3.10 228.7–238.53 «Страны союза согласовали позицию в декабре 25-го года, Европарламент летом 26-го. Сейчас спорят о тексте, и закона пока нет.» → SP10 timeline: 19.12.2025 → 08.07.2026 → dashed «переговоры идут (на 01.12.2026)»; «ЗАКОНА ПОКА НЕТ» on «нет».
- 3.11 238.53–244.3 «А крупные покупки за наличные, наоборот, ограничивают, чтобы мешать отмыванию денег.» → real: a jewellery shop window (blur brands) / a stack of notes on a table (soft).
- 3.12 244.3–249.05 «Шведский Центробанк предлагает потолок в магазинах: 10 тысяч крон,» → SP11 ceiling 1 «10 000 крон (предложение)».
- 3.13 249.05–256.69 «а в Евросоюзе с июля 27-го года бизнесу нельзя будет заплатить наличными больше 10 тысяч евро.» → real: European city street (1.5 s) → SP11 ceiling 2 «10 000 € · с 10.07.2027».
- 3.14 257.23–267.4 «На сколько хватит шведского запаса? Наш расчёт. Допустим, у вас семья: двое взрослых и двое детей. Запас выходит 2 тысячи крон.» → real: family grocery bags in a kitchen (hands) → SP12: 4 person icons (2 big, 2 small), envelope «2 000 крон» (on «2», 264.8+).
- 3.15 267.4–273.85 «Шведское госведомство считает, что еда для такой семьи стоит около 280 крон в день.» → real: pantry shelves / food on a table; «≈ 280 крон в день» / «еда семьи 2+2, оценка госведомства Швеции».
- 3.16 273.85–286.20 «Значит, запаса хватит примерно на неделю, если тратить только на еду. Так и задумано: ведомство гражданской обороны пишет, что эти деньги рассчитаны на неделю самого необходимого.» → SP12: 7 calendar sheets, the envelope empties day by day (`fill = 1 − day/7`), «≈ 7 дней» / «наш расчёт: 2 000 крон / ≈ 278 крон в день»; a `Receipt` line «ведомство гражданской обороны: на неделю самого необходимого».
- **MUSIC PAUSE 286.20–292.35** (SCRIPT pause 4): the last calendar sheet turns; the EMPTY envelope on a kitchen table in morning light (real kitchen + our envelope composited, or real); no text; last shot `out:"flash"`.

### 4 · КТО ПРОИГРЫВАЕТ ПЕРВЫМ (A, 292.35–347.39, FILM_FROM 8771, TOTAL 1651)
- 4.01 card 292.35–293.35 over a Swedish country road (blur).
- 4.02 293.35–296.1 «Представьте, что наличных нет совсем.» → 2D: the cash chip fades out of a row cash · card · phone.
- 4.03 296.1–299.49 «Первыми это почувствуют не те, кто платит телефоном.» → real: elderly hands holding a smartphone (no face, no UI).
- 4.04 300.04–306.25 «Скажем, вам 75, вы живёте в шведской деревне, а приложение банка не открывается.» → real: red country house / village bus stop in winter (2.5D) → OUR phone `Spinner` never stops (no bank name). Tag «75 ЛЕТ · ДЕРЕВНЯ».
- 4.05 306.25–312.5 «Уже сейчас по шведским нормам до места, где можно снять наличные, бывает 25 километров.» → SP13 map line house → ATM pin, «25 км» on «25» (≈ 311.0) / «уже сейчас: норматив до снятия наличных для 99,7 % шведов». **ЧЕК «− 25 КМ ДО НАЛИЧНЫХ» at 311.58.**
- 4.06 312.5–314.07 «Пешком это полдня.» → real: elderly man walking a long rural road, BACK view, far.
- 4.07 314.62–318.5 «Трудно и тем, кому сложно получить электронный паспорт для банков.» → 2D: an `id` card icon with a lock; «ЭЛЕКТРОННЫЙ ПАСПОРТ ДЛЯ БАНКОВ» (never «BankID» on screen).
- 4.08 318.5–324.52 «Центробанк Швеции называет недавно приехавших в страну и людей с интеллектуальными нарушениями.» → real: a queue in a public office / paper forms on a desk (hands); two tags on the two groups.
- 4.09 325.07–331.4 «Ваш ребёнок больше не принесёт сдачу из магазина: карманные деньги станут строчкой в вашем приложении.» → real: child's hands counting coins / a piggy bank (hands only) → SP14 OUR phone `PocketScreen`.
- 4.10 331.4–335.6 «А каждая покупка оставит след: где, когда и на сколько.» → SP14 continues: three tags ГДЕ · КОГДА · НА СКОЛЬКО on the three words (333.70 / 334.18 / 334.86); a receipt printing (real close-up, no shop name). **ЧЕК «− ПОКУПКИ ВИДНЫ» at 333.04.**
- 4.11 335.6–341.06 «Но в опросе Банка России 7 % называют плюсом наличных конфиденциальность.» → 2D: `eye` icon struck, «7 %» on «7» (337.24) / «видят плюс наличных в конфиденциальности (опрос ЦБ, 2025)».
- 4.12 341.61–345.24 «А теперь про тех, кто вроде бы ничего не теряет. Про вас.» → real: city crowd walking / a hand paying by phone (no UI); «ПРО ВАС» on «вас» (344.64); last shot `out:"flash"`.

### 5 · ЦЕНА УДОБСТВА (B, 347.39–416.84, FILM_FROM 10422, TOTAL 2083)
- 5.01 card 347.39–348.39 over a supermarket (blur).
- 5.02 348.39–350.25 «Безнал кажется бесплатным.» → real: contactless tap at a till (crop any logo) or OUR card over OUR terminal «ОДОБРЕНО».
- 5.03 350.25–353.7 «Но за каждую оплату картой магазин платит банку.» → SP15: a coin slides from a shop icon to a bank icon on «платит банку».
- 5.04 353.7–362.10 «По данным Банка России, в среднем от одного с небольшим до двух с лишним процентов. Через Систему быстрых платежей меньше одного.» → SP15 «1,2–2,2 %» then «0,4–0,7 %» (second event, on «системы» 359.48) / «комиссия магазина за оплату картой; СБП (ЦБ РФ)»; then real shop owner looking at an invoice (hands).
- 5.05 362.65–368.95 «Наш расчёт. Возьмём семью из трёх человек, которая тратит в магазинах как в среднем по стране:» → real: family shopping in a supermarket (backs) → 3 person icons + «НАШ РАСЧЁТ».
- 5.06 368.95–375.0 «если поделить оборот розницы по Росстату на всех жителей, это около 105 тысяч рублей в месяц.» → SP16 THE CALCULATOR (c0 layout) shows «105 000» on «105» (373.0) / «≈ 105 000 ₽ в месяц на семью из 3 (Росстат)».
- 5.07 375.0–381.9 «Комиссия банкам с безналичной части выходит примерно от 12 до 22 тысяч рублей в год.» → real: a pile of shopping receipts (no shop names) → calculator «12 000–22 000» (two-step).
- 5.08 381.9–386.9 «В середине около 17 тысяч, это меньше полутора процентов от покупок.» → SP16 «17 000» GLOWS (callback to «?????»), `Receipt` «наш расчёт, верхняя оценка: ≈ 17 000 ₽/год · 1–2 % покупок». **ЧЕК «− КОМИССИЯ ≈ 17 000 ₽/ГОД» at 383.00.**
- 5.09 386.9–389.5 «Тратите меньше, и комиссия меньше.» → the calculator digits shrink.
- 5.10 390.06–393.8 «Честная оговорка. Это верхняя оценка одной стороны.» → 2D: a stamp «ВЕРХНЯЯ ОЦЕНКА» on the receipt.
- 5.11 393.8–399.1 «Платит комиссию магазин, и сколько её попадает в ценник, никто точно не знает.» → real: a shop price tag on a shelf (no brand) + a «?» tag.
- 5.12 399.1–403.75 «А в мире наличных он платил бы за инкассацию, охрану и пересчёт.» → SP17: real armoured-van / cashier counting notes (soft) + three chips ИНКАССАЦИЯ · ОХРАНА · ПЕРЕСЧЁТ (van, shield, cash) on the words (401.36 / 402.48 / 403.08).
- 5.13 403.75–408.74 «Шведские фирмы чаще всего отказываются от купюр из соображений безопасности.» → real: a security camera in a store. **ЧЕК «+ МАГАЗИНУ БЕЗОПАСНЕЕ» at 407.14.**
- 5.14 409.29–414.70 «Всё это идёт медленно. А что, если убрать наличные резко, за одну ночь?» → real: clock hands at night → city lights turning off (`out:"flash"`).

### 6 · ИНДИЯ: ЗА ОДНУ НОЧЬ (B, 416.84–487.65, FILM_FROM 12505, TOTAL 2125)
- 6.01 card 416.84–417.84 over an Indian city at dusk (blur).
- 6.02 417.84–425.6 «Такой эксперимент был. 8 ноября 2016 года в Индии купюры в 500 и 1000 рупий перестали» → real: modern Indian city skyline evening (no politicians, no 2016 news) → SP18 generic rupee notes «500», «1000» (`kind="rupee"`) + «08.11.2016».
- 6.03 425.6–432.5 «быть платёжным средством. Это 86 % всех наличных страны по стоимости.» → SP18 both notes grey out (`dim`/`strikeAt` on «средством»), «86 %» on «86» (428.3) / «наличных Индии перестали быть платёжным средством за одну ночь».
- 6.04 432.5–434.4 «Их нужно было сдать в банк.» → real: Indian bank building exterior (no logos; blur).
- 6.05 434.95–438.3 «Представьте, что вы торгуете овощами на рынке.» → real: street vendor's vegetables, hands and back only.
- 6.06 438.3–444.45 «Утром покупатель протягивает вам купюру, которой со вчерашнего вечера уже нельзя расплатиться.» → SP19 hands holding out a note (soft/far) + our ✕ chip.
- 6.07 444.45–446.55 «А сдачу вам дать нечем.» → real: a vegetable scale / empty cash tin; tag «СДАЧИ НЕТ».
- 6.08 447.10–452.6 «Новых купюр поначалу не хватало, и к январю наличных в обороте стало вдвое меньше.» → SP20 `NoteFan count` halves on «вдвое» / «ВДВОЕ МЕНЬШЕ (январь 2017)».
- 6.09 452.6–461.8 «Экономисты посчитали: в последнем квартале года занятость и активность были как минимум на два процентных пункта ниже, чем без реформы.» → real: Mumbai office street → «≈ −2 п.п.» on «2» (≈ 458.4) / «занятость и активность, IV кв. 2016, к сценарию без реформы, нижняя оценка (научный журнал, 2020)».
- 6.10 461.8–464.7 «Через несколько месяцев спад сошёл на нет.» → real: an empty shop → busy again.
- 6.11 464.7–469.96 «А там, где наличных не хватало сильнее, люди быстрее начинали платить без них.» → SP20 OUR `QrStand ok` (no app brand) on «платить».
- 6.12 470.51–475.5 «Купюры сдали, и почти все: 99,3 %.» → real: cash-counting hands (soft) → «99,3 %» / «изъятых купюр вернулись в банки (Резервный банк Индии)».
- 6.13 475.5–481.45 «А к 25-му году наличных рупий в обороте стало примерно вдвое больше, чем до реформы.» → SP20 the stack doubles «×2 к 2016» (BigNumber «≈ ×2»).
- 6.14 481.45–485.50 «Экономика тоже выросла, но наличные никуда не делись.» → real: busy Indian street market (far); last shot `out:"flash"`.

### 7 · А В РОССИИ? (B, 487.65–565.30, FILM_FROM 14630, TOTAL 2329)
- 7.01 card 487.65–488.65 over a Russian winter street (blur).
- 7.02 488.65–495.6 «Теперь Россия. Почти девять рублей из десяти, которые люди тратят в магазинах, кафе и на услуги,» → real: Moscow/Russian street shops in the evening (no chain signs) → SP21 10 coins, 9 turn blue.
- 7.03 495.6–502.55 «уже платят безналом. По данным Банка России, за 25-й год это 88 %.» → «88 %» on «88» (≈ 501.0) / «безнал в рознице, общепите и платных услугах, 2025 (ЦБ)»; real: a till / café counter (OUR terminal composited if needed).
- 7.04 503.10–505.6 «Но наличных при этом не стало меньше.» → real: winter city crowd (far).
- 7.05 505.6–511.9 «К началу 26-го года их в обороте почти 19,7 триллиона рублей.» → SP21 generic ruble stack, «19,7 трлн ₽» / «наличных в обороте на 01.01.2026 (ЦБ)».
- 7.06 511.9–517.62 «Это больше, чем годом раньше, хотя примерно столько же, если учесть рост цен.» → two small tags «+5,4 % за год» and «инфляция 5,59 %» (second event on «рост цен», 516.28).
- 7.07 518.18–528.42 «И в опросе Банка России за 25-й год у наличных стало больше сторонников: предпочитают ими платить 27 %, было 24.» → real: wallet with notes (soft) / small market stall → bars «24 % → 27 %» (2024 → 2025) on the numbers (≈ 525.5 / 527.28).
- 7.08 528.97–534.85 «Если вы ждали здесь страшилку про цифровой рубль, её не будет. Только то, что написано в документах.» → real: documents on a desk, reading glasses (hands); tag «ТОЛЬКО ДОКУМЕНТЫ».
- 7.09 535.39–541.5 «С 1 сентября 26-го года в России идёт массовый запуск цифрового рубля:» → real: smartphone in a hand in a city (no UI) → «01.09.2026» / «массовый запуск цифрового рубля (ЦБ)».
- 7.10 541.5–549.35 «сначала в крупнейших банках, остальные подключатся поэтапно до 28-го года. Для граждан платежи бесплатные.» → SP22 OUR phone `WalletScreen` (no bank name); tag «ДЛЯ ГРАЖДАН БЕСПЛАТНО».
- 7.11 549.35–555.35 «Банк России пишет, что в обороте остаются и наличные, и безналичные, и цифровые рубли.» → SP22 three ✓ chips НАЛИЧНЫЕ · БЕЗНАЛ · ЦИФРОВЫЕ on the three words.
- 7.12 555.90–558.15 «Пора ответить на главный вопрос.» → SP23 three dots Швеция · Индия · Россия joined by lines.
- **MUSIC PAUSE 558.15–565.30** (SCRIPT pause 5): evening city, shop windows, a supermarket from OUTSIDE (callback to the cold open), a cart in a car park; no text; last shot `out:"flash"`.

### 8 · ТАК ВЫ В МИНУСЕ? (B, 565.30–621.03, FILM_FROM 16959, TOTAL 1672)
- 8.01 card 565.30–566.30 over the c0 terminal (blur).
- 8.02 566.30–574.0 «Так вы в минусе? В обычный день скорее нет. Платить быстрее, пачку купюр носить не надо, магазинам меньше риска.» → SP24 big receipt prints: «обычный день» row, three green lines on the three reasons (569.48 / 570.76 / 572.44). **ЧЕК «+ БЫСТРЕЕ» at 569.88** (hide the HUD if the big receipt takes the corner).
- 8.03 574.0–581.6 «Деньгами чуть-чуть и незаметно, через цены: по нашей верхней оценке, около 17 тысяч в год на семью.» → the receipt row «≈ 17 000 ₽/год (верхняя оценка, через цены)» in FEE orange; real: price tags on a shelf (1.5 s).
- 8.04 581.6–585.6 «А вот в тот день, когда гаснет свет, вы в большом минусе.» → real: a city blackout at night (lights go out) → receipt row «день сбоя: −» in red on «минусе» (584.88).
- 8.05 585.6–588.58 «Если запасного способа платить у вас нет.» → real: a candle on a kitchen table.
- 8.06 589.13–593.5 «Вернёмся на ту кассу. Терминал молчит. Сзади вздыхает очередь.» → SP25: the c0 `TILL` layout EXACTLY («НЕТ СВЯЗИ» from frame 0) → c0 queue callback (Pixabay 1735, another trim); the sigh SFX again.
- 8.07 593.5–597.5 «Если в кармане есть пара купюр, вы платите и идёте домой.» → real: a hand takes a banknote from an envelope (soft, generic) → the terminal stays dark; a full basket goes home (Coverr basket clip, other trim, or a new one).
- 8.08 597.5–602.50 «Если нет, вы в минусе. И не на 17 тысяч. На целую корзину.» → THE CALCULATOR «17 000» struck → a basket icon «−КОРЗИНА» (601.42).
- 8.09 603.05–608.1 «Швеция и Норвегия, которые ушли дальше всех, решили наличные сохранить.» → real: Nordic city at night (not 85765).
- 8.10 608.1–612.82 «Как огнетушитель: почти никогда не нужен. Но если нужен, то сразу.» → SP26 real fire extinguisher on a wall (no brand) + the envelope.
- 8.11 613.37–621.03 «А у вас дома есть наличные хотя бы на неделю? Напишите в комментариях: „да“, „нет“ или „а зачем“.» → the c0 envelope «НА НЕДЕЛЮ» + three chips ДА · НЕТ · А ЗАЧЕМ on the words; the HUD tally visible; last image ≤ 1 s after 620.45; film ends at frame 18631.

## 5. Kit (`src/lib/cl/`, director's; extend with OPTIONAL props only, or copy into `lib/cl/a|b/`)
- `theme.ts` — palette `CL` (card, cash, off, ok, fee, paper, marker, screen*, plate*, note tints), `TYPE`, `kf`, `clamp`, `rng`.
- `Grade.tsx` — `ClGrade look="ui|store|nordic|dark|india|russia"`, `ClBg` (dot grid, `tint`), `Darken` (from nd).
- `Receipt.tsx` + `cheque.ts` — `Receipt` (prints lines `{l, r, at, color, bold}` + `total`), **`ChequeHud filmFrom hide`** (mount once per
  chapter, see `chapters/cl_c0/index.tsx`). `cheque.ts` holds the WHOLE film's slips (director). Do not edit it; if a cut moves a beat,
  tell the director.
- `Terminal.tsx` — `ClTerminal` (= io `PayTerminal` with «4 870 ₽» / «НЕТ СВЯЗИ»: `tapAt → thinkAt → failAt | okAt`), `Atm` (`thinkAt`,
  `failAt`, `failText`, `dispenseAt`, `kind`). The c0 terminal layout = `TILL` in `chapters/cl_c0/scenes/Graphic.tsx`.
- `Card.tsx` — `BankCard` (`tapAt`, `dim`), `CardFace`.
- `Cash.tsx` — `Banknote` (`kind`, `value`, `unit`, `dim`, `strikeAt`), `NoteFace`, `NoteFan` (`count`), `Coin`, `Envelope` (`fill`, `label`).
- `Calc.tsx` — `Calculator keys={[[frame, text], …]} glowAt color`.
- `Signs.tsx` — `HandSign lines` (written on, marker blue), `RefuseSign`, `QrStand` (random non-scannable code, «ОПЛАТА ПО КОДУ», `ok`).
- `Phone.tsx` — io `Phone`, `Spinner`, `NoNet`, `SubscribeCard` + `PayScreen failAt okAt`, `PocketScreen items`, `WalletScreen`.
- `Icons.tsx` — io set + receipt, envelope, calc, coin, basket, shop, shield, extinguisher, fuel, pill, piggy, eye, van, candle, id, percent.
- `Type.tsx` (io/nd/fb type: `Kicker`, `Caption` CARD accent — pass `hlColor`, `Tag`, `BigNumber`, `Counter`, `Strike`, `OutlineText`,
  `ClChapterCard`), `Money.tsx` (`Bars`, `PriceTag`, `Stamp`, `DotGrid`), `Depth25.tsx`, `Ch.tsx` (`at`, `Real`, `Card`), `index.ts`.
Look-dev board: composition `CL-Kit` (`src/cl/KitTest.tsx`).

## 6. Footage
Pixabay (env key, never printed; `isAiGenerated` refused), Coverr (proxy key; `is_ai_generated` refused), Wikimedia Commons PD/CC with
credit via `tools/cl/fetch.py` (`px` / `cv` / `url` → `public/footage/cl/<name>.mp4` + `footage.json`). Names `cN_<what>`. Raw →
`raw/cl/`, delete right after prep (literal path). NOTE 02.12: `upload.wikimedia.org` answered 429 (rate limit) to this session's IP for
originals and most thumbnails — real blackout photos (CC0 «Barcelona traffic lights during 2025 power outage», PD NOAA/CIRA satellite
«Power Outages in Spain and Portugal», CC0 «Trânsito sem semáforos … Lisboa.webm») were NOT fetched; try again later (one request at a
time, 1280px thumbnails) — they would be strong for c2 2.09/2.11. Searches that worked: Pixabay «stockholm», «stockholm aerial», «oslo»,
«atm» (115772), «supermarket cart market» (1735), «barcelona street»; Coverr «supermarket», «grocery store». Pixabay «money/cash/wallet»
= mostly dollar stacks and CG — avoid.

## 7. Audio
- Voice: `cashless/vo_clone/vo.mp3` (621.05 s, −16 LUFS, never changed).
- **Music: NOT DONE — the director downloads it.** ONE continuous bed `cashless/music_full.wav` (film-aligned, 0–621.05 s). Until it exists
  `tools/cl/mix_audio.py` mixes voice + SFX only and `render_cl.sh` writes `out/episodes/cashless/<slug>_nomusic.mp4` and KEEPS the silent
  picture `out/<slug>/<slug>_silent.mp4`; when the bed exists, rerun `render_cl.sh <slug>` (only the mix + encode run again) →
  `<slug>.mp4`. The mixer ducks the bed under the voice (sidechain) — no manual ducking needed.
- **What the bed needs (moods per film time):**
  | film s | where | mood / place |
  |---|---|---|
  | 0–66.9 | cold open: the silent till, blackout Spain, Sweden, Russia, calculator | light tense PULSE (soft clock-like synth/plucks, low), small lift on «Почему?» (47.2) and on the calculator; hit/stop on the title (66.9) |
  | 66.9–103.5 | c1 Sweden/Norway | CALM AMBIENT, cool and airy (Nordic piano/pads), unhurried |
  | 103.5–172.1 | c2 cards fail, ATMs, +15 %, subscribe gag | darker light PULSE, slightly tense; a playful tick under the subscribe gag (162–172) |
  | **172.1–179.25** | **MUSIC PAUSE** dark city, candle window, envelope | the bed SWELLS: sparse emotional piano/pad, night |
  | 179.25–286.2 | c3 laws, offline payments, EU, ceilings, the 7-day calculation | steady LIGHT PULSE «money chapter», neutral-positive, a bit brighter |
  | **286.2–292.35** | **MUSIC PAUSE** morning kitchen, empty envelope | gentle warm swell, morning |
  | 292.35–347.4 | c4 the 75-year-old, e-ID, the child, privacy | soft, EMPATHETIC, slower (no pulse), Swedish countryside calm |
  | 347.4–416.8 | c5 fees, OUR calculation, the honest caveat | light PULSE for money/calculation, a little playful; drops to a held note on «за одну ночь?» (414.7) |
  | 416.8–487.65 | c6 India overnight | CALM AMBIENT with a warm texture (no cliché), night → morning; tension on «вдвое меньше», release on «99,3 %» |
  | 487.65–558.15 | c7 Russia, digital ruble | neutral cool PULSE, winter city; calm, «only documents» |
  | **558.15–565.3** | **MUSIC PAUSE** evening city, the supermarket from outside | reflective swell, evening |
  | 565.3–621.03 | c8 the verdict, the same till, the extinguisher, the question | RESOLVE: warm, the cold-open pulse motif returns softly at «Вернёмся на ту кассу» (589.1), ends by 621.0 |
  Source: royalty-free with a licence that allows YouTube monetisation (the previous films used Mixkit, Stock Music Free License); record the
  track, URL and licence in `footage.json` like the other episodes.
- SFX: `tools/cl/sfx_cl_cN.py` like `sfx_cl_c0.py`; `mix_audio.py` keeps SFX ≥ 18 dB under the voice, −14 LUFS per chapter.

## 8. Render
`tools/cl/render_cl.sh cl_cN` (chunked, resumable; `BUNDLE=` reuses a bundle; `CONC=2`, `nice -n 10`, one worker per builder). Output
`ru_geo/studio/out/episodes/cashless/cl_cN_nomusic.mp4` (+ the kept silent picture `out/cl_cN/cl_cN_silent.mp4`) until the bed exists.
Bundle: `node tools/cl/bundle_cl_lowdisk.mjs out/.bundle_cl_a` (B: `_b`).
