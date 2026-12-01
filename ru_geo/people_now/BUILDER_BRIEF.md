# Builder brief: «Мы остановили время. Где сейчас все 8 миллиардов людей?» chapters (step 2)

Two builders work in parallel, autonomously (look-dev stills → fix → render ONCE; no endless tests):
- **Builder A: first half, chapters 1–3** → `pn_c1` КТО СПИТ (53.91–156.20), `pn_c2` ГОРОД В НЕБЕ (156.20–222.42), `pn_c3` ПОД ЗЕМЛЁЙ И НА
  ВОДЕ (222.42–305.85). A builds SP1 (city clocks over the night map), SP2 (≈ 1 млрд, 11–14 %, 1 из 8), SP3 (97 из 100 → the Americas), SP4
  (8,3 млрд bar: Америки 13 % / Азия 59 %), SP5 (СДВИНЬ СТРЕЛКУ: the clock to 01:00 «7 из 10», to 15:00 «1 из 15»), SP6 (НОЧЬ БЕЖИТ: `utc`
  0→24), SP7 (subscribe gag on the day side, our own button), SP8 (plane glyphs ≈ 1,3 млн, 1,26–1,43), SP9 (Москва → Сочи line), SP10 (160 в
  секунду), SP11 (sky vs metro bars), SP12 (40 %; 5 % = 5 %), SP13 (cruise ship 2.5D + Antarctica < liner).
- **Builder B: second half, chapters 4–7** → `pn_c4` РАБОЧИЙ ПОЛДЕНЬ (305.85–398.00), `pn_c5` САМЫЕ ТИХИЕ ЦИФРЫ (398.00–433.76), `pn_c6`
  ДЕСЯТЬ НАД ВСЕМИ (433.76–489.47), `pn_c7` ВЫ В ЭТОМ КАДРЕ (489.47–585.14, film end). B builds SP14 (work zone 84 % / 8 из 10 + 24-bar chart),
  SP15 (Лагос / Москва / Шанхай 2.5D + clocks), SP16 (the Indian school bell: 900 млн → 0,55 млрд, «> 300 млн ≈ США»), SP17 (beds: Japan >
  12 vs Chad/Niger < 1), SP18 (10 orbit dots vs 130 000; armrest joke), SP19 (real ISS terminator → match-cut to our map line), SP20 (finale
  icons). B also owns the film's ONLY music pause (547.27–559.81, no text) and the finale answer reusing the c0 `Ages` layout.

## RULES (owner, 30.11 + this film)
- **3D: the film's one 3D shot is already in c0 (Earth, 4 s). Builders add ZERO 3D.** No `ThreeCanvas`, no `lib/bt/Earth`, no
  `lib/DepthPhoto` (WebGL renders BLACK in this headless Chromium). 2.5D = `lib/pn/Depth25` (photo → `tools/depth.py image` →
  `tools/pn/layers.py` → CSS layers, ≤ 6 s). Real footage, compositing, fast 2D. The Earth seen «from orbit» in c6 = REAL NASA footage.
- **No character, no figurine.** The viewer is «вы». Astronauts named in the script: names on tags only, no portraits.
- **No AI images, no news clips, no politicians, no suicide/drugs, no brands/logos/Latin legible** (airline tails, cruise-line names on hulls,
  metro signs, NASA/agency patches). **Russian text only on screen.** Hospitals: no patients' faces, no procedures. Births: never; only an
  already-born baby's hand.
- Goal: SPEED at the same level. 2D/footage frames render in ≈ 0.3–1 s; a chapter should take ≈ 1.5–2 h from plan to mp4.

