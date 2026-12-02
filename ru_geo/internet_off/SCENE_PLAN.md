# SCENE PLAN: «Интернет выключили на сутки. Что сломается первым?» (director pass, 02.12.2026)

Builders' working document. Binding: **owner's decision 30.11** (`ru_geo/HANDOFF_MYSL.md`): **almost no 3D**. This film has **NO 3D at all**
(no ThreeCanvas, no `lib/bt/Earth`, no `lib/DepthPhoto` — it renders BLACK headless). Means: real footage, **2.5D via `lib/io/Depth25`**
(photo → `tools/depth.py image` → `tools/io/layers.py` → CSS layers, ≤ 6 s), fast 2D, above all the episode's signature devices:
**THE DAY CLOCK + THE WALLET** (`IoHud`: one HUD in the top-right corner for the whole film, data in `lib/io/clock.ts`), **OUR NEUTRAL
PHONE** (`Phone` + screens: spinner → «Нет подключения», taxi app, map with a blue dot, notification flood), **OUR TERMINAL** (`PayTerminal`:
«Связь с банком…» → «НЕТ СВЯЗИ С БАНКОМ»), **«СПРОСИТЬ РАЗРЕШЕНИЯ»** (`AskLink`: a NET-cyan line from a thing near you to someone far away,
packets running; it SNAPS red), and line **ICONS** (`IconChip` with red ✕ `gone` / green ✓ `ok`). **No character, no figurine**: the viewer
is «вы». Tone: calm, a little playful (jokes: the subscribe button «нажмите, пока он есть», «будущее застряло полусидя»), never alarmist.
**No AI images, no news clips, no politicians, no real company names/logos on screen (the social network, the cloud provider, the antivirus
company, the airline, Deloitte stay unnamed on screen exactly as in the narration), no real OS/app UI (our drawn screens only), no legible
brands/Latin signs, Russian text only on screen.** Hospitals: no patients' faces, no blood, no procedures. Tonga: no destroyed homes in
close-up, no victims.
Bar for the whole film = the built cold open `ru_geo/studio/out/episodes/internet_off/io_c0*.mp4` (source `studio/src/chapters/io_c0/`).
Visual rules otherwise as `ru_geo/docs/VISUAL_STANDARD.md` (type, pacing, П2 flash).

Times are FILM seconds (= `vo_clone/vo.mp3`, **631.37 s**, 30 fps → **18 941 frames**). Cut on real pauses: `internet_off/pauses.txt`
(silencedetect −38 dB / 0.18 s) and word starts `internet_off/words.json` ([start, end, word], faster-whisper small, ±0.1 s; numbers come out
as digits; known harmless ASR slips: «кроватях» → «кроватих», «полусидя» → «полусиди», «дата-центре» → «дата центре», «ВВП» read as
«вэ-вэ-пэ»). Paragraph spans below come from `vo_clone/segments.json` (exact TTS clip spans, ±0.05 s): **cut in the pause right before a
sentence; within a paragraph use words.json**. `film.json` captions are estimates, never cut on them. `env.json` = voice loudness per frame.
Narration never changes. On-screen numbers = narrated numbers with the same hedges («около», «почти», «≈», «примерно», «больше») and
«наш расчёт» / «оценка» / «ориентир» where SCRIPT says so; SCRIPT cue lines `>> {"big":…}` = the EXACT on-screen number + label.
Facts: `RESEARCH.md`, maths `calc/`, critics + fact-check `review/`.

Voice: fish.audio clone of the channel voice (`voices_free/make_clone_vo.py`), 42 paragraphs. Read-forms in `internet_off/vo_subs.json`
(«То́нги», «Ре́йтер», «Дело́йт», «вэ-вэ-пэ», «Кью-ар коды»; «крова́ть гре́ла и не дава́ла» — the first take said «кровать грело/давало», fixed
02.12 and re-checked with faster-whisper medium). vo_check: 39/42 OK, 3 «CHECK» flags = digit/hyphen artefacts («25-го», «кое -что», «6 до
11»), see `vo_clone/check.txt`.

