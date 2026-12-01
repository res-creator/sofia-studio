# SCENE PLAN: «Наследников нет. Кому достанутся квартира и кот?» (director pass, 01.12.2026)

Builders' working document. Binding: **owner's decision 30.11** (`ru_geo/HANDOFF_MYSL.md`, last section): **ZERO 3D** (no ThreeCanvas;
`lib/DepthPhoto` renders BLACK in this headless Chromium anyway). Everything is real Japan footage, **2.5D via `lib/nh/Depth25`** (real photo →
`tools/depth.py` → `tools/nh/layers.py` → CSS layers), maps (`JapanMap`, our own outline) and fast 2D graphics, above all the episode's
signature devices: the **FAMILY TREE / QUEUE LADDER**, the **ESTATE PATH**, **yen → ruble tags**, the **KEY · FLAT/MONEY · CAT · GRAVE icons**
and paper **citation cards**. No character, no figurine: the viewer is «вы». **Elderly people only from behind / far / hands.**
Tone: calm, warm, unhurried. **No bodies, no gore, no hospital beds, no ambulances, no police tape, no suicide imagery, no coffins.**
Kodokushi is shown only through absence: a full mailbox, a silent phone, a dark window, a closed door, evening light.
Bar for the whole film = the built cold open `ru_geo/studio/out/episodes/no_heirs/nh_c0.mp4` (source `studio/src/chapters/nh_c0/`,
contact sheet `no_heirs/review/nh_c0_contact.jpg`). Visual rules otherwise as `ru_geo/docs/VISUAL_STANDARD.md` (type, pacing, П2 flash, no clichés).

Times are FILM seconds (= `vo_clone/vo.mp3` seconds, **606.19 s**, 30 fps → **18 186 frames**). Cut on real pauses: `no_heirs/pauses.txt`
(silencedetect −38 dB / 0.18 s) and word starts `no_heirs/words.json` ([start, end, word], faster-whisper small, ±0.1 s; numbers come out as
digits; after a long silence the first word can be missing or ~0.5 s early, trust the pause end; «кот» is sometimes heard as «код»).
Sentence times below come from `film.json` captions (estimates, ± 0.3–0.5 s): **re-check every cut in words.json/pauses.txt**. `env.json` =
voice loudness per frame. Narration never changes. On-screen numbers = narrated numbers with the same hedges («около», «почти», «больше»,
«≈») and «наш расчёт» where SCRIPT says so. Facts: `RESEARCH.md`, `SCRIPT.md` cue lines `>> {"big":…}` (= the EXACT on-screen number +
its source line for the citation card), maths `calc/calc_out.txt`, critics + fact-check `review/`.

**FY2025 check (01.12.2026):** Japan has NOT yet published the FY2025 (令和7年度) treasury figure for heirless estates (last year's FY2024
¥129.16 bn came out 03.12.2025 via NHK; searched NHK/Bloomberg/Supreme Court/Japanese press). Script stays on FY2024 ¥129 bn; CBR rate
stays 51,6337 ₽ / 100 ¥ (28.11.2026). If the figure appears before upload, only c0 0.07/0.08 + c1 bars change (director decides).

## Chapters (film s → frame)
| # | chapter | start s | frame | length | TOTAL frames | builder |
|---|---|---|---|---|---|---|
| 0 | ХОЛОДНЫЙ СТАРТ | 0.00 | 0 | 58.87 s | 1766 | director — BUILT (`nh_c0`) |
| 1 | РЕКОРД КАЗНЫ | 58.87 | 1766 | 50.23 s | 1507 | A (`nh_c1`) |
| 2 | КТО ВАМ РОДНЯ | 109.10 | 3273 | 72.59 s | 2178 | A (`nh_c2`) |
| 3 | КОГДА НИКТО НЕ ПОЗВОНИЛ | 181.69 | 5451 | 60.82 s | 1824 | A (`nh_c3`) |
| 4 | ДОРОГА В КАЗНУ | 242.51 | 7275 | 98.06 s | 2942 | A (`nh_c4`) |
| 5 | КОТ И МОГИЛА | 340.57 | 10217 | 70.24 s | 2107 | B (`nh_c5`) |
| 6 | ЯПОНСКИЙ ОТВЕТ | 410.81 | 12324 | 72.12 s | 2164 | B (`nh_c6`) |
| 7 | А КАК В РОССИИ | 482.93 | 14488 | 65.77 s | 1973 | B (`nh_c7`) |
| 8 | ФИНАЛ | 548.70 | 16461 | 57.49 s → end 606.19 (frame 18186) | 1725 | B (`nh_c8`) |

Each chapter's voice starts ~1.0 s after the chapter time (the card sits in that gap): FILM_FROM = round(start × 30), TOTAL = next chapter's
frame − FILM_FROM (table). The previous chapter's last shot has `out: "flash"`. Card titles: «КОГДА НИКТО НЕ ПОЗВОНИЛ» needs `size={84}`
(or two lines), «РЕКОРД КАЗНЫ», «КТО ВАМ РОДНЯ», «ДОРОГА В КАЗНУ», «ЯПОНСКИЙ ОТВЕТ», «А КАК В РОССИИ» `size={96}`; check the LAST frame.

**Two MUSIC PAUSES (no voice; music carries them; `music_full.wav` swells +2.5 dB there):**
- **230.31–236.86** (end of ch.3, after «…берёт на себя местная власть.»): 6.5 s, window lights at dusk, an evening street (rain if possible),
  an empty bench; a shot every 2–3 s; **no faces, no numbers, no captions**.
- **549.70–554.70** (ФИНАЛ, right after the card): 5 s, keys on a table in evening light, a window at dusk, the cat asleep; every 2–3 s; no text.

