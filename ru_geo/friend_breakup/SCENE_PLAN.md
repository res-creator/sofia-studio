# SCENE PLAN: «Что если вы видите чужую дружбу лучше, чем свою?» (director pass, 30.11.2026)

Builders' working document. Binding: **owner's decision 30.11** (`ru_geo/HANDOFF_MYSL.md`, last section): almost no 3D — this film has
**ZERO 3D** (allowed at most ONE tiny 3D shot in the whole film, ≤ 4 s, only if nothing else works; ask the director first). Everything is
real footage, 2.5D parallax photos (`tools/depth.py` + `lib/DepthPhoto`), cut-outs (`tools/cutout.py` + `lib/CutoutCard`), and fast
2D graphics — above all the episode's signature **2D friendship network** (`lib/fb/Network.tsx`). Goal: faster production at the same
level. Bar for the whole film = the finished cold open `ru_geo/studio/out/episodes/friend_breakup/fb_c0.mp4` (source
`studio/src/chapters/fb_c0/`). Visual rules otherwise as `ru_geo/docs/VISUAL_STANDARD.md` (type, pacing, П2 flash, no clichés).

Times are FILM seconds (= `vo_clone/vo.mp3` seconds, **581.30 s**, 30 fps → **17 439 frames**). Cut on real pauses:
`friend_breakup/pauses.txt` (silencedetect −38 dB / 0.18 s) and word starts `friend_breakup/words.json` ([start, end, word], faster-whisper
small, ±0.1 s; numbers come out as digits; after long silences the first word start can be ~0.4–1 s early — trust the pause end). The
sentence times below were matched automatically (± 0.3 s): **re-check every cut in words.json/pauses.txt before using it**. `film.json`
caption times are ESTIMATES: never cut on them. `env.json` = voice loudness per frame. Narration never changes. On-screen numbers =
narrated numbers with the same hedges («почти», «около», «примерно», «≈»); «наш расчёт» / «наш пересчёт» / «шкалу придумали мы» where
SCRIPT says so. Facts: `RESEARCH.md`; our maths `calc/calc_out.txt`; critics + fact-check `review/`.

## Chapters (film s → frame)
| # | chapter | start s | frame | length | builder |
|---|---|---|---|---|---|
| 0 | ХОЛОДНЫЙ СТАРТ | 0.00 | 0 | 57.67 s | director — BUILT (`fb_c0`) |
| 1 | ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА | 57.67 | 1730 | 73.98 s | A (`fb_c1`) |
| 2 | ОШИБКИ, КОТОРЫЕ СБЫВАЮТСЯ | 131.65 | 3950 | 114.07 s | A (`fb_c2`) |
| 3 | ЧЕГО ИССЛЕДОВАНИЕ НЕ ГОВОРИТ | 245.72 | 7372 | 72.90 s | A (`fb_c3`) |
| 4 | КУДА УХОДЯТ ДРУЗЬЯ | 318.62 | 9559 | 109.09 s | B (`fb_c4`) |
| 5 | САМОПРОВЕРКА | 427.71 | 12831 | 95.71 s | B (`fb_c5`) |
| 6 | ПРОГНОЗ МОЖНО ИЗМЕНИТЬ | 523.42 | 15703 | 57.88 s → end 581.30 (frame 17439) | B (`fb_c6`) |

Each chapter's voice starts ~1.0 s after the chapter time (the card sits in that gap): FILM_FROM = round(start × 30), TOTAL = next
chapter's frame − FILM_FROM (c6: 17439 − 15703 = 1736). The previous chapter's last shot has `out: "flash"`.

## 0. The film in one paragraph
A film about **seeing threads between people**. Three worlds: **CAMPUS** (real students, dorms, courtyards, cities — backs, hands, far
shots; warm autumn daylight; grade `campus`), **NETWORK** (the signature: deep ink-navy, warm lamp-lit nodes = people, threads =
friendships; grade `network`), **SELF** (windows, rain, reflections — the «а свою?» moments; cool; grade `window`). The network is not
only a diagram on a dark background: it is **pinned onto real crowds** (tracked walkers, `tools/fb/crowdtrack.py`) and **drawn on window
glass** — graphics live inside the footage. The colour of a thread IS the argument: MUTUAL warm white · GHOST cyan dashed (somebody «sees»
a friendship that isn't there yet) · MADE green · BROKEN coral (snaps, both halves retract) · ONE-WAY amber arrow (I call you a friend, you
don't). Recurring devices: (1) **the network of 196** (SP1) — built in c0, «breathes» in c1, gets observers in c2, zooms out to the
viewer's own node in c6; (2) **the ghost thread** turning green (c0, c2); (3) **the one-way arrow** (c1 mutual rule, c1 subscribe gag,
c3 94 % vs 53 %, c5 Q4); (4) **the self-check card** (c0 empty → c5 filled → c6 comment question); (5) **the «ВЫ» node** (FB.you amber,
c0 rain shot → c3 → c6 finale). Faceless 2D silhouettes appear in exactly **3 scenes** (c1 mutual rule, c4 hours, c5 Q4).

