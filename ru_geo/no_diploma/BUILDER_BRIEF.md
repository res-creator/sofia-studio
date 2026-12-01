# Builder brief: «Требовать диплом перестали. А без диплома всё равно не берут» chapters (step 2)

Two builders work in parallel, autonomously (look-dev stills → fix → render ONCE; no endless tests):
- **Builder A: first half, chapters 1–3** → `nd_c1` БУМАЖНЫЙ ПОТОЛОК (65.41–138.73), `nd_c2` ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА (138.73–223.28),
  `nd_c3` ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ (223.28–287.64). A builds SP2 (62 of 100 dots + the crimson «бумажный потолок» bar), SP3 (logistics bars
  76 % / 46 %, 3 of 4 ads ✕), SP4 (US tile map: Maryland first, 20+ states), SP5 (the channel's own ad, subscribe gag), **all three TWIN scenes**
  SP6, SP7 (TWIN 1 doors, TWIN 2 coin counter → ≈ 23 000 $ наш расчёт) and SP9 (TWIN 3 «ВЫ» steps ahead), the $ → ₽ tag (+4 600 $ → ≈ 31 500 ₽),
  SP8 (stair of doors), SP10 (error bar 4–23 %, draft 6 000 → 4 600 $), SP11 (two desks, graduate paid more).
- **Builder B: second half, chapters 4–7** → `nd_c4` ОДИН ИЗ СЕМИСОТ (287.64–374.41), `nd_c5` А В РОССИИ? (374.41–455.73), `nd_c6` ГДЕ ДИПЛОМ
  НЕ ОБОЙТИ (455.73–523.46), `nd_c7` ЦЕНА ОДНОЙ СТРОЧКИ (523.46–567.70, film end). B builds SP12 (+1 на 100 → pull-back → 1 из 700), SP13 (37 /
  45 / 18 %, the «Диплом не требуется. Но очень приветствуется» rewrite), SP14 (the line stays in a head), SP15 (+25 %, 58 / 48 %), SP16 (Russia:
  +70–75 %, the 212 → 344 ₽/ч ladder, 28 %), SP17 (law plates: doctor, ГИП, US licence 21,6 %, electrician), SP18 (finale: the c0 ad + the ⌫ key,
  the line's outline stays). **B uses NO twin figures** (quota used up by A).

## RULES (owner, 30.11 + this film)
- **Zero 3D.** No `ThreeCanvas`, no `lib/DepthPhoto` (WebGL renders BLACK in this headless Chromium). 2.5D = `lib/nd/Depth25` (photo →
  `tools/depth.py image` → `tools/nd/layers.py` → CSS layers, ≤ 6 s). Real footage, compositing, fast 2D.
- No character / figurine except the faceless «ДВОЙНИК» pair in exactly 3 scenes (A). The viewer is «вы».
- **No AI images, no news clips, no politicians, no suicide/drugs, no brands/logos legible, no real job-site or app UI** — every vacancy is
  OUR `JobAd`. **Russian text only on screen.** Medical shots: no blood, no incisions, no patient on the table.
- Goal: SPEED at the same level. 2D/footage frames render in ≈ 0.3–1 s; a chapter should take ≈ 1.5–2 h from plan to mp4.

## Read first, in this order
1. `ru_geo/HANDOFF_MYSL.md` (channel rules; last section = the no-3D decision), `CLAUDE.md` (no API keys anywhere, owner speaks Russian).
2. `ru_geo/docs/VISUAL_STANDARD.md` — type system, pacing (real 1–3 s, graphics 4–10 s with an event every 1–1.5 s), П2 flash, «чего не делаем».
3. `ru_geo/no_diploma/SCENE_PLAN.md` — chapters table, rules (§1), set pieces (§2), the built cold open (§3), YOUR chapter sections (§4), kit
   (§5), footage (§6), audio (§7), render (§8). Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/no_diploma/nd_c0.mp4`, its contact sheet `ru_geo/no_diploma/review/nd_c0_contact.jpg` and source
   `ru_geo/studio/src/chapters/nd_c0/` (timeline header: how cuts sit on pauses/words; `scenes/Real.tsx` = type over footage with a `Darken`
   layer, `DotGrid` over a crowd; `scenes/Graphic.tsx` = the `AD` constant (ad layout reused by c7!), the job ad, the ⌫ key, two ads + 5-year
   ruler, citation card + counter, door chip, price strip). Your chapters must look like the same film. Kit look-dev board: composition `ND-Kit`.
5. Script `no_diploma/SCRIPT.md` (cue lines «>> {...}»: `b` = footage hints, `big` = the EXACT on-screen number + label, `note` = TWIN / medical
   / finale instructions), facts `RESEARCH.md` («Источники подписей v2»), maths `calc/calc_out.txt`, critics/fact-check `review/`.

## Timing
- Narration `no_diploma/vo_clone/vo.mp3` (567.70 s) is never changed. Chapter starts (film s / frame): 0 · 65.41/1962 · 138.73/4162 ·
  223.28/6698 · 287.64/8629 · 374.41/11232 · 455.73/13672 · 523.46/15704 · end 567.70 (frame 17031). Chapter local frame 0 = FILM_FROM =
  round(start × 30); TOTAL = next start frame − FILM_FROM (c1 2200, c2 2536, c3 1931, c4 2603, c5 2440, c6 2032, c7 1327).
- Voice pauses: `no_diploma/pauses.txt` (silencedetect −38 dB / 0.18 s). Word times: `no_diploma/words.json` ([start, end, word], faster-whisper
  small; digits as numbers; «Нэйчер» → «Nature»; «ай-ти» → «IT»; «Росстата» sometimes «Ростата»). Cut in pauses; when a sentence has no pause,
  cut 2–4 frames before a word start. SCENE_PLAN §4 times are ASR sentence spans ± 0.2 s — re-check. `film.json` captions are estimates —
  never cut on them. `env.json` = voice loudness per frame.
- Chapter card: the first ~1.0 s of each chapter: `NdChapterCard` (`lib/nd/Type.tsx`, number + title; long titles `size={80}`–`{84}`, check the
  last frame) with bg = the chapter's own world blurred. The previous chapter's last shot has `out: "flash"` (П2).
- No music pauses in this film.

## Project (do not break other episodes)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/nd/index.ts` → `src/nd/NdRoot.tsx` → `src/nd/chapters.ts`.
  Register your chapter there (one import + one array entry; re-read the file right before editing — both builders touch it).
  Never edit `src/Root.tsx`, `src/nh/*`, `src/chapters/index.ts`, other episodes' chapter folders (`c*`, `as_*`, `fb_*`, `bt_*`, `hg_*`, `ws_*`,
  `nh_*`) or shared lib files (`src/lib/*.tsx`, `src/lib/as|fb|bt|ws|hg|nh|b*|three/…`). Import them read-only; to change one, COPY it into
  `src/lib/nd/a/` (A) or `src/lib/nd/b/` (B). The `src/lib/nd/*.tsx` kit is the director's: extend with OPTIONAL props only, or copy.
- Your chapter folders: `src/chapters/nd_c1 … nd_c7` (index.tsx + timeline.ts + scenes/, same shape as nd_c0; composition ids
  `ND1-<Name>` … `ND7-<Name>`; shot ids `1.01`, `1.02` … → still ids `ND1-01-<shotName>`).
- Kit `src/lib/nd/` (SCENE_PLAN §5): `NdGrade`, `NdBg`, `Darken`; `JobAd`; `DeleteKey` (c0/c7 only); `TwinPair`, `Figure` (A only);
  `DotGrid`; `UsdRubTag`, `Bars`, `PriceTag`, `Stamp`; `Icon`, `IconChip`, `IconRow`; `Depth25`; via `Type.tsx`:
  `Kicker`/`Strike`/`Caption`/`Counter`/`BigNumber`/`ClockPlate`/`Tag`/`Leader`/`rollInt`/`thin`/`CitationCard`/`Plate`/`NdChapterCard`/
  `OutlineText`; palette `ND` (line crimson, open green, grad blue, twin grey, rub gold, law steel; lime = numbers only); `kf`; `CBR`.
- Gotchas: a CSS `filter` on `<Footage>` also hits its children — darken with `Darken` in `top`. `Counter` rolls integers only — for
  «+70–75 %», «21,6 %», «≈ 31 500 ₽» use `BigNumber` / `UsdRubTag` (appear whole). `JobAd` at `scale` < 0.65 → its text is < 38 px: restate the
  line that matters in big type. `JobAd eraseAt` collapses the row unless `ghost` or `replace`. `DotGrid` lit indices are positions in the
  grid (row-major); pick ones away from overlapping text. Glyphs «✓»/«✕» are not in Montserrat — draw them (`Icon check|cross`, `IconChip gone`).
  `TwinPair` labels sit close to the door tops when `doors` is on (move `y` or shorten labels).
- Tools `studio/tools/nd/` (copies of tools/nh adapted to no_diploma): `pxsheet.py`, `cvsheet.py` (video search → contact sheet), `pximg.py`
  (Pixabay PHOTO search → sheet; `get` downloads a pick, refuses AI), `fetch.py` (`px` / `cv` / `url` → `public/footage/nd/<name>.mp4` at CRF 23 +
  append to `footage.json`; refuses AI-tagged clips), `prep_nd.sh`, `layers.py` (2.5D layers), `film_data.py`, `vo_check.py` (done; `WMODEL=medium`
  for spot checks), `music_bed.py` (done), `mix_audio.py`, `sfx_common.py`, `sfx_nd_c0.py` (template), `render_nd.sh`, `bundle_nd_lowdisk.mjs`.
  Shared (read-only): `tools/stills.mjs`, `tools/depth.py`.

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it), Coverr (proxy-injected key), Wikimedia Commons only PD/CC with credit (`fetch.py url …`).
Workflow: contact sheet → `fetch.py px <id> <name> 0 0` (raw only) → 8-frame strip with ffmpeg to pick the trim → `fetch.py px <id> <name> <ss>
<dur> [speed] nd_cN` → `rm` the literal raw path `raw/nd/px<id>.mp4` (globs in rm are blocked by the safety check). Photos for 2.5D: `pximg.py get
<dir> <id> <file>` → crop 16:9, upscale to 1920×1080 → `python3 -I tools/depth.py image <img> <depth.png>` → `python3 -I tools/nd/layers.py
<img> <depth.png> public/img/nd/<name>`. Every clip goes into `studio/footage.json` via fetch.py (stays valid JSON). Names `cN_<what>`. Stock
max 2 uses in the film, different trims; c0 uses are in SCENE_PLAN §1 (4723 and 201 are already used twice). Where nothing fits, BUILD the shot
(ad, dots, chips, bars, paper card).