## 0. The film in one paragraph
A calm film about **what happens to a life's things when there is nobody to pass them to**. Five worlds: **DUSK** (real Japan at blue hour:
quiet residential streets, apartment blocks with windows lighting up, akiya, rural roads; grade `dusk`), **HOME** (keys, a table, a window,
the cat; warm lamp; grade `home`), **PAPER** (documents, court notices, stamps, envelopes, hands; grade `paper`), **TREE** (the signature 2D world
on warm graphite `NhBg`: family tree, queue ladders, estate path, counters, map; grade `tree`) and **TEMPLE** (graves without readable names,
incense, temple gardens, columbaria; muted green; grade `temple`). Colours ARE the argument: KIN amber `NH.kin` (a living heir / your things) ·
CUT crimson `NH.cut` (the branch the law cuts, ✕) · TREASURY steel blue `NH.treasury` (казна, the last addressee) · JP vermilion `NH.jp`
(Japanese tree, ¥) · RU blue `NH.ru` (Russian tree) · NEAR green `NH.near` (the neighbour who «был рядом») · rubles gold `NH.rub`. Lime
`C.lime` = numbers only. Recurring devices: (1) **THE ROW «КЛЮЧИ · ДЕНЬГИ · КОТ · МОГИЛА»** (`Inventory`/`IconChip`): built in c0, flies
into КАЗНА (c0), returns per chapter (c4 money/house, c5 cat + grave, c8 the full row again before the comment question); (2) **THE TREE** (`FamilyTree`, `JP_TREE`, `QueueLadder`): c0 relatives
vanish; c0 JP vs RU ladders; c2 the Japanese tree drawn line by line and cut at cousins; c7 the Russian ladder to 7; c7 both side by side;
(3) **THE ESTATE PATH** (`EstatePath`): c0 tease («ДОЛГИЙ ПУТЬ»), c4 the full road (суд → управляющий → объявление ≥ 6 мес → долги →
3 мес «был рядом» → казна), c7 Russian short road (выморочное → муниципалитет / РФ); (4) **YEN → RUBLE TAGS** (`YenRubTag`): c0 ¥129 млрд →
≈ 67 млрд ₽, c1 ≈ 183 млн ₽ в сутки, c4 ¥200 000 → ≈ 103 000 ₽ — always «если пересчитать по курсу ЦБ…», one rate for the whole film.

## 1. Rules for every builder (owner's defect list, designed out from the start)
- **3D: none.** No ThreeCanvas, no `lib/DepthPhoto`. 2.5D = `Depth25` (real photo layers, ≤ 6 s per shot).
- **Subject on frame 0** of every shot: no empty/dark openings, no fades from black (graphics that "arrive" must already be partly on
  screen at frame 0 or the shot opens on footage). Check stills at frame 0 AND the last frame of every shot.
- **No split-flap / random glyphs.** Numbers roll via `Counter`/`rollInt` (integers) or appear whole (`BigNumber`, `YenRubTag`).
- **People**: elderly ONLY from behind, far, or hands; anyone else from behind / far / hands / anonymous crowd; a visible face only in passing
  and NEVER captioned or treated as a character. **No AI images or AI clips** (fetch.py / pximg.py refuse AI-tagged items; Pixabay has many
  AI «japan street» clips — tags «ai generated», anime/lofi looks: never).
- **Graves / temples**: no readable names or family names on stones (far shots, defocus, or `lib/bt/BrandBlur`); no funerals in progress, no
  urns being handled close-up, no Buddhist ceremonies with identifiable people. Columbarium = rows of small doors from a distance.
- **Kodokushi**: absence only (see above). No «cleaning crew» footage, no hazmat suits, no stains, no police.
- **No brands / logos / readable shop names**: no bank logos, no court seals readable as a real document, no app UIs, no TV/news footage, no
  political figures (the Diet building as architecture is fine, never a session with faces). Real institutions go on a `CitationCard`/`Tag`.
- **Stock max 2 uses in the film, different trims** (a blurred card bg counts). c0 uses (×1 each): Pixabay video 142391 (cat at dark window,
  2.0–3.5 s), 46230 (white cat looks up, 1.5–4.8 s), 352850 (teal residential street, slowed 0.64, whole), 352852 (warm street, 1.0–3.5 s),
  243075 (Tokyo sunset aerial, 4.0–9.6 s), 224223 (apartment blocks at dusk: 1.0–3.4 s AND 12.0–14.5 s — **used twice already, do not reuse**);
  Pixabay photos 791641 (keys, brand text blurred) and 7387445 (Koyasan graves, 2.5D). Check `studio/footage.json` (`nh/` records) before fetching.
- **Text**: ≥ 80 px from every edge, never overlapping other text; main words/numbers ≥ 65 px (`Caption` default 72), captions ≥ 38 px.
  Long Cyrillic lines: check the LAST frame. `QueueLadder` rows clip their label if `w` is too small (JP needs w ≥ 850).
- **Number-heavy stretches** (c1 33,6 / 101,6 / 129,2 / 183 млн ₽ / 0,1 %; c2 2,86 → 4,48 млн; c3 76 941 / 76,6 % / ≈ 29 %; c4 7 640 /
  ≥ 6 мес / 3 мес / 9 млн / 13,8 % / 3,86 млн / ≈ 103 000 ₽ / 3 231; c5 7 из 10 / 191 212 / 524 в день; c6 100 000+ / к 2028): ≤ 12 s on
  one graphic, ≤ 2 numbers on screen at once, every number is an EVENT (bar grows, tag lands, counter rolls, pin lights), back to footage
  within ≤ 8 s.
- Real plans 1–3 s (enumerations 0.8–1.2 s); graphic scenes 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row
  without a real shot between (one continuous scene is fine). Camera always drifts (`Footage` scale/pan, slow push on graphics, `Depth25`).