## Chapters (film s → frame = round(s × 30))
| # | chapter (card) | start s | frame | length | TOTAL frames | builder |
|---|---|---|---|---|---|---|
| 0 | ХОЛОДНЫЙ СТАРТ | 0.00 | 0 | 53.13 s | 1594 | director — BUILT (`io_c0`) |
| 1 | 00:00 · ТИШИНА | 53.13 | 1594 | 59.20 s | 1776 | A (`io_c1`) |
| 2 | 07:00 · КАК ДОБРАТЬСЯ | 112.33 | 3370 | 56.36 s | 1691 | A (`io_c2`) |
| 3 | 09:00 · КАРТА НЕ ПРОХОДИТ | 168.69 | 5061 | 95.55 s | 2866 | A (`io_c3`) |
| 4 | 11:00 · АЭРОПОРТ И БОЛЬНИЦА | 264.24 | 7927 | 85.17 s | 2555 | A (`io_c4`) |
| 5 | 14:00 · ОБЛАКО УПАЛО | 349.41 | 10482 | 55.95 s | 1679 | B (`io_c5`) |
| 6 | 18:00 · ЧТО РАБОТАЕТ | 405.36 | 12161 | 96.85 s | 2905 | B (`io_c6`) |
| 7 | 22:00 · ЦЕНА ОДНИХ СУТОК | 502.21 | 15066 | 78.75 s | 2363 | B (`io_c7`) |
| 8 | 24:00 · СЕТЬ ВЕРНУЛАСЬ | 580.96 | 17429 | 50.41 s → end 631.37 (frame 18941) | 1512 | B (`io_c8`) |

Each chapter's voice starts 1.0 s after the chapter time (the card sits in that gap): FILM_FROM = chapter frame, TOTAL = next chapter's
frame − FILM_FROM (table). The previous chapter's last shot has `out: "flash"`. Card: `IoChapterCard number="N" title="00:00 · ТИШИНА"`
(`size={84}`; check the LAST frame) 1.0 s over the chapter's own world, blurred. The HUD clock JUMPS to the chapter time on the card (data
already in `clock.ts`); pass `hide` only for full-screen moments that need the corner.

**Music pauses (no voice, no numbers/text on screen, shots change every 2–3 s, the bed swells):**
- c1 end **105.18–112.33** («А утром проснутся остальные.» → card 07:00): night city → dawn; the HUD clock spins 00:40 → 07:00.
- c4 end **342.26–349.41** («А днём сломается то, чего вы обычно даже не видите.» → card 14:00): office glass, clouds, a data-centre roof;
  clock 11:40 → 14:00.
- c5 end **402.21–405.36** (short, `pause 1`): one held shot of something that «works as usual» (an antenna, a radio).
- c6 inside **426.97–432.53** (after «…вся страна слушала одно и то же.»): warm evening: a radio on a windowsill, street lamps, candle
  light; clock 18:40 → 20:00.

## 0. The film in one paragraph
For 24 hours the internet is gone in the whole country (light and calls still work). We walk the day hour by hour with the viewer's 500 ₽
and find the rule: **what must ASK someone far away breaks first** (terminal → bank, taxi → driver, bed → cloud); what asks no one just works
(radio, satellites, cash, paper, chalk, the antenna). Six worlds: **UI** (our 2D world: phone, terminal, links, icons, `IoBg`; grade `ui`),
**NIGHT** (sleeping city, night servers; `night`), **DAY** (streets, shops, airports, hospitals, schools; `day`), **SERVER** (racks, cables,
LEDs; `server`), **EVENING** (radio, lamps, candles; `evening`), **ISLAND** (Tonga, ocean, the cable ship; `island`). Colours ARE the argument
(`IO` in `lib/io/theme.ts`): **NET cyan** `IO.net` = anything that asks over the internet (lines, spinners) · **OFF red** `IO.off` = the line
broke / «нет связи» · **WORKS green** `IO.works` = works without asking · **CASH gold** `IO.cash` = YOUR 500 ₽ · lime `C.lime` = numbers only.
Recurring devices: (1) **HUD** clock + wallet in every chapter (wallet shakes at the taxi, glows at the ATM and the finale, shrinks at the
batteries — events already in `clock.ts`). (2) **AskLink** — c0 bed → data centre (built), c3 terminal → bank (snaps), c5 laptop → cloud
(snaps; documents go grey), c5 the bed returns («Помните кровати из начала?»), c6 Tonga → world: ONE line («одна нить») snaps, c8 FINALE: three
lines terminal → bank, taxi → driver, bed → cloud light up and break one by one, then the green «works» row (radio, satellite, cash, paper).
(3) **Our phone** — c1 spinner/«Нет подключения» + frozen feed + «Ты где?» not sent, c2 taxi app + map dot, c8 notification flood «100».
(4) **Our terminal** — c0 (built), c2 subscribe gag (terminal spinner next to our subscribe card), c3 the main scene.

## 1. Rules for every builder (owner's defect list, designed out from the start)
- **3D: none.** No ThreeCanvas, no `lib/bt/Earth`, no `lib/DepthPhoto`. 2.5D = `Depth25` (≤ 6 s per shot).
- **Subject on frame 0** of every shot: no empty/dark openings, no fades from black (lift dark clips with `Footage filter="brightness(…)"`
  like c0 0.01/0.03). Check stills at frame 0 AND the last frame of every shot.