## Audio
- Music: ONE continuous bed `no_diploma/music_full.wav` (done; gitignored; credits in `tools/nd/music_bed.py`) — do not replace it per chapter.
- SFX: write `tools/nd/sfx_nd_cN.py` like `sfx_nd_c0.py` (`shots("nd_cN")` reads your timeline; `keyclick`, `chip`, `paper`, `coin`, `tick`,
  `pop`, `bed`, `thump`, soft `whoosh`, `riser`/`hit` only under the chapter flash). `mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice,
  low-passes it, −14 LUFS per chapter.

## Render (one worker per builder; CPU is shared (4 cores) with other episodes; disk is TIGHT (≈ 3 GB free) — keep ≥ 2 GB)
```
cd ru_geo/studio
node tools/nd/bundle_nd_lowdisk.mjs out/.bundle_nd_a            # B: out/.bundle_nd_b — re-bundle after code changes (~20 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_nd_a node tools/stills.mjs <scratch>/stills ND1-01-<shot>:0,40,<last>     # look-dev
BUNDLE=$(pwd)/out/.bundle_nd_a CONC=2 setsid nohup nice -n 10 tools/nd/render_nd.sh nd_c1 > out/nd_c1.log 2>&1 &
```
Poll with short checks (Bash calls < 2 min). Chunks are resumable (`out/nd_cN/chunks/`). At the end the script mixes audio, writes
`out/episodes/no_diploma/nd_cN.mp4`, and deletes chunks, the silent mp4 and the bundle (`KEEP_BUNDLE=1` keeps it). Run `df -h /` often;
delete your raw downloads right after prep; never delete other episodes' files and never touch `node_modules`. Do NOT commit or push
git (the director commits). No media in git (`vo_clone/vo.mp3`, `vo_clone/c/`, `*.wav`, `music_src/` are ignored).

## Checks before render (the owner's defect list — each one happened before)
- empty/dark shot openings → frame 0 of EVERY shot already shows the subject (check stills at frame 0);
- garbled glyphs on held frames → NO split-flap; numbers roll via `Counter`/`rollInt` or appear whole;
- repeated stock → max 2 uses in the film, different trims (check `footage.json` `nd/` records + SCENE_PLAN §1 list);
- cut-off or overlapping text → ≥ 80 px from edges, nothing overlaps; check the LAST frame of each shot;
- small captions → captions ≥ 38 px, main words ≥ 65 px (`Caption` default 72);
- faces → in passing / far / backs / hands; never a face captioned as a person; TWIN figures faceless, 3 scenes only (A);
- brands → none: no logos, laptop logos, shop signs, job-site/app UIs, university crests, news, politicians (`BrandBlur` if a clip is otherwise perfect);
- off-style stock → no handshake-with-a-grin business clichés, no illustrated/AI clips, no anime;
- slow number-heavy stretches → ≤ 12 s on one graphic, ≤ 2 numbers on screen, every number is an event, footage within ≤ 8 s;
- numbers exactly as narrated, with hedges («примерно», «почти», «больше», «≈») and «наш расчёт» where SCRIPT says so; one CBR rate (82,2732, 28.11.2026);
- Latin on screen → none (Nature → «Нэйчер», HeadHunter → «ХэдХантер», IT → «айти»);
- 3D → none;
- loud SFX → SFX ≥ 18 dB under the voice (mix_audio.py enforces), soft low-passed sounds only, one soft hit per chapter flash;
- medical (B, c6) → no blood, no incisions, no patient on the table;
- finale (B) → the c0 ad layout (`AD` from `nd_c0/scenes/Graphic.tsx`) and the ⌫ key; last image ≤ 1 s after «…одно слово.»; film ends at 567.70.

## Report back
Chapter mp4 path / duration / LUFS, shot list as built (one line each), footage used (ids), substitutions vs plan, what still falls short.