## Read first, in this order
1. `ru_geo/HANDOFF_MYSL.md` (channel rules; last section = the no-3D decision), `CLAUDE.md` (no API keys anywhere, owner speaks Russian).
2. `ru_geo/docs/VISUAL_STANDARD.md` — type system, pacing (real 1–3 s, graphics 4–10 s with an event every 1–1.5 s), П2 flash, «чего не делаем».
3. `ru_geo/people_now/SCENE_PLAN.md` — chapters table, rules (§1), set pieces (§2), the built cold open (§3), YOUR chapter sections (§4), kit
   (§5), footage (§6), audio (§7), render (§8). Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/people_now/pn_c0.mp4`, its contact sheet `ru_geo/people_now/review/pn_c0_contact.jpg` and source
   `ru_geo/studio/src/chapters/pn_c0/` (timeline header: how cuts sit on pauses/words; `scenes/Real.tsx` = type over footage with `Darken`,
   `FreezeFx` + `StopClock` over a crowd, a split frame; `scenes/Graphic.tsx` = `MapFrame` + `NightMap` with chips pinned via `mapXY` (`At`
   helper), dots → map crossfade, the `Ages` layout that c7 must answer). Your chapters must look like the same film. Kit board: `PN-Kit`.
5. Script `people_now/SCRIPT.md` (cue lines «>> {...}»: `b` = footage hints, `big` = the EXACT on-screen number + label, `v` = visual note),
   facts `RESEARCH.md`, maths `calc/calc_out.txt` (sleep per hour of the day, work-zone per hour, schools 14:00/15:00, hospitals), critics and
   fact-checks `review/` (`CHANGES_v3.md`: IATA and the orbit crews rechecked 01.12.2026).

## Timing
- Narration `people_now/vo_clone/vo.mp3` (585.14 s) is never changed. Chapter starts (film s / frame): 0 · 53.91/1617 · 156.20/4686 ·
  222.42/6673 · 305.85/9176 · 398.00/11940 · 433.76/13013 · 489.47/14684 · end 585.14 (frame 17554). Chapter local frame 0 = FILM_FROM =
  that frame; TOTAL = next start frame − FILM_FROM (c1 3069, c2 1987, c3 2503, c4 2764, c5 1073, c6 1671, c7 2870).
- Voice pauses: `people_now/pauses.txt` (silencedetect −38 dB / 0.18 s). Word times: `people_now/words.json` ([start, end, word],
  faster-whisper small; digits as numbers; known harmless ASR slips are listed in SCENE_PLAN header). Cut in pauses; when a sentence has no
  pause, cut 2–4 frames before a word start. SCENE_PLAN §4 times are ASR sentence spans ± 0.2 s — re-check. `film.json` captions are
  estimates — never cut on them. `env.json` = voice loudness per frame.
- Chapter card: the first ~1.0 s of each chapter: `PnChapterCard` (`lib/pn/Type.tsx`, number + title; long titles `size={84}`, check the
  last frame) with bg = the chapter's own world blurred. The previous chapter's last shot has `out: "flash"` (П2).
- **One music pause** (B, c7): 547.27–559.81 — no voice, no text, slow push on the hands; the bed swells +3 dB there.

## Project (do not break other episodes)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/pn/index.ts` → `src/pn/PnRoot.tsx` → `src/pn/chapters.ts`.
  Register your chapter there (one import + one array entry; re-read the file right before editing — both builders touch it).
  Never edit `src/Root.tsx`, `src/nd/*`, `src/nh/*`, `src/chapters/index.ts`, other episodes' chapter folders (`c*`, `as_*`, `fb_*`, `bt_*`,
  `hg_*`, `ws_*`, `nh_*`, `nd_*` — a no_diploma builder is working there NOW) or shared lib files (`src/lib/*.tsx`, `src/lib/as|fb|bt|ws|hg|
  nh|nd|b*|three/…`). Import them read-only; to change one, COPY it into `src/lib/pn/a/` (A) or `src/lib/pn/b/` (B). The `src/lib/pn/*.tsx`
  kit is the director's: extend with OPTIONAL props only, or copy.
