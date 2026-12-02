# Builder brief: «Мир без наличных. Вы в минусе?» chapters (step 2)

Two builders work in parallel, autonomously (look-dev stills → fix → render ONCE; no endless tests):
- **Builder A: first half, chapters 1–4** → `cl_c1` СТРАНА ПОЧТИ БЕЗ НАЛИЧНЫХ (66.89–103.49), `cl_c2` ДЕНЬ, КОГДА КАРТЫ ОТКАЗАЛИ
  (103.49–179.25), `cl_c3` РАЗВОРОТ (179.25–292.35), `cl_c4` КТО ПРОИГРЫВАЕТ ПЕРВЫМ (292.35–347.39). A builds SP1–SP14 (3 из 100, the refusal
  sticker, 7 из 10 vs 1 из 2, the software crash + handwritten notice next to OUR terminal, the ATMs that were not refilled, +15 %, the
  envelope + subscribe gag, 20 000 крон, offline card payment ✓, the EU timeline, the ceilings, the 7-day envelope, 25 км, the child's
  purchases) and owns the music pauses at 172.10–179.25 and 286.20–292.35.
- **Builder B: second half, chapters 5–8** → `cl_c5` ЦЕНА УДОБСТВА (347.39–416.84), `cl_c6` ИНДИЯ: ЗА ОДНУ НОЧЬ (416.84–487.65), `cl_c7` А В
  РОССИИ? (487.65–565.30), `cl_c8` ТАК ВЫ В МИНУСЕ? (565.30–621.03, film end). B builds SP15–SP26 (the fee coins, THE CALCULATOR 17 000, the
  honest caveat, rupees grey out overnight, the vendor, half → double, 88 % / 19,7 трлн, three forms of the ruble, three dots, the verdict
  receipt, THE SAME TILL, the extinguisher) and owns the pause at 558.15–565.30.

## RULES (owner, 30.11 + this film)
- **3D: none in this film.** No `ThreeCanvas`, no `lib/bt/Earth`, no `lib/DepthPhoto` (WebGL renders BLACK headless). 2.5D = `lib/cl/Depth25`
  (photo → `tools/depth.py image` → `tools/cl/layers.py` → CSS layers, ≤ 6 s). Real footage, compositing, fast 2D.
- **No character, no figurine.** The viewer is «вы»; «представьте» scenes = hands, backs, silhouettes.
- **No AI images/clips, no news clips, no politicians (no central-bank heads), no legible brands/logos/Latin, no real bank/app UI, no card-
  network marks, no real banknote close-ups (our generic `Banknote`; real cash only far/soft), no identifiable faces in close-up, Russian text
  only on screen.** SCRIPT `big` labels with Latin («Norges Bank», «Riksbank», «NOK», «QJE», «RBI») are written in Russian on screen
  (SCENE_PLAN header).
- Goal: SPEED at the same level. 2D/footage frames render in ≈ 0.5 s (≈ 70 s per 150-frame chunk at CONC=2 while other renders run); a
  chapter should take ≈ 1.5–2 h from plan to mp4.