- **SFX** soft and sparse: `tools/nh/mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice (do not bypass). Episode sounds
  (`tools/nh/sfx_nh_c0.py`): `chip` (soft wooden tick), `jingle` (faint keys), `breath` (a relative leaves the tree), `coin`, `paper`, beds.
  Nothing harsh in ch.3 (only room tone, distant street, a clock tick at most).
- Grades: wrap each shot in `<NhGrade look="dusk|home|paper|tree|temple">`; type and plates in `top`; darken footage under text with
  `Darken` (a layer, never a CSS filter on `<Footage>`).
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `NhChapterCard` 1.0 s (number + title over the chapter's own world,
  blurred) → straight into the chapter's strongest shot.
- Finale: last image ≤ 1 s after «…Напишите одно слово.» (word ends ≈ 605.6 s); the film ends at 606.19.

## 2. Set pieces (12; ALL 2D / 2.5D / footage — no 3D)
| # | Set piece | Where | Means |
|---|---|---|---|
| SP1 | **РЯД «КЛЮЧИ · ДЕНЬГИ · КОТ · МОГИЛА»** — icon chips land on the words; fly into КАЗНА | c0 (built), c4 (money → treasury, house → «снести»), c5 (cat, grave), c8 (whole row, finale) | `Inventory`, `IconChip` (`lib/nh/Icons.tsx`) |
| SP2 | **ДЕРЕВО «ВЫ»** — your family around ВЫ; relatives vanish (✕) | c0 (built), c2 (JP tree grows line by line, cousins cut), c3 (the tree empties again, «никто не звонит») | `FamilyTree`, `JP_TREE` (`lib/nh/Tree.tsx`) |
| SP3 | **ЛЕСТНИЦЫ ОЧЕРЕДЕЙ** — Japan (супруг + 3 lines, cut) vs Russia (7 очередей to пасынки) | c0 (built), c7 (full Russian ladder, then both side by side «обрывается на племянниках / доходит до мачехи») | `QueueLadder`, `JP_QUEUES`, `RU_QUEUES` |
| SP4 | **КАЗНА РАСТЁТ** — bars FY2013 33,6 → FY2023 101,6 → FY2024 129,2 млрд ¥ («почти вчетверо»), then «в сутки ≈ 183 млн ₽» as a day-clock that fills, then 0,1 % of the budget as one lit cell in a 1 000-cell grid | c1 | `Bars` (lib/as/Money, read-only) or copy into `lib/nh/a/`, `YenRubTag`, 2D grid |
| SP5 | **ПОЧЕМУ** — three causes as three plates over footage: ЖИВУТ ДОЛГО · ДЕТЕЙ МАЛО · НЕ ВСТУПАЮТ В БРАК, + «отказываются от наследства» (boxes of papers) | c1 82.8–101 | `Kicker`/`Plate` over footage |
| SP6 | **2,86 → 4,48 МЛН** — Japan map (`JapanMap`) filling with soft dots (each dot = 10 000 people), counter rolls 2 860 000 → 4 480 000 (or `BigNumber` pair) | c2 152–174 | `JapanMap` + 2D dots |
| SP7 | **ОКНА** — 76 941: a façade of windows (real footage) where windows go dark one by one / a 2D grid of lit windows; «≈ 29 % — больше недели» as 3 of 10 windows with a full mailbox icon; NO bodies | c3 | footage + 2D window grid |
| SP8 | **ДОРОГА В КАЗНУ** — the full estate path with month ticks (≥ 6 мес), the NEAR green branch «3 месяца» splitting off to the neighbour, and the end station КАЗНА | c4 243–300 | `EstatePath` |
| SP9 | **ПУСТЫЕ ДОМА** — akiya / shuttered village (real), «каждое 7-е жильё» as 7 houses with one dark; ¥200 000 → ≈ 103 000 ₽ tag after «снести за свой счёт» | c4 300–340 | footage + `IconChip` row + `YenRubTag` |
| SP10 | **КОТ И МОГИЛА** — 7 из 10 (10 cat icons, 7 amber); the «cat clause» as a paper will card «кормить и лечить до конца его дней»; 191 212 transfers ≈ 524 в день (counter + temple footage) | c5 | `IconChip`, `CitationCard`, `Counter` |
| SP11 | **СЮКАЦУ** — the word appears in Latin-free Russian «СЮКАЦУ» twice: «подготовка к концу жизни» / «поиск работы» (same sound, two meanings as two cards flipping); a will in an envelope goes onto an archive shelf «как чемодан в камеру»; map pins Йокосука / Йокогама; «к 2028» service card | c6 | `JapanMap`, `CitationCard`, `AddressCard` idea |
| SP12 | **ФИНАЛ** — the row again; three causes as three short lines; «решить заранее» checklist (запасные ключи · документы · кот · кто позвонит) ticking; the comment question with 4 words ДРУГУ · ГОРОДУ · ПРИЮТУ · КАЗНЕ | c8 | `Inventory`, `SelfCheckCard` (lib/fb/Cards, read-only) or copy, `Caption` |

## 3. Cold open as built (0–58.87, 13 shots, cuts on pauses / before words) — `src/chapters/nh_c0/timeline.ts`
keys on a wooden table in 2.5D, chips КЛЮЧИ «ключи», ДЕНЬГИ «денег» (2.5D) → a cat at a dark window, chip КОТ (real) → graves among cedars
(Koyasan, far), chip МОГИЛА (2.5D) → **SP2** your family around ВЫ: РОДИТЕЛИ fade on «всех родных», ДЕТИ / СУПРУГ / БРАТЬЯ get a crimson ✕
on their words (2D) → apartment blocks at dusk «КОМУ ВСЁ ДОСТАНЕТСЯ?» (real) → Tokyo at sunset, ЯПОНИЯ, «ЦИФРА РЕКОРДНАЯ» (real) → **SP1**
the row flies into КАЗНА, tag «2024 ФИНАНСОВЫЙ ГОД», «¥129 млрд · ушло в казну Японии · рекорд», «НАСЛЕДНИКОВ НЕ НАШЛОСЬ» (2D) → a quiet
street at night, «ЕСЛИ ПЕРЕСЧИТАТЬ ПО КУРСУ ЦБ…», the tag adds «≈ 67 млрд ₽ · курс ЦБ РФ на 28.11.2026 · наш расчёт» (real) → НАЛОГ ✕
ШТРАФ ✕, paper label «КОМУ: ~~ДЕТЯМ~~ ~~РОДНЫМ~~ КАЗНА» typed on «Казна» (2D) → a warm street at night «ДО КАЗНЫ ДОЛГИЙ ПУТЬ» (real) →
**SP3** ЯПОНИЯ ladder cut «ДВОЮРОДНЫЕ: НЕ НАСЛЕДНИКИ» / РОССИЯ ladder grows to 7 «ОТЧИМ, МАЧЕХА, ПАСЫНКИ» (2D) → a white cat looks up
«СЛОЖНЕЕ ВСЕГО С КОТОМ» (real) → title in three outline lines «НАСЛЕДНИКОВ НЕТ. / КОМУ ДОСТАНУТСЯ / КВАРТИРА И КОТ?» over the blocks at
night → flash. Shares: real 7 of 13, 2.5D 2, 2D 4, 3D 0.

## 4. Chapter plans (film s; sentence starts ± 0.3–0.5 s — refine on words.json/pauses.txt; builders improve, never weaken)

### 1 РЕКОРД КАЗНЫ 58.87–109.10 (50.2 s) — Builder A
- 58.87–59.87 card «1 РЕКОРД КАЗНЫ» (bg: blurred Tokyo dusk / a government quarter).
- 59.9 «В тринадцатом финансовом году, когда это начали считать, в казну ушло около тридцати четырёх миллиардов иен.» → real: a stone
  government-quarter façade (Kasumigaseki-type architecture, no signs readable, no people's faces) 2 s → **SP4** bars: FY2013 «≈ 34 млрд ¥»
  (bar grows on «тридцати четырёх»). 67.2 «Теперь почти вчетверо больше.» → FY2023 101,6 and FY2024 «129 млрд ¥» bars rise, bracket «почти × 4»
  (3,84 — calc). ≤ 2 numbers on screen: fade the 2023 value label as 2024 lands.
- 69.4 «Если разложить по дням, в среднем … около ста восьмидесяти миллионов рублей в сутки, по тому же курсу.» → real: a city clock / a day
  timelapse over Tokyo (no brands), then `YenRubTag` style plate «≈ 180 млн ₽ в сутки» (sub «≈ 183 млн ₽ · курс ЦБ на 28.11.2026 · наш
  расчёт»), a 24-h ring filling once.
- 77.0 «Для бюджета Японии это капля: около одной десятой процента его расходов за год.» → 2D: a 1 000-cell grid (budget ¥112,57 трлн) with
  ONE amber cell «≈ 0,1 %» — or a water drop falling into a dark pool (real macro) with «КАПЛЯ · ≈ 0,1 % бюджета». CitationCard small:
  «Верховный суд Японии · Минфин Японии».
- 82.8 «Откуда столько?» `Kicker` big over real. 83.8 «Японцы живут очень долго» → elderly couple walking away along a quiet street (from
  behind) + plate ЖИВУТ ДОЛГО; 85.8 «детей рождается мало» → an empty playground at dusk + ДЕТЕЙ МАЛО; 87.5 «всё больше людей не вступают в
  брак» → one lit window in a dark block + НЕ ВСТУПАЮТ В БРАК (**SP5**, 1.5–2 s each). 90.5 «А бывает, что родные есть, но сами уже
  пожилые.» → hands of an elderly person turning old photos (no faces). 93.8 «Некоторые отказываются от наследства: разбирать дом и бумаги
  … не по силам.» → real: stacked boxes of papers in a dim room; a Stamp «ОТКАЗ» lands softly.
- 101.2 «Но есть и причина, которой нет в России. Она спрятана в семейном дереве.» → real: bare tree branches against dusk sky → the
  branches turn into the 2D tree lines (a 2D overlay drawn over the footage) → flash.

### 2 КТО ВАМ РОДНЯ 109.10–181.69 (72.6 s) — Builder A
- card «2 КТО ВАМ РОДНЯ» (bg: blurred tree world).
- 110.1–129.8 **SP2** the Japanese tree drawn on the words (one continuous 2D scene ≈ 12 s max, then cut to real and back): «Супруг наследует
  всегда» → СУПРУГ (sub «всегда») 114.0; «вместе с ним сначала дети» → ДЕТИ 115.8; «Если детей нет, родители» → ДЕТИ dims, РОДИТЕЛИ 117.9;
  «Если нет и родителей, братья и сёстры» → БРАТЬЯ, СЁСТРЫ 120.1–122.0; «И последняя ветка … их дети, ваши племянники» → ПЛЕМЯННИКИ 123.5–127.4.
  Insert one real 2-s shot between (hands opening an old family album, no faces / a Japanese family table from behind) around 120 s if the
  scene runs > 12 s; use `JP_TREE` positions so the tree matches c0.
- 129.8 «На этом дерево обрывается.» → the crimson cut line under the tree, Stamp-like «ДАЛЬШЕ НИКОГО». 131.4 «Двоюродные братья и сёстры … не
  наследники, даже если вы дружили всю жизнь.» → ДВОЮРОДНЫЕ node appears and is cut ✕ (big «✕» + CitationCard «ГК Японии, ст. 887, 889,
  890»), then real: two kids' bicycles / two cousins' childhood photo from behind (no faces). 137.9 «Получить что-то они могут по
  завещанию. Или через суд, но об этом чуть позже.» → a pen signing a paper (hands) «ПО ЗАВЕЩАНИЮ» / «ЧЕРЕЗ СУД → ГЛАВА 4».
- 143.8 «Кстати, подписка на этот канал работает без завещания и даже для двоюродных братьев. Нажмите, пока закон не передумал.» → our own
  minimal 2D «ПОДПИСАТЬСЯ» button (not YouTube's UI/logo) next to the cut ДВОЮРОДНЫЕ node, which un-cuts for a moment (✕ lifts) — light gag, 5 s.
- 152.3 «А людей, у которых нет никого даже в этом узком кругу, становится всё больше. По оценке японского исследовательского
  института …» → **SP6** `JapanMap` with soft amber dots; 165.2 «в двадцать четвёртом году было почти три миллиона» → «≈ 2,9 млн (2024)»;
  168.6 «К две тысячи пятидесятому … почти четыре с половиной миллиона» → dots multiply, «≈ 4,5 млн (2050, оценка)»; card «оценка JRI
  (Японский исследовательский институт)». Real in between: an elderly man walking alone from behind along a long wall (2 s).
- 174.3 «А теперь представьте, что в этом узком кругу никого нет. И никто не звонит.» → the tree around ВЫ empties (all ✕ fade) → real: a
  phone lying silent on a table in evening light (screen dark, no UI) → flash.

### 3 КОГДА НИКТО НЕ ПОЗВОНИЛ 181.69–242.51 (60.8 s) — Builder A — the quietest chapter
- card «3 КОГДА НИКТО НЕ ПОЗВОНИЛ» (`size={84}`; bg: blurred apartment block at night).
- 182.7 «Теперь самая тихая часть этой истории.» → real: an apartment block at evening, slow push, windows lit (no text). 185.1 «В двадцать
  пятом году японская полиция насчитала почти семьдесят семь тысяч человек, которые жили одни и умерли у себя дома.» → **SP7** a façade of
  windows (2D grid over a dark real façade): «76 941» rolls (`Counter`), sub «жили одни и умерли дома, 2025»; small «76,6 % — 65 лет и старше»
  later only if it fits the ≤ 2-numbers rule. Source card: «Национальное полицейское агентство Японии».
- 194.7 «В Японии для этого есть слово «кодокуси», одинокая смерть.» → `Caption` «КОДОКУСИ» + sub «одинокая смерть» over an empty corridor of
  an apartment block (real). 198.9 «Примерно в трёх случаях из десяти человека хватились больше чем через неделю.» → 10 windows/doors in a
  row, 3 with a full mailbox icon «≈ 29 % · через 8+ дней (наш расчёт)». 204.2 «Дело обычно не в равнодушных соседях.» → real: neighbours'
  feet passing a door in a corridor. 207.1 «Чаще просто не было человека, который звонит каждый вечер.» → a phone on a table, evening light.
- 212.2 «При этом жить одному не значит жить плохо: для кого-то это собственный выбор.» → real, warm: an elderly woman with tea at a window
  FROM BEHIND, a man reading in a quiet room from behind (2 × 2 s). 217.1 «Трудность в другом. Если что-то случится, никто не знает, где ключи
  и документы.» → keys hanging on a hook, a drawer of papers (real) + chips КЛЮЧИ? ДОКУМЕНТЫ? with «?» (SP1 echo).
- 223.5 «Если тело некому забрать или родные отказываются, кремацию и похороны берёт на себя местная власть.» → real: incense smoke at a
  temple, white chrysanthemums, a small town hall exterior (no flags/crests close-up). NO coffins/urns/hearses.
- **230.31–236.86 MUSIC PAUSE** (no voice, no text): window lights at dusk → an evening street (rain) → an empty bench; 2–3 s each.
- 236.9 «А что в это время происходит с вашими деньгами и домом?» → real: a closed door, a key turning in a lock (hands); chips ДЕНЬГИ, ДОМ
  land → flash.

### 4 ДОРОГА В КАЗНУ 242.51–340.57 (98.1 s) — Builder A
- card «4 ДОРОГА В КАЗНУ» (bg: blurred estate path).
- 243.5 «Допустим, наследников у вас нет. Сначала кто-то должен обратиться в суд, например кредитор или город.» → **SP8** `EstatePath`
  station 1 СУД («заявление: кредитор, город»). 250.1 «Пока этого не случилось, имущество может годами лежать без движения.» → real: a
  dusty closed house / overgrown gate (akiya). 255.1 «Таких дел в японских судах уже больше семи тысяч в год.» → «7 640 дел (2025)», sub
  «в 2024: 7 252» only if room; card «Верховный суд Японии».
- 259.1 «Суд назначает управляющего, обычно юриста.» → station УПРАВЛЯЮЩИЙ (real: hands of a lawyer turning documents, no faces). 261.9 «Он
  публикует объявление … пусть откликнутся.» → a paper notice (our design, «ОБЪЯВЛЕНИЕ: ищем наследников») pinned on a board. 267.4 «Ждут не
  меньше полугода.» → month ticks roll «6 мес», sub «≥ 6 месяцев». 269.4 «Потом управляющий платит ваши долги, налоги и расходы на похороны.»
  → station ДОЛГИ, НАЛОГИ, ПОХОРОНЫ; real: a calculator and bills, hands.
- 274.6 «И здесь в японском законе есть тёплое исключение. Представьте соседку …» → real: a neighbour carrying groceries along a corridor
  (from behind), hands helping an elderly person (hands only). 283.1 «Но она может прийти в суд и сказать: я была рядом.» → `Caption` «Я БЫЛА
  РЯДОМ» (NEAR green). 287.0 «И суд может отдать ей часть, а иногда и всё. Так же может поступить и двоюродный брат, который был рядом.» → on
  the path a green branch splits off to a node СОСЕДКА / ДВОЮРОДНЫЙ БРАТ («особо близкий человек», ст. 958-2). 294.3 «Только заявление
  нужно подать в течение трёх месяцев, и суд сам об этом не напомнит.» → «3 месяца» on the green branch; a calendar page turning (real).
- 300.7 «Всё, что осталось, уходит в казну.» → the traveller reaches КАЗНА. 303.4 «С деньгами это просто. С домом сложнее.» → chips ДЕНЬГИ
  (slides into КАЗНА) / ДОМ (stays, «?»). 306.1 «По обследованию жилья двадцать третьего года в Японии пустует каждое седьмое жильё, и почти
  четыре миллиона домов просто стоят без дела.» → **SP9** real: akiya, shuttered houses, a village street, a drone over rural Japan; 2D
  «каждое 7-е жильё · 13,8 %» (7 house icons, 1 dark), then «≈ 3,9 млн домов без дела» (≤ 2 numbers; 9 млн only in the source card).
- 316.4 «Бывает, что такой дом не нужен и живым наследникам. С двадцать третьего года японцы могут отдать унаследованную землю государству.»
  → empty land plot (real). 325.8 «Но дом сначала нужно снести за свой счёт.» → house demolition with an excavator (real, no company signs).
  328.4 «А потом ещё и доплатить государству … обычно двести тысяч иен, по тому же курсу около ста тысяч рублей.» → `YenRubTag` «¥200 000 →
  ≈ 103 000 ₽» (the narration says «около ста тысяч»: show «≈ 100 000 ₽» big, «103 267 ₽ · наш расчёт» small) → flash.

### 5 КОТ И МОГИЛА 340.57–410.81 (70.2 s) — Builder B
- card «5 КОТ И МОГИЛА» (bg: blurred cat / temple).
- 341.6 «Деньги и дом закон как-то распределит. А кот для закона вещь, наследовать он не может.» → an old cat sleeping (real), chip КОТ with a
  Stamp «ВЕЩЬ» (gentle, not mocking). 347.4 «В префектуре Канагава семь из десяти людей, которые приносят питомца в центр защиты животных,
  причиной называют возраст хозяина.» → `JapanMap` zoom to Канагава (pin), then **SP10** 10 cat icons, 7 lit amber «7 из 10», sub «причина:
  возраст хозяина»; real: cats in a shelter (no staff faces).
- 357.0 «Поэтому в Японии кота можно «завещать» через человека. Человеку по завещанию оставляют деньги с условием: кормить и лечить питомца до
  конца его дней.» → paper will card: «ДЕНЬГИ → ЧЕЛОВЕКУ · условие: кормить и лечить кота до конца его дней»; real: hands feeding a cat, a vet
  clinic (cat on a table, hands only).
- 367.3 «Ещё одно, что некому передать, это семейная могила.» → chip МОГИЛА; real: a family grave being cleaned (hands, water ladle; no
  readable names). 370.7 «В Японии за ней принято ухаживать поколениями.» → a hillside cemetery (far). 373.9 «Когда продолжателя нет … могилу
  закрывают, а прах переносят.» → a temple columbarium from a distance. 380.3 «Всего переносов праха в двадцать пятом финансовом году было
  больше ста девяноста одной тысячи. Это новый рекорд.» → `Counter` «191 212» (FY2025), sub «≈ 524 в день · рекорд»; (83 574 in FY2014
  only in the card). 388.3 «Не каждый перенос значит закрытую могилу, но именно по этой цифре в Японии следят за «закрытием могил».» →
  CitationCard «Минздрав Японии, 28.10.2026».
- 395.9 «Кто-то заранее выбирает место при храме, где о памяти заботятся монахи. Там не нужен наследник, который приедет с цветами.» → a monk
  walking in a temple garden FROM BEHIND (like c0's Koyasan photo, different source), flowers at a temple.
- 404.7 «Звучит грустно. Но в Японии к этому готовятся заранее.» → sunrise over a Japanese town (real), a notebook on a table → flash.

### 6 ЯПОНСКИЙ ОТВЕТ 410.81–482.93 (72.1 s) — Builder B
- card «6 ЯПОНСКИЙ ОТВЕТ» (bg: blurred sunrise town).
- 411.8 «У японцев есть слово «сюкацу», подготовка к концу жизни. Забавно, что поиск работы по-японски тоже «сюкацу» …» → **SP11** big
  `OutlineText` «СЮКАЦУ» + two cards flipping: «终活 · подготовка к концу жизни» / «就活 · поиск работы» (kanji only as decoration under
  the Russian word; one line each); real: sorting belongings into boxes (hands), writing a letter by hand. 421.6 «Только здесь ищут не
  работу, а того, кто возьмёт кота.» → cat on a lap (no face) + `Caption` «ИЩУТ, КТО ВОЗЬМЁТ КОТА».
- 426.7 «Завещание, написанное от руки, можно сдать государству на хранение, как чемодан в камеру.» → a sealed envelope slides onto an archive
  shelf (2.5D archive photo + 2D envelope; luggage-locker metaphor as a small icon). 433.0 «К лету двадцать пятого года заявок … больше ста
  тысяч.» → «100 000+», sub «заявок на хранение, 07.2020 – лето 2025»; card «Минюст Японии».
- 439.5 «В Йокосуке можно заранее записать в мэрии, где лежит завещание и где семейная могила.» → `JapanMap` zoom to Kanto, pin ЙОКОСУКА;
  real: Yokosuka harbour (generic, no warships close-up), a city office counter (hands / backs). 445.0 «А Йокогама сама принимает наследство
  по завещанию и даёт выбрать, на что пойдут деньги …» → pin ЙОКОГАМА; real: Yokohama skyline; two option cards «СВОЙ РАЙОН» / «ПОМОЩЬ ЛЮДЯМ
  С ИНВАЛИДНОСТЬЮ»; card «с 2018 · Йокосука; Йокогама: пожертвования по завещанию».
- 456.5 «И самое свежее. В июне двадцать шестого года парламент принял поправки к закону о социальном благосостоянии.» → the National Diet
  building (architecture only, no people) + Tag «ИЮНЬ 2026». 463.4 «Для пожилых без родных появится общественная служба. Она поможет лечь в
  больницу, присмотрит за деньгами, а после смерти устроит похороны и разберёт вещи.» → a 4-item checklist ticking (БОЛЬНИЦА · ДЕНЬГИ ·
  ПОХОРОНЫ · ВЕЩИ); real: a social worker visiting an elderly person, both from behind. 474.1 «Для небогатых бесплатно или недорого. Заработать
  она должна не позже двадцать восьмого года.» → «к 2028» `BigNumber`; card «закон № 51, принят 19.06.2026» → flash.

### 7 А КАК В РОССИИ 482.93–548.70 (65.8 s) — Builder B
- card «7 А КАК В РОССИИ» (bg: blurred Russian apartment blocks in winter).
- 483.9 «А как у нас? Коротко, по Гражданскому кодексу на конец двадцать шестого года. Это справка, не юридический совет.» → real: Russian
  apartment blocks in winter (no shop signs) + a plate «СПРАВКА, НЕ ЮРИДИЧЕСКИЙ СОВЕТ» (≥ 42 px, on screen ≥ 2 s). 491.7 «Если наследников нет,
  или никто не принял наследство, или все отказались, имущество называют выморочным.» → three short lines tick: НЕТ НАСЛЕДНИКОВ · НЕ ПРИНЯЛИ ·
  ОТКАЗАЛИСЬ → `Caption` «ВЫМОРОЧНОЕ». 499.9 «Квартира, дом и земля переходят местной власти, городу или посёлку, где они находятся.
  Остальное, в том числе деньги, получает государство.» → a short Russian estate path with a fork: ЖИЛЬЁ И ЗЕМЛЯ → МУНИЦИПАЛИТЕТ (в Москве,
  СПб, Севастополе — город) / ОСТАЛЬНОЕ, ДЕНЬГИ → РФ; card «ст. 1151 ГК РФ». Real: a small Russian town street.
- 510.4 «Но круг наследников у нас намного шире японского.» → **SP3** RU ladder grows (`RU_QUEUES`, w ≥ 820): 514.1 «Двоюродные братья и сёстры
  могут наследовать уже в третьей очереди, вместо своих родителей …» → row 3 highlighted, sub «по праву представления, ст. 1144»; 524.3
  «Дальше прадеды, двоюродные дедушки и бабушки, дети двоюродных братьев.» → rows 4–6; 529.6 «И только в самом конце, в седьмой очереди,
  отчим, мачеха, пасынки и падчерицы.» → row 7 amber, «7 ОЧЕРЕДЕЙ» big; card «ст. 1145 ГК РФ». Insert one real shot between (old family
  photographs on a table, no faces) to keep ≤ 12 s per graphic.
- 536.8 «Японский закон обрывает дерево на племянниках. Российский доходит до мачехи.» → both ladders side by side (as c0 0.11, now with
  the full RU ladder): JP cut line pulses, RU row 7 pulses. 542.3 «А кота и у нас можно поручить наследнику прямо в завещании.» → real: a cat
  on a windowsill in a Russian flat in winter + card «ст. 1139 ГК РФ: в завещании можно обязать наследника содержать домашних животных» → flash.

### 8 ФИНАЛ 548.70–606.19 (57.5 s) — Builder B
- card «8 ФИНАЛ» (bg: blurred keys on a table).
- **549.70–554.70 MUSIC PAUSE** (no text): keys on a table in evening light (new photo/clip, not c0's) → a window at dusk → the cat asleep.
- 554.7 «Ключи от квартиры, деньги, кот, могила. Всё это кому-то достанется.» → **SP1** the row lands chip by chip on the words (same
  layout as c0: `ROW` from `nh_c0/scenes/Real.tsx`), over the c8 keys footage.
- 560.8 «Японская цифра не про жадность государства. Она складывается из трёх вещей.» → КАЗНА icon with «¥129 млрд» small; three slots.
  565.8 «Узкий круг наследников по закону.» → slot 1 = the cut JP ladder thumbnail. 568.3 «Родные, которые сами отказываются.» → slot 2 =
  boxes of papers + «ОТКАЗ». 570.9 «И люди, рядом с которыми в какой-то момент просто не оказалось другого человека.» → slot 3 = one lit
  window (real). 576.5 «Казна получает остаток не потому, что хочет, а потому, что по закону больше некому.» → AddressCard «КОМУ: КАЗНА»
  with the small line «больше некому».
- 583.0 «Поэтому в Японии советуют простую вещь: решить заранее. Записать, у кого запасные ключи, где лежат документы и кому вы доверяете
  кота. И кто тот человек, который позвонит, если вы вдруг не ответите.» → a notebook list written by hand (real hands) + our 4-line checklist
  ticking on the words: ЗАПАСНЫЕ КЛЮЧИ · ДОКУМЕНТЫ · КОТ · КТО ПОЗВОНИТ; last: a phone on a table lights up softly (no UI, no name).
- 597.7 «А кому бы вы оставили всё, если бы родных не было? Другу, городу, приюту или казне? Напишите одно слово.» → evening street / the cat at
  the window; four words land one per word ДРУГУ · ГОРОДУ · ПРИЮТУ · КАЗНЕ (KIN amber, TREASURY blue last) + «НАПИШИТЕ ОДНО СЛОВО».
  Last image ≤ 1 s after «слово» (≈ 605.6); film ends 606.19.

## 5. Kit (`src/lib/nh/`, director's; extend with OPTIONAL props only, or copy into `lib/nh/a/` (A) / `lib/nh/b/` (B))
- `theme.ts`: palette `NH` (kin, cut, treasury, jp, ru, rub, near, paper…), `TYPE`, `clamp`, `kf`, `rng`, `CBR` (51,6337 ₽/100 ¥, 28.11.2026).
- `Grade.tsx`: `NhGrade look="dusk|home|paper|tree|temple"`, `NhBg` (warm graphite + faint grid), `Darken` (layer, side all/left/right/bottom).
- `Type.tsx`: `Kicker`, `Strike`, `Caption` (≥ 65 px, KIN highlight), `Counter`, `BigNumber`, `ClockPlate`, `Tag`, `Leader`, `rollInt`, `thin`,
  `CitationCard` (kicker «ИСТОЧНИК»), `Plate`, `NhChapterCard`, `OutlineText`.
- `Icons.tsx`: `Icon` (key, flat, cat, grave, yen, ruble, doc, court, bank, phone, tree, heart; draw-on), `IconChip` (pop, `gone` ✕, `fly`),
  `Inventory` (the row).
- `Tree.tsx`: `FamilyTree` (nodes/edges, `cut`, `gone`, `you`), `JP_TREE(t, dx, dy)`, `QueueLadder` (`cutAfter`, `cutAt`, `cutLabel`),
  `JP_QUEUES`, `RU_QUEUES`.
- `EstatePath.tsx`: `EstatePath` (stations alternate above/below, `progress` traveller, `months` ticks + rolling «N мес»).
- `Money.tsx`: `YenRubTag` (yen → ruble with «по курсу ЦБ…» + footnote), `AddressCard` («КОМУ:», struck lines, typed name), `PriceTag`, `Stamp`.
- `JapanMap.tsx`: `JapanMap` (outline draw-on, pins, zoom keys), `geo(lon, lat)`.
- `Depth25.tsx`: 2.5D layers (re-export of lib/as/Depth25).
- Look-dev board: composition `NH-Kit` (`src/nh/KitTest.tsx`).

## 6. Footage (sources and search notes)
- Pixabay video API via `tools/nh/pxsheet.py` (env `PIXABAY_API_KEY`, never print it) and photos via `tools/nh/pximg.py` (2.5D; `largeImageURL` is
  1280 px — upscale to 1920×1080 with a light unsharp mask, then depth + layers). Coverr via `tools/nh/cvsheet.py` (proxy-injected key; few
  Japan clips). Wikimedia Commons PD/CC via `tools/nh/fetch.py url <direct_url> <name> <ss> <dur> [speed] [chapter] [credit] [page] [license]`
  (credit kept in footage.json).
- Pixabay Japan results are thin and FULL of AI clips (anime streets, «lofi», «ai generated» tags) — never. Good real queries: «japan street
  night», «tokyo aerial», «apartment building evening», «cat window», «koyasan» (photo), «japanese cemetery» (photo), «kyoto temple»,
  «japan countryside», «abandoned house», «rice field village», «incense», «chrysanthemum», «calendar», «documents hands», «mailbox».
- Where nothing fits, BUILD the shot (icons, tree, path, paper cards, map, 2.5D photo) rather than use off-style stock (no business clichés,
  no news, no politicians, no stock «sad old man» faces, no hospitals).

## 7. Audio
- Narration `no_heirs/vo_clone/vo.mp3` (606.19 s, fish.audio Todd clone; listen-checked with faster-whisper small + medium on doubtful spots;
  no paragraph needed regeneration). Two voice-free music pauses are built into it (230.31–236.86, 549.70–554.70).
- Music: ONE continuous bed `no_heirs/music_full.wav` (`tools/nh/music_bed.py`; gitignored): Mixkit Free License, calm piano / ambient:
  592 «Miss You» (0–181.7) → 584 «Rest Now» (176.7–340.6) → 551 «Home» (335.6–481.6) → 615 «Tapis» (477.9–end, natural ending pinned to
  606.19), all by Eugenio Mininni; 5 s crossfades just before the cards at 181.69, 340.57, 482.93. Do not replace per chapter.
- SFX: `tools/nh/sfx_nh_cN.py` like `sfx_nh_c0.py` (`shots("nh_cN")` reads your timeline). Mix: `tools/nh/mix_audio.py` (−14 LUFS per
  chapter, SFX ≥ 18 dB under the voice, low-passed). Chapter 3: almost no SFX.

## 8. Render
```
cd ru_geo/studio
node tools/nh/bundle_nh_lowdisk.mjs out/.bundle_nh_a        # B: out/.bundle_nh_b — re-bundle after code changes (~20 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_nh_a node tools/stills.mjs <scratch>/stills NH1-<shot>:0,40,<last>      # look-dev, frame 0 + last frame
BUNDLE=$(pwd)/out/.bundle_nh_a CONC=2 setsid nohup nice -n 10 tools/nh/render_nh.sh nh_c1 > out/nh_c1.log 2>&1 &
```
Chunks (CRF 18) are resumable (`out/nh_cN/chunks/`); at the end the script mixes audio, writes `out/episodes/no_heirs/nh_cN.mp4` and deletes
chunks, the silent mp4 and the bundle (`KEEP_BUNDLE=1` keeps it). Prepared clips are CRF 23 (`tools/nh/prep_nh.sh`) to save disk.