- Your chapter folders: `src/chapters/pn_c1 … pn_c7` (index.tsx + timeline.ts + scenes/, same shape as pn_c0; composition ids
  `PN1-<Name>` … `PN7-<Name>`; shot ids `1.01`, `1.02` … → still ids `PN1-01-<shotName>`).
- Kit `src/lib/pn/` (SCENE_PLAN §5): `PnGrade`, `PnBg`, `Darken`; `NightMap`, `MapFrame`, `mapXY`, `isNight`; `StopClock`, `CityClock`,
  `FreezeFx`; `Icon`, `IconChip`, `IconRow`; `DotGrid`; `Bars`; `Depth25`; via `Type.tsx`: `Kicker`/`Strike`/`Caption`/`Counter`/`BigNumber`/
  `Tag`/`Leader`/`rollInt`/`CitationCard`/`Plate`/`PnChapterCard`/`OutlineText`; palette `PN`; `MOMENT`; `kf`.
- Gotchas: a CSS `filter` on a parent of `<Footage>` also hits its children — darken with `Darken` in `top`; Footage's own `filter` prop is
  fine for exposure (c0 0.02 lifts a dark cabin with `brightness(1.9)`). `NightMap` is ~0.4 s/frame; `utc` can be animated per frame (the
  night polygon is recomputed); `MapFrame` map width is 2160 — use `mapXY(lat, lon, 2160)` for anything pinned inside it. Zoom > 2.6 is soft
  (texture limit). `Counter` rolls integers only — for «1,26–1,43 млн», «0,55 млрд», «11–14 %» use `BigNumber` (appears whole). `DotGrid`
  lit indices are positions in the grid (row-major). Glyphs «✓»/«✕»/«☾»/«☀» are not in Montserrat — draw them (`Icon check|cross|moon|sun`).
  `Caption` accent defaults to sky cyan; pass `hlColor` (e.g. `PN.under`, `PN.life`).
- Tools `studio/tools/pn/` (copies of tools/nd adapted to people_now): `pxsheet.py`, `cvsheet.py` (video search → contact sheet), `pximg.py`
  (Pixabay PHOTO search → sheet; `get` downloads a pick, refuses AI), `fetch.py` (`px` / `cv` / `url` → `public/footage/pn/<name>.mp4` at
  CRF 23 + append to `footage.json`; refuses AI-tagged clips), `prep_pn.sh`, `layers.py` (2.5D layers), `film_data.py`, `vo_check.py` (done;
  `WMODEL=medium` for spot checks), `music_bed.py` (done), `mix_audio.py`, `sfx_common.py`, `sfx_pn_c0.py` (template), `render_pn.sh`,
  `bundle_pn_lowdisk.mjs`. Shared (read-only): `tools/stills.mjs`, `tools/depth.py`.

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it), Coverr (proxy-injected key; ids are case-sensitive), Wikimedia Commons only PD/CC with
credit, NASA (public domain) via `fetch.py url …`. Workflow: contact sheet → `fetch.py px <id> <name> 0 0` (raw only) → 8-frame strip with
ffmpeg to pick the trim → `fetch.py px <id> <name> <ss> <dur> [speed] pn_cN` → `rm` the literal raw path `raw/pn/px<id>.mp4` (globs in rm are
blocked by the safety check). Photos for 2.5D: `pximg.py get <dir> <id> <file>` → crop 16:9, upscale to 1920×1080 → `python3 -I tools/depth.py
image <img> <depth.png>` → `python3 -I tools/pn/layers.py <img> <depth.png> public/img/pn/<name>`. Every clip goes into `studio/footage.json`
via fetch.py (stays valid JSON; re-read it before any manual edit — the no_diploma builders write to it too). Names `cN_<what>`. Stock max 2
uses in the film, different trims; c0 uses are in SCENE_PLAN §1. Where nothing fits, BUILD the shot (map, dots, clocks, icons, bars).
**Disk is TIGHT (≈ 3.8 GB free, shared with a no_diploma render)**: keep clips ≤ 8 s, delete raw right after prep, keep ≥ 2 GB free.