- **No split-flap / random glyphs.** Numbers roll via `Counter`/`rollInt` (integers) or appear whole (`BigNumber`). Clock digits appear whole.
- **People**: faces only in passing, far or out of focus; hands, backs, silhouettes, crowds. Sleepers only as silhouettes. The courier,
  the Indian passenger, engineers: never a face in close-up, never captioned as a person.
- **No real UI**: no real app screens, no real error screen (c4 «синий экран»: OUR drawn error card, not the real one), no YouTube UI (our
  `SubscribeCard`), no airline boarding pass design (our drawn handwritten pass), no bank names.
- **No brands / logos / Latin**: company names stay unnamed on screen as in narration; airline liveries (`lib/bt/BrandBlur`), shop signs,
  server vendor logos (stock server clips often carry them — crop/blur). «Deloitte» never in big type: the 1–1,9 % label says «оценка
  консалтинговой компании, 2016 (ориентир)»; sources in Russian («Банк России», «Mediascope» → «Медиаскоп», «РТРС», «Всемирный банк»).
  NOTE: the SCRIPT `big` labels contain «Mediascope» and «Deloitte» in Latin — write them in Russian on screen.
- **No AI images or AI clips** (fetch.py / pximg.py refuse AI-tagged items; Pixabay «data center», «bedroom», «smart home», «hacker», «cyber»
  searches are full of AI/CG clips — refuse them by eye too; c0 rejected 380334/380332 (CG light streaks), 242599, 336811, 366771 (AI),
  316803/316804 (glossy, likely AI)). No hacker-in-hoodie clichés.
- **Medical** (c4): no patients' faces, no procedures, no blood: doctor's hands writing, empty corridors, a phone call.
- **Tonga** (c6): ocean, island aerials, a cable ship, the eruption plume from a distance (real/NASA PD satellite imagery is fine); no ruins
  close-up, no victims.
- **Stock max 2 uses in the film, different trims.** c0 uses Pixabay 729 (sleeper; its 7:00 alarm-clock END is reserved for c2 «Утро»),
  377880 (server racks), 336755 (night city aerial), 14906 (network cables), 10874 (airport hall silhouettes), 209456 (card tap at a flower
  stall — fetched, not used in c0, free for c3). Check `studio/footage.json` (`io/`).
- **Text**: ≥ 80 px from every edge, never overlapping, never under the HUD (top-right 1500–1840 × 80–320: keep text out of it or `hide`
  the HUD for that shot); main words/numbers ≥ 65 px (`Caption` default 72), captions ≥ 38 px. Long Cyrillic lines: check the LAST frame.
- **Number-heavy stretches** (c1 105 млн / 6+ часов; c3 28.04.2025 / ≈ 2 000 в секунду / ≈ 150 млрд ₽ / −55 %; c4 ≈ 8,5 млн / ≈ 7 000 рейсов /
  ≈ 500 млн $ / ≈ 137; c5 ≈ 15 часов; c6 20 каналов / 38 дней / ≈ 40 %; c7 1–1,9 % / 6–11 млрд ₽ / 40–80 млн / 150 млрд / ×2; c8 100): ≤ 12 s
  on one graphic, ≤ 2 numbers on screen at once, every number is an EVENT, back to footage within ≤ 8 s.
- Real plans 1–3 s (enumerations 0.8–1.2 s); graphic scenes 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row
  without a real shot between. Camera always drifts (`Footage` scale/pan, `Depth25`, slow pushes on 2D).