## 1. Rules for every builder (owner's defect list, designed out from the start)
- **3D: none.** No ThreeCanvas scenes except `DepthPhoto` (2.5D parallax of a real photo — that is allowed and encouraged, keep it ≤ 6 s).
- **Subject on frame 0** of every shot: no empty/dark openings, no fades from black. Check stills at frame 0 of every shot.
- **No split-flap / random glyphs.** Numbers roll via `Counter`/`rollInt`/`ClockPlate` or appear whole.
- **Faces:** real people only from behind, far, hands, feet, or anonymous crowds; a visible face is OK only in passing and NEVER captioned
  or treated as a character (no «это Маша»). Silhouettes = `SilhouettePair` (faceless), max 3 scenes in the film (see §0).
- **No logos** (university crests, brand names on clothes, laptops with logos → reframe, or `BrandBlur` from `lib/bt/BrandBlur.tsx`),
  no news clips, no politicians, no AI/illustrated clips, no journal mastheads (our `CitationCard` only), no real social-network UI
  (likes/stickers → our own 2D icons).
- **Real campus ≠ Brown.** Generic campus/dorm footage is never captioned as Brown University or Utrecht/Kansas etc.; the study name goes on a
  `CitationCard`/`Tag`, not as a location label on a random building.
- **Stock max 2 uses in the film, different trims** (a blurred card bg counts as a use). c0 uses: campus pair Coverr UXrCPU2TzY (×1),
  crowd from above Pixabay 6387 (×2 — DONE, don't reuse), window woman Coverr PmhqOdgiEf, rain window Coverr aMlApWfzYF, autumn alley
  Pixabay 23881, notebook Coverr 49fmeKjv7F, bench/city view Coverr eIUnS999uM. Check `studio/footage.json` (`fb/` records) before fetching.
- **Text**: ≥ 80 px from every edge, never overlapping other text or a busy node cluster; main words/numbers ≥ 65 px (`Caption` default 72),
  captions ≥ 38 px. Check the LAST frame of each shot (long Cyrillic lines!). Lime (`C.lime`) = numbers only; words in white or edge colours.
- **Number-heavy stretches** (c1 591/181/151, c2 13,6 %/6,76 %/× 14/31 %/25 %, c4 48 %/50·90·200): ≤ 12 s on one graphic, ≤ 2 numbers on
  screen, every number is an EVENT (threads snap, a pair lights, a bar slides), back to footage within ≤ 8 s.
- Real plans 1–3 s; graphic scenes 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row without a real shot
  between (except one continuous scene). Camera always drifts (`Footage` scale/pan, or a slow scale on the graph).
- **SFX** soft: `tools/fb/mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice (do not bypass). Episode sounds: `thread` (soft glass
  tone when a thread forms), `snap` (muted pluck when one breaks), ticks for counters (see `tools/fb/sfx_fb_c0.py`).
- Grades: wrap each shot in `<FbGrade look="campus|window|network|paper|dusk">`; type and plates in `top`.
- Chapter change: П2 flash (previous chapter's last shot `out:"flash"`) → `FbChapterCard` 1.0 s (number + title over the chapter's own
  world, blurred; long titles `size={92}`) → straight into the chapter's strongest shot.
- Finale: last image ≤ 1 s after «…от нуля до четырёх?» (≈ 580.7 s); the film ends at 581.30.

## 2. Set pieces (12; ALL 2D / 2.5D / footage — no 3D)
| # | Set piece | Where | Means |
|---|---|---|---|
| SP1 | **СЕТЬ 196** — three dorm clusters of warm nodes, threads draw in, 1/3 snap coral | c0 (built: `fb_c0/scenes/Graphic.tsx` `Network`), c1 (591 → −181 / +151: coral snaps + green forms; «Сеть дышит»), c6 finale (zoom out, one node lit) | `NetGraph` + `makeNet` (copy DORMS/seed 2022 from c0 so it is THE same network) |
| SP2 | **СЕТЬ НА ТОЛПЕ** — the network pinned on real walkers from above | c0 (built: `CrowdNet`, `Harder`), c2 (observer pairs), c3 (zoom out «вероятности в сети») | footage + `crowdtrack.py` + `NetGraph track=` |
| SP3 | **ВЗАИМНОСТЬ** — amber one-way arrow vs mutual double arrow | c1 (silhouettes 1/3: arrow from one, no return, thread doesn't light), c1 subscribe gag (channel node → viewer node arrow already lit; «подписаться» lights the return), c3 (94 % vs 53 %: 100 arrows, ~half get a return), c5 Q4 | `NetGraph` kinds `oneway`/`both`, `SilhouettePair kind="oneway"` |
| SP4 | **НАБЛЮДАТЕЛЬ У ОКНА** — a dorm courtyard seen from a high window, 2.5D parallax; ghost threads drawn between groups walking to lunch | c2 167.8–175.2 | `DepthPhoto` (Pixabay photo «courtyard from above people») + `NetGraph` ghosts |
| SP5 | **ЛУЧШИЕ 10 %** — a grid of observers, top 10 % glow; their ghosts: > 1/3 turn green, ≈ 2/3 stay cyan | c2 175.2–189.9 | `PairGrid` (lit ≈ 37 of 100) + Counter «≈ × 14» |
| SP6 | **ОКОЛЬНЫЕ ДОРОЖКИ** — aerial footpaths in a park (real) match-cut into graph edges; paths via a friend-of-friend light up, then the direct thread forms | c2 189.9–206.0 | footage → `NetGraph` (same layout traced over the paths) |
| SP7 | **ДВА СТОЛБИКА И «≈»** — 31 % vs 25 % bars; on «учли … похожи» an «≈» stamp lands on them; «окольные дорожки» for распад → grey | c2 206–229 | 2D bars (copy `lib/bt/Bars.tsx` idea into `lib/fb/a/`) |
| SP8 | **ТРЕУГОЛЬНИКИ** — a pair with no common friends shivers on a thin thread; pairs inside triangles stand firm | c3 280–294 (callback c5 Q1) | `NetGraph` (+ `hot` nodes) |
| SP9 | **КОЛЬЦА ДАНБАРА** — «ВЫ» in the centre, rings 5 · 15 · 50 · 150 fill with dots, over real ripples in water | c4 319.5–337.5 | footage (ripples) + 2D rings (new `lib/fb/b/Rings.tsx`) |
| SP10 | **48 % ОСТАЛИСЬ** — an old group photo (PD/CC, faces blurred) in 2.5D parallax; half the figures fade, new ones step in | c4 337.5–362 | `DepthPhoto` + `CutoutCard` |
| SP11 | **ЧАСЫ ДРУЖБЫ** — hour bar 50 → 90 → 200+ h between two silhouettes (2/3); a phone bubble «надо как-нибудь встретиться» (our own UI) freezes the bar | c4 364.5–399 | `SilhouettePair` + 2D bar (new `lib/fb/b/HourBar.tsx`) |
| SP12 | **САМОПРОВЕРКА → ВСЯ СЕТЬ** — the c0 card returns and fills question by question (ticks); score bands 0–1 · 2 · 3–4; finale: SP1 network zooms out, one node lit from inside, a thin thread slowly thickens (18 мес.), a calendar card with a concrete day, the comment question with digits 0–4 | c5, c6 | `SelfCheckCard`, `NetGraph`, `Counter` |

## 3. Cold open as built (0–57.67, 10 shots, cuts on pauses) — `src/chapters/fb_c0/timeline.ts`
campus pair from behind, ghost thread «ДРУЖАТ?», «ВЫ ОШИБЛИСЬ» / «ЕДВА ЗДОРОВАЮТСЯ» → network pinned on a real crowd from above, three
ghosts turn green, «× 2,8 почти в три раза чаще» → 100 pairs, 7 light green «≈ 7 из 100 … НО ВСЁ-ТАКИ СБЫВАЛИСЬ» → window + ghost threads
drawn ahead on the glass «ЧУЖУЮ — НАПЕРЁД» → rain window «А СВОЮ?», the «ВЫ» node's threads blur «ВИДИМ ХУЖЕ, ЧЕМ ДУМАЕМ» → autumn alley +
citation card (Университет Брауна, США · Science Advances · 25 ноября 2026) → **SP1** 196 nodes / 3 dorms, 1/3 snap «≈ 1/3 дружб не
дожили до мая» → crowd (other trim): green ghosts vs flickering coral «РАСПАД? … ПРЕДСКАЗАТЬ ТРУДНЕЕ» → notebook + self-check card with
4 empty boxes, ПРОГНОЗ / ГАДАНИЕ struck, «ГЛАЗАМИ ИССЛЕДОВАНИЙ» → title over a city view (tiny figure on a bench, from behind) → flash.
Shares: real 6 of 10 shots (4 with graphics inside), 2D graph-only 2, 2.5D 0 (c1+ should add DepthPhoto shots), 3D 0.

## 4. Chapter plans (film s; sentence starts ± 0.3 s — refine on words.json/pauses.txt; builders improve, never weaken)

### 1 ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА 57.67–131.65 (74.0 s) — Builder A
- 57.67–58.67 card «1 ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА» (bg: blurred dorm/moving-in footage).
- 58.67 «Осенью две тысячи двадцать второго года в три общежития … заехали новые студенты.» → real moving-in: boxes carried into a dorm,
  hallway, keys (Pixabay/Coverr «moving into dorm», «college dormitory hallway», «carrying boxes stairs»), backs/hands; Tag «ОСЕНЬ 2022 ·
  3 ОБЩЕЖИТИЯ». 2–3 real plans.
- 6x «Сто девяносто шесть из них согласились стать живой сетью» → a dorm facade at dusk (2.5D `DepthPhoto` of a real photo, no
  logos/signs) whose lit windows become nodes; they lift off the facade into SP1's three clusters (match cut to the c0 network). Counter 196.
- 70.14 «Им было в среднем по восемнадцать лет, и сеть их дружб только начинала складываться.» → BigNumber «18 лет» (в среднем) over the
  sparse network (few threads).
- 75.24 «Первый курс … как в ускоренной съёмке.» → real timelapse of a campus/plaza crowd (Pixabay «timelapse people walking campus»)
  with threads flickering on/off fast over it (pinned net, crowdtrack on the timelapse).
- 82.46 «Шесть раз, с октября по май, каждый отмечал …» → a month strip ОКТ … МАЙ with 6 survey marks (2D) over a laptop/phone screen
  from behind (no real UI); 86.98 «обед, кино, вечер в комнате» → three FAST real plans (cafeteria trays, a screen glow in a dark room,
  a desk lamp evening), 1 s each, each with a small thread icon.
- 94.92 «Засчитывалась только взаимная дружба. Если вы назвали кого-то другом, а он вас нет …» → **SP3 silhouettes 1/3**:
  `SilhouettePair kind="oneway"`: amber arrow from one figure, no return, the thread stays dark; caption «НЕ ЗАСЧИТАНО».
- 103.15 «В декабре … почти шестьсот взаимных дружб.» → **SP1** network full: Counter «≈ 600» (narration: почти шестьсот; SCRIPT big 591).
- 106.60 «К маю почти двести из них распались.» → coral snaps (−181; on screen «почти 200» or «−181» per SCRIPT big). 109.24 «А новых
  появилось … около ста пятидесяти.» → green threads form (+151 / «≈ 150»). ≤ 2 numbers on screen.
- 111.52 «Сеть дышит: одни нитки рвутся, другие натягиваются.» → the network breathes (scale pulse with `env.json`), threads snap/form in
  rhythm; cut to real: a hand pulling a thread/yarn taut (macro).
- 117.61 «Вопрос в том, можно ли заметить это заранее.» → real: someone at a window from behind → a ghost thread appears (setup for c2).
- 121.12 «Кстати … мы вас уже отметили.» → SP3 gag: node «КАНАЛ» → node «ВЫ», amber arrow already lit. 126.45 «Если нажмёте
  «подписаться», будет взаимно.» → our own minimal 2D button «ПОДПИСАТЬСЯ» (not YouTube's UI/logo) gets clicked → the return arrow
  lights, thread turns mutual → last shot `out:"flash"`.

### 2 ОШИБКИ, КОТОРЫЕ СБЫВАЮТСЯ 131.65–245.72 (114.1 s) — Builder A (the longest chapter: keep it moving)
- card; 132.36 «Теперь главный опыт.» → real: a lecture hall from behind / students at laptops (no screens readable).
- 134.48 «В ноябре сотня студентов получила задание не про себя, а про других.» → 100 small nodes in a grid; each gets an «eye» ring (observer).
- 139.17 «Им показывали пары однокурсников и спрашивали: эти двое дружат?» → two blank avatar circles + «ДРУЗЬЯ?» (our card), Да / Нет chips.
- 144.41 «Ошибались примерно в каждой седьмой паре.» → 7 pair-cards in a row, one turns cyan-dashed (ghost) «≈ 1 из 7» (BigNumber «13,6 %»
  only as small label). 147.07 «Казалось бы, это просто шум.» → the grid dissolves into TV-static-like dots (2D noise, not real TV).
- 148.89 «Но учёные сверили ответы с тем, что случилось дальше.» → a calendar strip НОЯБРЬ → МАЙ slides (2D) over real: red pen ticking
  papers (hands only).
- 152.95 «Если студент видел дружбу, которой ещё не было … почти в три раза чаще.» → ghost threads → some turn green; 159.75 «Примерно семь
  пар из ста против двух с небольшим.» → two `PairGrid`s side by side: «≈ 7 из 100» (ghost) vs «≈ 2 из 100» (correct «нет»).
  163.26 «Девяносто три такие ошибки … остались ошибками.» → the 93 others fade to grey.
- 167.79 «Представьте наблюдателя у окна общежития. Он видит, кто с кем идёт на обед, и дорисовывает остальное.» → **SP4** courtyard 2.5D.
- 175.20 «У лучших десяти процентов … в четырнадцать раз чаще … больше трети пар» → **SP5** «≈ × 14», «> 1/3»; 186.06 «Правда, и у них
  почти две трети догадок не сбылись.» → ≈ 2/3 of their ghosts stay cyan and fade.
- 189.92 «Почему так?» → real: someone thinking at a window (back). 190.98–206.04 «Компьютерная модель … окольные, через друга друга и
  общую компанию … скоро может появиться и прямая.» → **SP6** aerial park footpaths → graph; «ДРУГ ДРУГА», «ОБЩАЯ КОМПАНИЯ» tags on the
  detour nodes; the direct thread forms green at «прямая».
- 206.04 «С распадом сигнал слабее.» → coral threads flicker (c0 `Harder` look, NOT the same footage: new crowd/plaza clip).
- 207.95 «… в тридцати одном случае из ста, а замеченные в двадцати пяти.» → **SP7** bars 31 % / 25 %; 213.64 «А когда учёные учли,
  насколько двое похожи … по полу, происхождению и этажу общежития» → three quick icons (2D) ПОЛ · ПРОИСХОЖДЕНИЕ · ЭТАЖ, the «≈» lands on
  the bars, «разница ненадёжна»; 221.38 «И объяснение с окольными дорожками для распада не сработало.» → SP6 paths go grey.
- 229.24 «Тем, кто уже был в центре сети … закрепиться там ещё сильнее.» → a central node grows (`hot`), threads pull towards it;
  235.93 «Почему, неизвестно, это лишь связь.» → Tag «СВЯЗЬ, НЕ ПРИЧИНА». 238.81 «Итак, про чужие пары они иногда угадывали.» → real
  crowd/back shot; 242.48 «А про себя?» → camera turns to ONE node at the edge of the network: «ВЫ» (amber) → flash.

### 3 ЧЕГО ИССЛЕДОВАНИЕ НЕ ГОВОРИТ 245.72–318.62 (72.9 s) — Builder A
- card; 246.22 «В этом опыте никто не судил о своей дружбе. Но есть другой опыт … 2016 года.» → `CitationCard` (Almaatouq и др., PLOS ONE,
  2016 · 84 студента) over a real reading/library shot (hands, pages).
- 255.84 «Студенты почти всегда, в девяноста четырёх случаях из ста, были уверены …» → **SP3** 100 amber arrows «94 %»; 262.95 «А взаимной
  оказалась примерно половина дружб.» → only ~half get the return arrow «≈ 53 %» (SCRIPT big 94 % / 53 %; ≤ 2 numbers).
- 266.35 «Чужую дружбу видно со стороны.» → real: a window/courtyard from outside (2.5D). 268.46 «Свою видно только изнутри …» → reflection
  in a window (face not visible) / rain shot from c0 world but a NEW clip; «ВСЁ НОРМАЛЬНО» caption with a tiny «?».
- 273.72 «Напрямую, правда, никто не сравнивал …» → Tag «НЕ СРАВНИВАЛИ НАПРЯМУЮ».
- 280.14 «Второе: … не с интуицией, а с простым числом. Сколько у двоих общих друзей. Чем их меньше, тем дружба хрупче. Запомните …» →
  **SP8** triangles; a thread with 0 common friends shivers and thins; 291.90 «Запомните это, пригодится.» → small checkbox flashes (callback).
- 294.64 «Третье: ни эта работа, ни любой тест не скажут вам, кто именно уйдёт. Это вероятности в сети, а не гадание …» → SP2 zoom out:
  threads become a field of percentages (2D), a fortune-teller card shape (our flat 2D icon) gets struck.
- 304.96 «И да, это одна сеть американских первокурсников. У взрослых с работой и детьми …» → real: a generic campus (no logos) → adults:
  commute crowd from behind, parents with a stroller in a park (backs); Tag «ПОКА НЕИЗВЕСТНО» → flash.

### 4 КУДА УХОДЯТ ДРУЗЬЯ 318.62–427.71 (109.1 s) — Builder B
- card; 319.63 «Британский антрополог Робин Данбар … кольца: около пяти … пятнадцать, пятьдесят и сто пятьдесят.» → **SP9** rings over
  ripples (real water); no portrait of Dunbar (Tag with name only). 330.03 «Это модель, а не закон …» → Tag «МОДЕЛЬ, НЕ ЗАКОН»; rings
  include family icons (2D) «не только друзья».
- 337.47 «В Нидерландах одних и тех же взрослых … опросили дважды, с разницей в семь лет. … сорок восемь процентов прежних людей.» → real
  Dutch street/bikes (no faces in close-up) → **SP10** group photo 2.5D, «48 %» (+ CitationCard Mollenhorst, Утрехтский ун-т, 2009).
- 350.17 «Но людей вокруг не становилось меньше: их меняли.» → figures fade and NEW ones step in (count stays). 353.97 «… примерно каждый
  десятый человек в год. Это наш грубый расчёт.» → 10 nodes, one swaps per «year» tick; «≈ 1 из 10 в год (наш расчёт)».
- 362.06 «Почему одни остаются?» → real: two friends walking from behind at dusk. 364.44 «Джеффри Холл … посчитал дружбу в часах.» →
  hourglass macro (real) + Tag; 368.08 «… примерно после пятидесяти часов … девяноста … двухсот с лишним» → **SP11** hour bar 50 · 90 · 200+ ч.
- 378.65 «Время за общей работой засчитывается гораздо слабее.» → real office desks from behind; the bar fills slowly/greyed.
  382.33 «Так что коллега … по Холлу вполне может до сих пор числиться «знакомым».» → Tag «ЗНАКОМЫЙ» on a desk-neighbour node.
- 389.51 «Если видеться по два часа в неделю, двести часов наберутся почти за два года.» → **SP11 silhouettes 2/3** + calendar weeks
  flipping, «≈ 2 года (наш расчёт)». 394.84 «И из фразы «надо как-нибудь встретиться» они не набираются.» → our own 2D phone bubble with that
  text; the bar freezes.
- 399.37 «Почему это важно?» → real: a person alone at a city window at night (back). 401.21 «Комиссия ВОЗ … одиночество испытывает
  примерно каждый шестой человек на Земле …» → 6 nodes, one dims; «1 из 6» over night-city lights (NASA Black Marble is PD — 2.5D).
- 414.16 «Потерять одного друга не значит стать одиноким. Но из таких потерь и складывается общая картина.» → network: one thread snaps,
  the rest holds; zoom out. 421.70 «А теперь посчитайте эти часы для одного своего друга.» → the hour bar returns, empty → flash.

### 5 САМОПРОВЕРКА 427.71–523.42 (95.7 s) — Builder B
- card; 428.30 «Это самопроверка, а не прогноз. Четыре вопроса …» → the c0 `SelfCheckCard` returns (same design) over the notebook world
  (NEW notebook/desk clip — c0's is used once; a second use must be a different trim). 434.35 «Вспомните одного друга, можно поставить
  видео на паузу.» → a small 2D pause icon pulses (ours). 438.32 «За каждый тревожный ответ ставьте себе галочку.» → a tick demo in a box.
- 442.20 «Первый. Сколько у вас общих друзей? Если ни одного, галочка.» → **SP8** callback: «ВЫ» + friend with 0 shared nodes. 447.18 «Это
  не приговор …» → real: old photos/letters on a table (hands) «ДРУГ ИЗ ДРУГОЙ ЖИЗНИ». 451.92 «Просто у первокурсников …» → small Tag
  (Xia и др., 2026).
- 459.33 «Второй. В опыте чужие пары оценивали со стороны … вашему общему знакомому … что бы он ответил? Если бы замялся, галочка.» →
  observer node looking at the «ВЫ»–friend pair (ghost-style look); «…» bubble; 471.96 «Для вашей пары это никто не проверял …» → Tag
  «НАША АДАПТАЦИЯ».
- 478.89 «Третий. Сколько часов за последний месяц … Если меньше двух, галочка.» → hour bar «< 2 ч»; 486.70 «Лайки не считаются. Стикеры
  тоже. И «надо как-нибудь встретиться» тоже.» → three fast strikes over our own 2D heart / sticker / bubble icons (no real app UI).
- 492.28 «Четвёртый. Вы уверены, что он назвал бы другом вас? Вспомните про ту половину. Если не уверены, галочка.» → **silhouettes 3/3**:
  `SilhouettePair` with «?» above one; the amber one-way arrow (SP3 callback, «≈ половина»).
- 499.76 «Теперь считаем. Шкалу мы придумали сами …» → Tag «ШКАЛА НАША, НЕ ПРОВЕРЕНА». 504.07 «Ноль или одна галочка …» / 509.60 «Две:
  просто повод написать первым.» / 512.43 «Три или четыре … мало опор: общих людей и общего времени.» → three bands 0–1 · 2 · 3–4 slide in
  one by one (2D), each with its line; real warm shot under «написать первым» (hands typing on a phone, screen not readable) → flash.

### 6 ПРОГНОЗ МОЖНО ИЗМЕНИТЬ 523.42–581.30 (57.9 s) — Builder B
- card; 524.43 «Так видим ли мы чужую дружбу лучше своей? Чужую иногда угадываем наперёд, хоть и редко.» → c0 callback (ghost → green, NEW
  footage). 531.40 «Свою чаще переоцениваем …» → «94 % / ≈ 50 %» arrows callback (one number pair only).
- 539.21 «Но у прогноза о дружбе есть свойство, которого нет у прогноза погоды: на него, похоже, можно влиять.» → real: weather/clouds
  timelapse (sky) → a hand reaches into frame and moves a thread (2D over footage).
- 546.53 «Ни одна из этих работ не проверяла, спасает ли дружбу звонок.» → Tag «НЕ ПРОВЕРЯЛИ». 551.12 «Но в британской работе Данбара …
  слабели медленнее.» → a thin thread slowly thickens; «18 мес.» (Roberts & Dunbar, 2015) CitationCard small.
- 559.35 «И ещё одно утешение: в среднем круг не пустеет. Как в голландском опросе: кто-то уходит, кто-то приходит.» → SP1 network: nodes
  leave and arrive, count steady (warm). 566.48 «Вопрос только в том, кого вы хотите оставить. И кому … вы назовёте конкретный день.» →
  zoom out of the whole network → ONE node lit from inside (`hot`), a calendar card with a concrete day circled (our design, no dates
  implied as facts).
- 574.48 «Напишите в комментариях одну цифру: сколько галочек у вас вышло, от нуля до четырёх?» → digits 0 1 2 3 4 as big outline numbers
  over a dusk real shot (friends from behind); end ≤ 1 s after the last word (581.30).

## 5. Kit (`studio/src/lib/fb/`, director's; extend with OPTIONAL props only, or copy into `lib/fb/a/` (A) / `lib/fb/b/` (B))
- `theme.ts` — `FB` palette (edge colours = meaning), `TYPE` minima, `clamp`, `lerp`, `rng(seed)` (mulberry32, deterministic).
- `Grade.tsx` — `FbGrade look="campus|window|network|paper|dusk"` (+ `top` for type).
- `Type.tsx` — re-exports `BigNumber`, `ClockPlate`, `Tag`, `Leader`, `rollInt`, `thin` (ws); own `Kicker` (with `out`), `Strike`,
  `Caption` (big sentence ≥ 65 px, `hl` accent word), `Counter` (rolling integer + label).
- `Network.tsx` — **the signature**: `NetBg` (ink world), `makeNet({seed, clusters, k, minDist, maxLen})` (clustered layout + kNN
  pairs → triangles), `NetGraph` (nodes + timed edges; kinds `mutual|ghost|made|broken|oneway|both`; `solidAt` ghost→green with a glow
  pulse; `breakAt` coral snap + retract; `out` fades; nodes `at/out/hot/label/color`; `track` + `nodeTrack` pin nodes to tracked
  walkers), `edgesFrom(pairs, {at, stagger, kindOf})`.
- `Cards.tsx` — `PairGrid` (100 pairs, `lit` turn green one by one), `SelfCheckCard` (title, rows reveal, ticks draw), `CitationCard`
  (paper card: kicker / big / lines — no logos), `SilhouettePair` (two FACELESS figures + a thread of any kind; max 3 scenes in film),
  `Plate` (dark plate for words/numbers over footage).
- `ChapterCard.tsx` — `FbChapterCard` (= ChapterCardV2 + optional `size` for long titles).
- Shared read-only: `lib/Footage` (`Footage` / `Plate`), `lib/DepthPhoto` (2.5D), `lib/CutoutCard`, `lib/OutlineText`, `lib/Edit`
  (`ChapterEdit`, `Shot`), `lib/Transitions`, `lib/bt/BrandBlur` (hide a logo).
- Data: `src/data/fb/*.json` (crowd tracks).

## 6. Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it; scripts send a User-Agent), Coverr (proxy-injected key), Wikimedia Commons only PD/CC
with credit (group photos for SP10: PD, faces blurred anyway), NASA (PD, night lights). Workflow: contact sheet (`tools/fb/pxsheet.py`,
`tools/fb/cvsheet.py`) → `fetch.py … <ss> 0` (raw only) → 8-frame strip with ffmpeg to pick the trim → `fetch.py <px|cv> <id> <name> <ss>
<dur> [speed] fb_cN` → `rm raw/fb/<that file>` (literal path). Every clip goes into `studio/footage.json` via fetch.py (append-only).
Names `cN_<what>`. Tracking for pinned networks: `python3 -I tools/fb/crowdtrack.py public/footage/fb/<clip>.mp4 src/data/fb/<clip>.json
36 dark|points` (check the `.check.jpg`, then delete it). Good queries: «students walking campus», «college dormitory hallway», «moving
boxes stairs», «cafeteria tray», «people walking from above plaza», «timelapse crowd», «footpaths park aerial», «ripples water», «hourglass»,
«city window night», «friends walking sunset back».

## 7. Audio
Voice untouched. ONE continuous music bed `friend_breakup/music_full.wav` (582.3 s, gitignored; built by `tools/fb/music_bed.py` from
Mixkit Stock Music Free License tracks in `friend_breakup/music_src/`, no vocals): 187 «Mountains» (Andrew Ev) film 0–245.8 → 585
«Sonor 07» (Eugenio Mininni) 240.8–427.8 → 598 «We Will Get It» (Eugenio Mininni) 422.7–end (its natural ending closes the film).
Crossfades (5 s) sit under the cards at 245.72 and 427.71. Known: a quiet passage in 598 at film ≈ 509–515 (САМОПРОВЕРКА bands) —
the bed nearly drops out for ~5 s there; the editor may lift it. `tools/fb/mix_audio.py` ducks the bed under the voice, keeps the SFX bus
≥ 18 dB under the voice, low-passes it at 4 kHz, −14 LUFS per chapter window. SFX per chapter: `tools/fb/sfx_fb_cN.py` (copy
`sfx_fb_c0.py`: `thread`, `snap`, ticks, soft beds; NO loud whooshes).

## 8. Render
`BUNDLE=$(pwd)/out/.bundle_fb_a CONC=2 setsid nohup nice -n 10 tools/fb/render_fb.sh fb_cN > out/fb_cN.log 2>&1 &` (ONE worker per builder;
chunks resumable; bundle `node tools/fb/bundle_fb_lowdisk.mjs out/.bundle_fb_a` — hard-links public/, ~no disk; output
`out/episodes/friend_breakup/fb_cN.mp4`; chunks + silent mp4 + bundle deleted at the end, `KEEP_BUNDLE=1` keeps the bundle). Look-dev:
`SERVE_URL=$(pwd)/out/.bundle_fb_a node tools/stills.mjs <dir> FB1-ChapterName:0,45,90 FB1-03-shotName:0`. 2D-only frames render in
≈ 0.5–1 s each (no WebGL): a 75 s chapter ≈ 10–15 min of render.