## Audio
- Music: ONE continuous bed `people_now/music_full.wav` (done; gitignored; credits in `tools/pn/music_bed.py`) — do not replace it per chapter.
- SFX: write `tools/pn/sfx_pn_cN.py` like `sfx_pn_c0.py` (`shots("pn_cN")` reads your timeline; `chip`, `num`, `tick`, `pop`, `hum`, `bed`,
  `thump`, soft `whoosh`, `riser`/`hit` only under the chapter flash). `mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice, low-passes
  it, −14 LUFS per chapter. c7: NO SFX in the music pause.

## Render (one worker per builder; CPU is shared (4 cores) with other episodes)
```
cd ru_geo/studio
node tools/pn/bundle_pn_lowdisk.mjs out/.bundle_pn_a            # B: out/.bundle_pn_b — re-bundle after code changes (~20 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_pn_a node tools/stills.mjs <scratch>/stills PN1-01-<shot>:0,40,<last>     # look-dev
BUNDLE=$(pwd)/out/.bundle_pn_a CONC=2 setsid nohup nice -n 10 tools/pn/render_pn.sh pn_c1 > out/pn_c1.log 2>&1 &
```
Poll with short checks (Bash calls < 2 min). Chunks are resumable (`out/pn_cN/chunks/`). At the end the script mixes audio, writes
`out/episodes/people_now/pn_cN.mp4`, and deletes chunks, the silent mp4 and the bundle (`KEEP_BUNDLE=1` keeps it). Run `df -h /` often;
delete your raw downloads right after prep; never delete other episodes' files and never touch `node_modules`. Do NOT commit or push git
(the director commits). No media in git (`vo_clone/vo.mp3`, `vo_clone/c/`, `*.wav`, `music_src/` are ignored).

## Checks before render (the owner's defect list — each one happened before)
- empty/dark shot openings → frame 0 of EVERY shot already shows the subject (check stills at frame 0; lift dark clips);
- garbled glyphs on held frames → NO split-flap; numbers roll via `Counter`/`rollInt` or appear whole;
- repeated stock → max 2 uses in the film, different trims (check `footage.json` `pn/` records + SCENE_PLAN §1 list);
- cut-off or overlapping text → ≥ 80 px from edges, nothing overlaps; check the LAST frame of each shot (map pins near the frame edge!);
- small captions → captions ≥ 38 px, main words ≥ 65 px (`Caption` default 72);
- faces → in passing / far / backs / hands / silhouettes; sleepers only as silhouettes; no astronaut portraits; never a face captioned;
- brands → none: airline tails, cruise names, metro signs, shop signs, agency patches, news, politicians (`BrandBlur` if a clip is otherwise perfect);
- off-style stock → no illustrated/AI clips, no anime, no glossy stock-smile clichés;
- slow number-heavy stretches → ≤ 12 s on one graphic, ≤ 2 numbers on screen, every number is an event, footage within ≤ 8 s;
- numbers exactly as narrated, with hedges («примерно», «около», «почти», «больше», «≈») and «наш расчёт»/«наша модель» where SCRIPT says so;
- Latin on screen → none (ИАТА, МОТ, ЮНЕСКО, ООН in Russian; no «WPP» in big type);
- 3D → none (the one 3D shot is c0's);
- loud SFX → SFX ≥ 18 dB under the voice (mix_audio.py enforces), soft low-passed sounds only, one soft hit per chapter flash;
- medical (B, c5) → no patients, no procedures; births (B, c7) → only a baby's hand;
- finale (B) → answers the c0 `Ages` layout; music pause 547.27–559.81 without text; last image ≤ 1 s after «…одно слово.»; film ends at 585.14.

## Report back
Chapter mp4 path / duration / LUFS, shot list as built (one line each), footage used (ids), substitutions vs plan, what still falls short.