## Read first, in this order
1. `ru_geo/HANDOFF_MYSL.md` (channel rules; the no-3D decision; AI-stock check), `CLAUDE.md` (no API keys anywhere, owner speaks Russian).
2. `ru_geo/docs/VISUAL_STANDARD.md` — type system, pacing (real 1–3 s, graphics 4–10 s with an event every 1–1.5 s), П2 flash.
3. `ru_geo/cashless/SCENE_PLAN.md` — chapters table, music pauses, rules (§1), set pieces (§2), the built cold open (§3), YOUR chapter shot
   lists (§4), kit (§5), footage (§6), audio + music needs (§7), render (§8). Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/cashless/cl_c0_nomusic.mp4` and source `ru_geo/studio/src/chapters/cl_c0/` (timeline header: how cuts
   sit on pauses/words; `index.tsx` = how the ЧЕК HUD is mounted ONCE over `ChapterEdit` — copy it; `scenes/Real.tsx` = type over footage with
   `Darken`; `scenes/Graphic.tsx` = THE TERMINAL (`TILL` layout, c2 and c8 call back to it), the envelope, ATM → calculator slide). Kit
   board: composition `CL-Kit`. Contact sheet of the cold open: `ru_geo/cashless/review/cl_c0_sheet.jpg`.
5. Script `cashless/SCRIPT.md` (cue lines «>> {...}»: `b` = footage hints, `big` = the EXACT on-screen number + label, `note` = visual
   note, `pause` = music pause), facts `RESEARCH.md`, maths `calc/`, critics and fact-checks `review/`.

## Timing
- Narration `cashless/vo_clone/vo.mp3` (621.05 s) is never changed. Chapter starts (film s / frame): 0 · 66.89/2007 · 103.49/3105 ·
  179.25/5378 · 292.35/8771 · 347.39/10422 · 416.84/12505 · 487.65/14630 · 565.30/16959 · end 621.03 (frame 18631). Chapter local frame 0 =
  FILM_FROM = that frame; TOTAL = next start − FILM_FROM (c1 1098, c2 2273, c3 3393, c4 1651, c5 2083, c6 2125, c7 2329, c8 1672).
- **Cut on `cashless/phrases.txt`** (each paragraph split at its real pauses, with phrase start times). Voice pauses: `cashless/pauses.txt`.
  Word times: `cashless/words.json` ([start, end, word], faster-whisper small; digits as numbers). Paragraph spans:
  `vo_clone/segments.json` (exact). Cut in pauses; with no pause, cut 2–4 frames before a word start. `film.json` captions are estimates —
  never cut on them. `env.json` = voice loudness per frame.
- Chapter card: the first ~1.0 s of each chapter: `Card number="N" title="РАЗВОРОТ" src="cl/…"` from `lib/cl/Ch.tsx` (check the LAST frame;
  long titles → `size` 72) over the chapter's own world blurred. The previous chapter's last shot has `out: "flash"` (П2).
- **ЧЕК HUD**: mount `<ChequeHud filmFrom={FILM_FROM} hide={HUD_HIDE} />` over `<ChapterEdit>` in your `index.tsx` (see cl_c0). The slips
  for the WHOLE film are already in `src/lib/cl/cheque.ts` (A: +УДОБНО 87.62, −СБОЙ ПРОГРАММЫ 112.78, −БАНКОМАТЫ ВСТАЛИ 128.98, +ОПЛАТА БЕЗ
  СВЯЗИ 218.16, −25 КМ ДО НАЛИЧНЫХ 311.58, −ПОКУПКИ ВИДНЫ 333.04; B: −КОМИССИЯ ≈ 17 000 ₽/ГОД 383.00, +МАГАЗИНУ БЕЗОПАСНЕЕ 407.14, +БЫСТРЕЕ
  569.88). Do NOT edit cheque.ts; if a beat must move, report it. Keep all text out of the HUD corner (x 1440–1840, y 70–420) or hide the
  HUD for that shot. Put a soft `paper` SFX on each slip of your chapter. B: in c8 the verdict receipt may take over the HUD (then `hide`).
- **Music pauses** (no voice, no text/numbers, shots every 2–3 s): A: 172.10–179.25, 286.20–292.35; B: 558.15–565.30.

## Project (do not break other episodes)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/cl/index.ts` → `src/cl/ClRoot.tsx` → `src/cl/chapters.ts`. Register
  your chapter there (one import + one array entry; re-read the file right before editing — both builders touch it).
  Never edit `src/Root.tsx`, `src/io/*`, other episodes' chapter folders (`io_*`, `pn_*`, `nd_*`, `c*`, …) or shared lib files
  (`src/lib/*.tsx`, `src/lib/io|pn|nd|fb|ws|as|bt|…`). Import them read-only; to change one, COPY it into `src/lib/cl/a/` (A) or
  `src/lib/cl/b/` (B). The `src/lib/cl/*` kit is the director's: extend with OPTIONAL props only, or copy.
- Your chapter folders: `src/chapters/cl_c1 … cl_c8` (index.tsx + timeline.ts + scenes/, same shape as cl_c0; composition ids
  `CL1-<Name>` …; shot ids `1.01` … → still ids `CL1-01-<shotName>`).
- Gotchas: a CSS `filter` on a parent of `<Footage>` also hits its children — darken with `Darken` in `top`; Footage's own `filter` prop is
  fine for exposure (c0 0.05 animates it per frame for «Пропал свет»). `Footage startFrom` is in FRAMES of the clip. `Counter` rolls integers
  only — «1,2–2,2 %», «19,7 трлн ₽», «≈ −2 п.п.», «99,3 %» use `BigNumber`. `DotGrid` lit indices are grid positions (row-major). Glyphs «✓»/«✕»
  are not in Montserrat — use `Icon check|cross` or `IconChip ok|gone`. `Caption` accent defaults to CARD blue; pass `hlColor` (`CL.cash`,
  `CL.off`, `CL.ok`, `CL.fee`). `Phone` screens are 400×820 logical px. `Bars` fades in at `at` — give it `at` ≤ −6 when it opens a shot.
  `IconRow`/`IconChip` pop in over 9 frames — chips that are the subject of a shot start at `at` ≤ −6. A `Caption` wraps at `width`: check
  the LAST frame for a second line running into the next element (happened in c0 0.06).