- **SFX** soft and sparse: `tools/io/mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice (do not bypass). Episode sounds
  (`tools/io/sfx_io_c0.py` = template): `chip`, `snap` (line breaks / ✕), `ok` (green ✓), `num`, `tick`s, server `hum`, `bed`s.
  NO SFX in the music pauses except the beds.
- Grades: wrap each shot in `<IoGrade look="ui|night|day|server|evening|island">`; type and plates in `top`; darken footage under text
  with `Darken` (a layer, never a CSS filter on `<Footage>`; Footage's own `filter` prop is fine for exposure).
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `IoChapterCard` 1.0 s → straight into the chapter's strongest shot.
- Finale: last image ≤ 1 s after «…продержится до полуночи.» (voice ends 630.79 s); the film ends at 631.37 (frame 18941); the HUD reads
  24:00 + 500 ₽ (glowing) on the last shot.

## 2. Set pieces (2D / 2.5D / footage — no 3D)
| # | Set piece | Where | Means |
|---|---|---|---|
| SP1 | **ТЕЛЕФОН МОЛЧИТ** — our phone: the feed scrolls and freezes, a spinner, «Нет подключения»; «Ты где?» → «не отправлено»; «105 млн» on «сто пять миллионов» | c1 54.1–68.4 | `Phone` + `FeedFrozen`/`Spinner`/`ChatScreen`, `BigNumber` |
| SP2 | **6+ ЧАСОВ** — a world line map of «серверы → мир»: lines go dark one by one; «6+ часов» (no company name, no logo) | c1 68.9–86.8 | `AskLink`s / own SVG world dots, `BigNumber` |
| SP3 | **КРЕПОСТЬ** — real data-centre gate/door/keycard + the joke «чтобы починить интернет, нужен интернет» as a loop: wrench icon → wifi ✕ | c1 87.3–102.3 | footage + `IconChip` |
| SP4 | **ТАКСИ И КАРТА** — our taxi app (car fades, «Нет связи»); delivery bag «?»; the map: blue dot on a blank grey field → fills in on «Скачали карту заранее?» | c2 113.3–149.4 | `TaxiScreen`, `MapScreen fixAt fillAt` |
| SP5 | **КОШЕЛЁК ДРОЖИТ** + **ПОДПИСКА** — hand hailing a taxi (real), the HUD wallet shakes (data in clock.ts); our `SubscribeCard` next to our terminal spinner, the HUD clock FREEZES (data in clock.ts) | c2 150.0–166.5 | footage + `SubscribeCard pressAt`, `PayTerminal` |
| SP6 | **ТЕРМИНАЛ СПРАШИВАЕТ БАНК** — card tap → «Связь с банком…» → «НЕТ СВЯЗИ С БАНКОМ»; then `AskLink` terminal → bank snaps; the chip on the card: «только небольшие суммы» | c3 185.4–243.4 | `PayTerminal tapAt thinkAt failAt`, `AskLink breakAt` |
| SP7 | **2 000 В СЕКУНДУ** — card taps as dots filling a grid, one second ticker; «≈ 2 000 в секунду», then «≈ 150 млрд ₽ за сутки» (two events, never together with −55 %) | c3 200.4–210.3 | `DotGrid` + `BigNumber` |
| SP8 | **−55 %** — Spain 28.04.2025: a bar halves; QR + transfer screens greyed out before it | c3 210.8–243.4 | `Bars`, our QR/transfer cards (Icon qr) |
| SP9 | **БАНКОМАТ** — `PayTerminal atm` «БАНКОМАТ НЕ РАБОТАЕТ»; the HUD wallet glows on «самые важные деньги» (data in clock.ts) | c3 244.0–262.1 | `PayTerminal atm`, HUD |
| SP10 | **8,5 МЛН** — our drawn error card multiplies across a grid of screens; «≈ 8,5 млн компьютеров» | c4 265.2–284.4 | own 2D (`lib/io/a/`) |
| SP11 | **РУКОПИСНЫЙ ПОСАДОЧНЫЙ** — our drawn handwritten boarding pass (no airline), «≈ 7 000 рейсов» → «≈ 500 млн $ (≈ 40 млрд ₽)» | c4 284.9–312.8 | own 2D + `BigNumber` |
| SP12 | **КЛИНИКА** — corridor/hands writing (no patients), «≈ 137 плановых операций»; «скорую вызывают звонком» → landline chip ✓ | c4 313.4–338.3 | footage + `IconChip ok` |
| SP13 | **ОБЛАКО** — laptop → cloud `AskLink`, snaps, our document icons go grey; «≈ 15 часов»; THE BED RETURNS (c0 callback, same bed chip) «застряло полусидя» | c5 350.4–391.6 | `AskLink`, `BigNumber`, c0 `Bed` layout |
| SP14 | **МЕЛ НЕ ПРОСИТ** — chalkboard (real) chalk chip ✓ vs diary/homework chip ✕ | c5 392.1–398.6 | footage + chips |
| SP15 | **РАДИО** — portable radios (real), people around a radio (far), green ✓ radio chip; batteries → HUD wallet shrinks (data in clock.ts) | c6 406.4–440.3 | footage + HUD |
| SP16 | **ЧТО РАБОТАЕТ** — the green row: antenna «20 каналов», cash, paper map, landline ✓ (router-landline ✕) | c6 440.9–456.6 | `IconRow ok/gone` |
| SP17 | **ОДНА НИТЬ** — Tonga: ocean/island (real), our map line island → world snaps; «38 дней»; «≈ 40 %» remittances | c6 457.1–500.1 | footage + `AskLink` + `BigNumber` |
| SP18 | **ЦЕНА СУТОК** — «1–1,9 % дневного ВВП (оценка 2016, ориентир)» → «6–11 млрд ₽ (наш расчёт)» → city: «40–80 млн ₽» | c7 503.2–546.7 | `BigNumber`, `Bars` |
| SP19 | **НЕ ПРОПАДУТ, А ОТЛОЖАТСЯ** — the 150 млрд bar slides to «завтра»; «×2 наличных на следующий день»; then what is LOST: flight, trip, fresh bread, the courier from 07:00 (callback to c2) | c7 547.3–578.8 | `Bars`, footage |
| SP20 | **100 СООБЩЕНИЙ** — clock hits 24:00, our phone buzzes, `NotifyFlood` to 100 | c8 582.0–587.3 | `Phone buzz` + `NotifyFlood` |
| SP21 | **ПРАВИЛО** — three `AskLink`s (terminal → bank, taxi → driver, bed → cloud) light up and snap on the three sentences; then the WORKS row (radio, satellite, cash, paper) ticks green | c8 587.9–607.4 | `AskLink` ×3 + `IconRow ok` |
| SP22 | **ФИНАЛ** — envelope with cash / a paper with numbers (real); last shot: the wallet big again (c0 `Wallet` layout) glowing + clock 24:00; «Сколько наличных у вас?» | c8 607.9–631.4 | footage + c0 layout |

## 3. The built cold open (`io_c0`, 0.00–53.13, 1594 frames)
| shot | frames | film s | narration | picture |
|---|---|---|---|---|
| 0.01 sleeper | 0–156 | 0.00–5.20 | «Осенью двадцать пятого года некоторые американцы проснулись в кроватях,» | real: sleeper in the dark (729, lifted); «ОСЕНЬ 2025 · США», tag «КРОВАТИ С ИНТЕРНЕТОМ» |
| 0.02 bed | 156–407 | 5.20–13.57 | «которые перестали их слушаться. … застряли полусидя. … грела и не давала себя выключить.» | 2D: bed chip → NET line → data centre (packets run); «КРОВАТЬ ПЕРЕСТАЛА СЛУШАТЬСЯ», tags «ЗАСТРЯЛИ ПОЛУСИДЯ», «ГРЕЕТ И НЕ ВЫКЛЮЧАЕТСЯ» |
| 0.03 servers | 407–528 | 13.57–17.60 | «А сломалось всё в дата-центре, далеко от их спален.» | real: server racks (377880, lifted); «СЛОМАЛОСЬ В ДАТА-ЦЕНТРЕ», tag «ДАЛЕКО ОТ СПАЛЕН» |
| 0.04 country | 528–757 | 17.60–25.23 | «Теперь представьте: интернет пропал во всей стране. Почему, неважно: авария, ошибка, стихия.» | real: night city aerial (336755); kicker «МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ», «ИНТЕРНЕТ ПРОПАЛ ВО ВСЕЙ СТРАНЕ», 3 tags on the 3 words |
| 0.05 day24 | 757–923 | 25.23–30.77 | «Не на минуту, а ровно на сутки. Свет есть. Звонки и эсэмэски проходят.» | 2D: «НЕ 1 МИНУТА» struck → «24 часа» (допущение: свет и звонки есть); ✓ chips СВЕТ / ЗВОНКИ / СМС; **HUD clock appears 00:00** on «сутки» |
| 0.06 silent | 923–1012 | 30.77–33.73 | «А всё, что идёт через интернет, молчит.» | real: network cables (14906); wifi chip struck red, «ВСЁ ЧЕРЕЗ ИНТЕРНЕТ МОЛЧИТ» |
| 0.07 wallet | 1012–1170 | 33.73–39.00 | «У вас в кошельке пятьсот рублей наличными. На них вам жить до полуночи.» | 2D: the wallet «500 ₽» big, glows on «пятьсот»; «НАЛИЧНЫМИ · УСЛОВИЕ ЭКСПЕРИМЕНТА», «ЖИТЬ ДО ПОЛУНОЧИ»; it flies into the HUD |
| 0.08 airport | 1170–1362 | 39.00–45.40 | «И это не фантастика: однажды в аэропортах посадочные талоны уже выписывали от руки.» | real: airport hall silhouettes (10874); ticket + pen chips; «ЭТО НЕ ФАНТАСТИКА» / «ПОСАДОЧНЫЕ ТАЛОНЫ — ОТ РУКИ» |
| 0.09 question | 1362–1530 | 45.40–51.00 | «Так что сломается первым? И почему самые большие деньги в этот день не пропадут?» | 2D: our terminal thinking → «НЕТ СВЯЗИ С БАНКОМ»; «ЧТО СЛОМАЕТСЯ ПЕРВЫМ?», «ПОЧЕМУ БОЛЬШИЕ ДЕНЬГИ НЕ ПРОПАДУТ?» |
| 0.10 title | 1530–1594 | 51.00–53.13 | (no voice) | title «ИНТЕРНЕТ ВЫКЛЮЧИЛИ / НА СУТКИ. / ЧТО СЛОМАЕТСЯ ПЕРВЫМ?» over a struck wifi, HUD hidden → П2 flash |

## 4. Chapters 1–8, paragraph by paragraph (film s = exact clip spans from segments.json; SCRIPT `big`/`note`/`b` cues)
Builders split each paragraph into shots on pauses/words; real 1–3 s, graphics 4–10 s.

### 1 · 00:00 · ТИШИНА (A, 53.13–112.33)
- 54.13–68.37 «Полночь. Лента замирает, сообщение не уходит. Большинство спит. Но … сто пять миллионов человек. Утром все они … к телефону.»
  → SP1. big «105 млн» / «в интернете, 86 % россиян 12+, Медиаскоп, окт. 2025». Real: sleeping city aerial (not 336755 again in the same
  trim), phones in hands (backs).
- 68.91–86.78 «Первыми беду заметят те, кто должен её чинить. Осенью двадцать первого года самая большая соцсеть мира пропала больше чем на
  шесть часов. Одна ошибочная команда … инструменты, которыми инженеры чинят всё удалённо.» → SP2. big «6+ часов» / «крупнейшая соцсеть
  офлайн, 04.10.2021». No logo. Real: server corridor, cables, engineer from behind.
- 87.33–102.32 «Пришлось ехать в дата-центры лично. А это почти крепости: охрана, пропуска, железные двери. … чтобы починить интернет,
  иногда нужен интернет.» → SP3. Real: a gate/keycard door/night highway. The last line = a beat (chip loop).
- 102.88–105.18 «А утром проснутся остальные.» → then MUSIC PAUSE 105.18–112.33 (dawn timelapse/empty street/sunrise, no text; clock spins).

### 2 · 07:00 · КАК ДОБРАТЬСЯ (A, 112.33–168.69)
- 113.33–131.93 «Утро. Вы открываете приложение такси. Пусто. … Завтрак с доставкой тоже не приедет … курьер … сегодня не получит ни одного.
  Мы к нему ещё вернёмся.» → SP4 (taxi), delivery bag chip «?». Open on the 729 END (the 7:00 alarm clock, other trim). Courier: stock,
  no face close-up — mark it: c7 calls back to him.
- 132.47–149.40 «Зато навигатор не совсем ослеп. Спутники … Синяя точка найдётся … вокруг вас ничего нет. Скачали карту заранее? Вам
  повезло.» → SP4 (`MapScreen`: dot fixes on «найдётся», fills on «Скачали карту заранее?»). Satellite chip ✓ green.
- 149.95–160.27 «Такси можно поймать рукой … платить, скорее всего, придётся наличными. А у вас пятьсот рублей на весь день. Ехать или идти
  пешком?» → SP5: real hand hailing (no faces), the HUD wallet shakes at 156.28 and 158.46 (already in clock.ts).
- 160.82–166.54 «Кстати, кнопка «Подписаться» тоже работает только через интернет. Нажмите, пока он есть.» → SP5 subscribe gag
  (`SubscribeCard pressAt` on «Нажмите» 164.78), our terminal spinner beside it; the HUD clock is frozen here (clock.ts).

### 3 · 09:00 · КАРТА НЕ ПРОХОДИТ (A, 168.69–264.24)
- 169.69–184.89 Spain/Portugal 28.04.2025, taxis without cash (Reuters, unnamed on screen or «агентство Рейтер» in Russian).
  big «28.04.2025» / «Испания и Португалия без света и связи». Real: a Spanish street/taxi rank, no legible signs.
- 185.44–199.81 «Вы в магазине. Прикладываете карту. Терминал думает и пишет: нет связи. …» → SP6 (209456 card tap is in `footage/io`).
  Small label «допущение эксперимента».
- 200.36–210.26 → SP7: «≈ 2 000 в секунду» / «оплат картой в России, наш расчёт по данным ЦБ, II кв. 2026»; then «≈ 150 млрд ₽ за сутки».
- 210.81–216.40 «И это только карты. Кью-ар коды и переводы … тоже встанут.» → our QR + transfer cards greyed out (SP8 start).
- 216.95–243.41 «Почему терминал сдаётся? … спрашивает банк … Без связи спросить некого. Чип … на небольшие суммы. … меньше половины обычного …
  пропал ещё и свет» → SP6 `AskLink` terminal → bank snaps on «спросить некого»; SP8 «−55 %» / «оплат картой, Испания, 28.04.2025 (без
  света и связи)».
- 243.96–262.09 «А сами банки в Испании выдержали. Сломалось последнее звено … Банкомат … ваши пятьсот рублей теперь самые важные деньги
  этого дня.» → SP9; HUD wallet glow at 258.40 (clock.ts).

### 4 · 11:00 · АЭРОПОРТ И БОЛЬНИЦА (A, 264.24–349.41)
- 265.24–284.39 July 2024 faulty update, «≈ 8,5 млн» / «компьютеров, оценка, 19.07.2024» → SP10 (OUR error card, no company).
- 284.94–312.84 handwritten boarding passes, «мой первый рукописный посадочный» (Indian passenger: no photo of him, our drawn pass),
  «≈ 7 000 рейсов» / «отменено за 5 дней»; «≈ 500 млн $ (≈ 40 млрд ₽ по курсу 01.12.2026)» as a second event → SP11. No airline names.
- 313.39–323.63 German university clinic «≈ 137» / «плановых операций отменено за день, Германия»; emergencies admitted → SP12.
- 324.18–338.26 «Электронные медкарты, запись к врачу, рецепты споткнутся и у нас. … запишет всё ручкой. А скорую … обычным звонком.» →
  doctor's hands with a pen (real), pen chip ✓, landline chip ✓.
- 338.81–342.26 «А днём сломается то, чего вы обычно даже не видите.» → MUSIC PAUSE 342.26–349.41 (glass towers, clouds, data-centre roof;
  clock spins 11:40 → 14:00). Last shot `out:"flash"`.

### 5 · 14:00 · ОБЛАКО УПАЛО (B, 349.41–405.36)
- 350.41–361.49 «Почта, документы, рабочие чаты живут … в чужих дата-центрах. Это и есть облако. …» → SP13: laptop → cloud line snaps,
  doc icons grey.
- 362.03–383.27 «Помните кровати из начала? В октябре двадцать пятого … один регион в Америке … почти пятнадцать часов … И кровати …» →
  big «≈ 15 часов» / «сбой облака с последствиями, 20.10.2025»; reuse the c0 `Bed` layout (callback), the line snaps this time.
- 383.82–391.55 «Потом фирма научила кровати слушаться и без облака. Но в тот день будущее наступило. И застряло полусидя.» → the joke:
  bed chip with a green ✓ (no cloud), then «ЗАСТРЯЛО ПОЛУСИДЯ» beat.
- 392.10–398.63 school → SP14.
- 399.18–402.21 «Но кое-что в этот день будет работать как обычно.» → short pause 402.21–405.36 (one held shot; last shot flash).

### 6 · 18:00 · ЧТО РАБОТАЕТ (B, 405.36–502.21)
- 406.36–426.97 radio in Spain → SP15 (radios, people around a radio far, car radio; no faces close).
- MUSIC PAUSE 426.97–432.53 (warm evening, no text; clock 18:40 → 20:00).
- 432.53–440.31 «Старый приёмник сегодня ценнее телефона. Только батарейки … из тех самых пятисот рублей.» → batteries (real), the HUD
  wallet shrinks at 439.16 (clock.ts), no price on screen.
- 440.86–456.56 → SP16: «20 каналов» / «бесплатное эфирное ТВ (РТРС)»; cash ✓, paper map ✓, landline ✓, router-landline ✕.
- 457.11–479.63 Tonga 2022 → SP17: «38 дней» / «Тонга без полного интернета, 2022». Eruption only from far/satellite.
- 480.18–500.06 remittances «≈ 40 %» / «переводы из-за границы к ВВП Тонги, Всемирный банк, 2022–2024»; «одна нить» = the line snaps.

### 7 · 22:00 · ЦЕНА ОДНИХ СУТОК (B, 502.21–580.96)
- 503.21–531.97 → SP18 «1–1,9 %» / «дневного ВВП за сутки без интернета, оценка консалтинговой компании, 2016 (ориентир)» (no «Deloitte»).
- 532.52–546.70 «6–11 млрд ₽» / «потери ВВП за сутки, наш расчёт»; then «40–80 млн ₽» for a city of a million (second event).
- 547.25–563.71 → SP19 «×2» / «снятие наличных на следующий день, Испания, 29.04.2025».
- 564.26–578.81 «Пропадёт то, что нельзя перенести: рейс, поездка, свежие продукты. … Как тот курьер из семи утра.» → icons plane/ticket/
  bread (use `bag`), the courier callback (c2 clip, other trim). Last shot flash.

### 8 · 24:00 · СЕТЬ ВЕРНУЛАСЬ (B, 580.96–631.37)
- 581.96–587.32 → SP20 (`NotifyFlood count={100}`).
- 587.86–607.37 → SP21 the rule (three lines snap, then the green row).
- 607.93–622.19 «Экономисты Банка Испании … держите дома немного наличных. … бумажку с главными номерами. Попробуйте … вспомнить наизусть
  хоть один» → real: envelope with cash in a drawer, a notebook with numbers (no legible real numbers).
- 622.74–630.79 «Сколько наличных у вас в кошельке прямо сейчас? Напишите цифру в комментариях. …» → SP22: the big wallet (glow at 624.26
  via clock.ts), clock 24:00; last image ≤ 1 s after 630.79; film ends 631.37.

## 5. Kit (`src/lib/io/`, director's; extend with OPTIONAL props only, or copy into `lib/io/a|b/`)
- `theme.ts` — palette `IO` (net, off, works, cash, radio, screen*, plate*), `TYPE`, `kf`, `clamp`, `rng`.
- `Grade.tsx` — `IoGrade look="ui|night|day|server|evening|island"`, `IoBg` (dot grid), `Darken` (from nd).
- `Hud.tsx` + `clock.ts` — `IoHud filmFrom hide` (mount once per chapter, see `chapters/io_c0/index.tsx`), `DayClock`, `Wallet`, `hhmm`.
  `clock.ts` holds the WHOLE film's clock keys and wallet events (director). If your cuts move a beat, tell the director/editor; do not
  edit clock.ts in parallel (both builders read it).
- `Phone.tsx` — `Phone` (x, y, h, tilt, at, buzz, glow) + screens `Spinner failAt`, `NoNet`, `FeedFrozen freezeAt spinAt`, `ChatScreen failAt`,
  `TaxiScreen fadeAt failAt`, `MapScreen fixAt fillAt`, `NotifyFlood at count dur`; `SubscribeCard x y at pressAt scale`.
- `Terminal.tsx` — `PayTerminal` (tapAt → thinkAt → failAt | okAt; `atm`, `failText`, `amount`).
- `Links.tsx` — `AskLink` (from, to, a, b, la, lb, at, breakAt, size, curve).
- `Icons.tsx` — `Icon`/`IconChip` (`gone` red ✕, `ok` green ✓)/`IconRow`: wifi, phone, card, terminal, bank, atm, cash, taxi, car, bag,
  courier, satellite, map, pin, plane, ticket, hospital, pen, laptop, cloud, server, bed, school, chalk, radio, battery, tv, antenna, landline,
  router, cable, island, wave, clock, moon, sun, lock, bubble, qr, check, cross, person, globe, wallet, bell, bulb.
- `DotGrid.tsx`, `Money.tsx` (`Bars`, `PriceTag`, `Stamp`), `Depth25.tsx`.
- `Type.tsx` — `Kicker`, `Strike`, `Caption` (NET accent; pass `hlColor`), `Counter`, `BigNumber`, `ClockPlate`, `Tag`, `Leader`, `rollInt`,
  `thin`, `CitationCard`, `Plate`, `IoChapterCard`, `OutlineText`.
Look-dev board: composition `IO-Kit` (`src/io/KitTest.tsx`).

## 6. Footage
Pixabay (env key, never printed), Coverr (proxy key), Wikimedia Commons PD/CC with credit, NASA (PD) via `tools/io/fetch.py`
(`px` / `cv` / `url` → `public/footage/io/<name>.mp4` + `footage.json`, refuses AI-tagged clips). Names `cN_<what>`. Raw → `raw/io/`, delete
right after prep (literal path). Searches that worked for c0: «server room», «network», «city night aerial», «airport waiting».

## 7. Audio
- Voice: `internet_off/vo_clone/vo.mp3` (631.37 s, −16 LUFS, never changed).
- Music: `internet_off/music_full.wav` (gitignored) from `tools/io/music_bed.py` — Mixkit (Stock Music Free License, owner approved; sources in
  `internet_off/music_src/`): «Sonor #2» 570 (ambient) 0–112.3 → «Deep Urban» 623 (house) 107.3–264.2 → «Autofahren» 770 (deep house, −2 dB)
  259.2–405.4 → «Sonor #2» again (src 118–225) 400.4–507.2 for the quiet 18:00 part → «Deep Urban» ending 497.2–end (its natural fade pinned
  to the film end). 5 s crossfades end on the cards 112.33 / 264.24 / 405.36 / 502.21; +3 dB swells in the four music pauses; thin spots lifted.
  `tools/io/mix_audio.py` ducks it under the voice (cold open: bed ≈ 19.5 dB under the voice during speech).
- SFX: `tools/io/sfx_io_cN.py` like `sfx_io_c0.py`; `mix_audio.py` keeps SFX ≥ 18 dB under the voice, −14 LUFS per chapter.

## 8. Render
`tools/io/render_io.sh io_cN` (chunked, resumable; `BUNDLE=` reuses a bundle; `CONC=2`, `nice -n 10`, one worker per builder). Output
`ru_geo/studio/out/episodes/internet_off/io_cN.mp4`. Bundle: `node tools/io/bundle_io_lowdisk.mjs out/.bundle_io_a` (B: `_b`).