- Tools `studio/tools/cl/` (copies of tools/io): `pxsheet.py`, `cvsheet.py`, `pximg.py`, `fetch.py`, `prep_cl.sh`, `layers.py`,
  `film_data.py` (done), `vo_check.py` (done; `WMODEL=medium` for spot checks), `mix_audio.py` (music optional), `sfx_common.py`,
  `sfx_cl_c0.py` (template), `render_cl.sh`, `bundle_cl_lowdisk.mjs`. Shared (read-only): `tools/stills.mjs`, `tools/depth.py`,
  `tools/aifix/check_ai_footage.py`.

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it; `fetch.py`/`pxsheet.py` refuse `isAiGenerated` items), Coverr (proxy key; ids
case-sensitive), Wikimedia Commons PD/CC with credit (was rate-limited 02.12, see SCENE_PLAN §6) via `fetch.py url …`. Workflow: contact sheet
→ `fetch.py px <id> <name> 0 0` (raw only) → 8-frame strip with ffmpeg to pick the trim → `fetch.py px <id> <name> <ss> <dur> [speed] cl_cN`
→ `rm` the literal raw path `raw/cl/px<id>.mp4`. Every clip goes into `studio/footage.json` via fetch.py (re-read it before any manual edit;
the internet_off builders edit it too). Names `cN_<what>`. Stock max 2 uses in the film, different trims; c0 uses are in SCENE_PLAN §1.
Where nothing fits, BUILD the shot (terminal, card, notes, ATM, receipt, calculator, icons, bars). **After adding footage run
`python3 ru_geo/studio/tools/aifix/check_ai_footage.py` from the repo root — no True line for any `cl/` clip.**
**Disk is TIGHT (≈ 4.9 GB free, shared with the internet_off builders)**: keep clips ≤ 8 s, delete raw right after prep, keep ≥ 2 GB free,
never delete other episodes' files or the finished films in `out/episodes/`, never `git clean`.

## Audio
- Music: ONE continuous bed `cashless/music_full.wav` — **not made yet (the director downloads it; moods per film time in SCENE_PLAN §7)**.
  Do not pick or download music yourselves. Until it exists `render_cl.sh` writes `out/episodes/cashless/cl_cN_nomusic.mp4` and keeps the
  silent picture `out/cl_cN/cl_cN_silent.mp4` (rerun later: only the mix + encode run).
- SFX: write `tools/cl/sfx_cl_cN.py` like `sfx_cl_c0.py` (`shots("cl_cN")` reads your timeline; `chip`, `snap`, `beep`, `num`, `paper`,
  `sigh`, `tick`, `hum`, `bed`, soft `whoosh`, `riser`/`hit` only under the chapter flash). `mix_audio.py` keeps the SFX bus ≥ 18 dB under the
  voice, low-passes it, −14 LUFS per chapter. No SFX in the music pauses except beds.

## Render (one worker per builder; CPU is shared (4 cores) with other episodes)
```
cd ru_geo/studio
node tools/cl/bundle_cl_lowdisk.mjs out/.bundle_cl_a            # B: out/.bundle_cl_b — re-bundle after code changes (~20 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_cl_a node tools/stills.mjs <scratch>/stills CL1-01-<shot>:0,40,<last>     # look-dev
BUNDLE=$(pwd)/out/.bundle_cl_a CONC=2 setsid nohup nice -n 10 tools/cl/render_cl.sh cl_c1 > out/cl_c1.log 2>&1 &
```
Poll with short checks. Chunks are resumable (`out/cl_cN/chunks/`). At the end the script mixes audio, writes
`out/episodes/cashless/cl_cN_nomusic.mp4` (keeps `out/cl_cN/cl_cN_silent.mp4`), deletes chunks and the bundle (`KEEP_BUNDLE=1` keeps it).
Run `df -h /` often. Do NOT commit or push git (the director commits). No media in git.

## Checks before render (the owner's defect list — each one happened before)
- empty/dark shot openings → frame 0 of EVERY shot already shows the subject;
- garbled glyphs on held frames → NO split-flap; numbers roll via `Counter`/`rollInt` or appear whole;
- repeated stock → max 2 uses in the film, different trims (check `footage.json` `cl/` records);
- cut-off or overlapping text → ≥ 80 px from edges, nothing overlaps, nothing under the ЧЕК HUD; check the LAST frame of each shot;
- small captions → captions ≥ 38 px, main words ≥ 65 px;
- faces → in passing / far / backs / hands / silhouettes; never a face captioned; elderly, child, vendor: hands/backs only;
- brands/real UI → none: bank names/logos on ATMs, card-network marks, shop chain signs, real app screens, real error screens, YouTube UI;
- money → generic drawn notes for close-ups; no sharp real banknote filling the frame; no dollar-stack/coin-rain/piggy-bank CG clichés;
- off-style stock → no illustrated/AI/CG clips (check `isAiGenerated` + `check_ai_footage.py`);
- slow number-heavy stretches → ≤ 12 s on one graphic, ≤ 2 numbers on screen, every number is an event, footage within ≤ 8 s;
- numbers exactly as narrated, with hedges and «наш расчёт»/«оценка»/«верхняя оценка» where SCRIPT says so;
- Latin on screen → none (labels translated: Банк Норвегии, Центробанк Швеции, научный журнал, Резервный банк Индии, крон);
- 3D → none;
- loud SFX → SFX ≥ 18 dB under the voice (mix_audio.py enforces);
- music pauses → no text, no numbers;
- finale (B) → the SAME till as c0 («НЕТ СВЯЗИ»), «не на 17 тысяч — на целую корзину», the envelope, «да / нет / а зачем»; last image ≤ 1 s
  after 620.45; film ends at 621.03 (frame 18631).

## Report back
Chapter mp4 path / duration / LUFS, shot list as built (one line each), footage used (ids), substitutions vs plan, what still falls short.
