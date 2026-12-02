# Builder brief: «Интернет выключили на сутки. Что сломается первым?» chapters (step 2)

Two builders work in parallel, autonomously (look-dev stills → fix → render ONCE; no endless tests):
- **Builder A: first half, chapters 1–4** → `io_c1` 00:00 · ТИШИНА (53.13–112.33), `io_c2` 07:00 · КАК ДОБРАТЬСЯ (112.33–168.69), `io_c3`
  09:00 · КАРТА НЕ ПРОХОДИТ (168.69–264.24), `io_c4` 11:00 · АЭРОПОРТ И БОЛЬНИЦА (264.24–349.41). A builds SP1–SP12 (phone goes silent,
  6+ часов, the fortress, taxi + map, wallet shake + subscribe gag, THE TERMINAL scene, 2 000 в секунду, −55 %, the ATM, 8,5 млн error
  cards, the handwritten boarding pass, the clinic) and owns the music pauses at 105.18–112.33 and 342.26–349.41.
- **Builder B: second half, chapters 5–8** → `io_c5` 14:00 · ОБЛАКО УПАЛО (349.41–405.36), `io_c6` 18:00 · ЧТО РАБОТАЕТ (405.36–502.21),
  `io_c7` 22:00 · ЦЕНА ОДНИХ СУТОК (502.21–580.96), `io_c8` 24:00 · СЕТЬ ВЕРНУЛАСЬ (580.96–631.37, film end). B builds SP13–SP22 (the cloud,
  the bed callback, chalk, radio, what works, Tonga «одна нить», the price of a day, «не пропадут, а отложатся», 100 messages, THE RULE with
  three snapping lines, the wallet finale) and owns the pauses at 402.21–405.36 and 426.97–432.53.

## RULES (owner, 30.11 + this film)
- **3D: none in this film.** No `ThreeCanvas`, no `lib/bt/Earth`, no `lib/DepthPhoto` (WebGL renders BLACK headless). 2.5D = `lib/io/Depth25`
  (photo → `tools/depth.py image` → `tools/io/layers.py` → CSS layers, ≤ 6 s). Real footage, compositing, fast 2D.
- **No character, no figurine.** The viewer is «вы».
- **No AI images/clips, no news clips, no politicians, no real company names or logos on screen (they are unnamed in the narration too), no
  real app/OS/YouTube UI (only our drawn `Phone` screens, `PayTerminal`, `SubscribeCard`), no legible brands/Latin.** Russian text only on
  screen («Mediascope» → «Медиаскоп»; «Deloitte» → «оценка консалтинговой компании»). Hospitals: no patients, no procedures. Tonga: no
  ruins close-up, no victims.
- Goal: SPEED at the same level. 2D/footage frames render in ≈ 0.2–0.5 s; a chapter should take ≈ 1.5–2 h from plan to mp4.

## Read first, in this order
1. `ru_geo/HANDOFF_MYSL.md` (channel rules; the no-3D decision), `CLAUDE.md` (no API keys anywhere, owner speaks Russian).
2. `ru_geo/docs/VISUAL_STANDARD.md` — type system, pacing (real 1–3 s, graphics 4–10 s with an event every 1–1.5 s), П2 flash.
3. `ru_geo/internet_off/SCENE_PLAN.md` — chapters table, music pauses, rules (§1), set pieces (§2), the built cold open (§3), YOUR chapter
   sections (§4), kit (§5), footage (§6), audio (§7), render (§8). Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/internet_off/io_c0*.mp4` and source `ru_geo/studio/src/chapters/io_c0/` (timeline header: how cuts
   sit on pauses/words; `index.tsx` = how the HUD is mounted ONCE over `ChapterEdit` — copy it; `scenes/Real.tsx` = type over footage with
   `Darken`; `scenes/Graphic.tsx` = `AskLink` bed → data centre, `PayTerminal`, the big `Wallet` that flies into the HUD — c5 and c8 call back
   to these layouts). Kit board: composition `IO-Kit`.
5. Script `internet_off/SCRIPT.md` (cue lines «>> {...}»: `b` = footage hints, `big` = the EXACT on-screen number + label, `note` = visual
   note, `pause` = music pause), facts `RESEARCH.md`, maths `calc/`, critics and fact-checks `review/`.

## Timing
- Narration `internet_off/vo_clone/vo.mp3` (631.37 s) is never changed. Chapter starts (film s / frame): 0 · 53.13/1594 · 112.33/3370 ·
  168.69/5061 · 264.24/7927 · 349.41/10482 · 405.36/12161 · 502.21/15066 · 580.96/17429 · end 631.37 (frame 18941). Chapter local frame 0 =
  FILM_FROM = that frame; TOTAL = next start − FILM_FROM (c1 1776, c2 1691, c3 2866, c4 2555, c5 1679, c6 2905, c7 2363, c8 1512).
- Voice pauses: `internet_off/pauses.txt`. Word times: `internet_off/words.json` ([start, end, word], faster-whisper small; digits as numbers).
  Paragraph spans: `vo_clone/segments.json` (exact). Cut in pauses; with no pause, cut 2–4 frames before a word start. `film.json` captions
  are estimates — never cut on them. `env.json` = voice loudness per frame.
- Chapter card: the first ~1.0 s of each chapter: `IoChapterCard number="N" title="07:00 · КАК ДОБРАТЬСЯ" size={84}` (check the LAST frame)
  with bg = the chapter's own world blurred. The previous chapter's last shot has `out: "flash"` (П2).
- **HUD**: mount `<IoHud filmFrom={FILM_FROM} hide={HUD_HIDE} />` over `<ChapterEdit>` in your `index.tsx` (see io_c0). The clock keys and
  wallet events for the WHOLE film are already in `src/lib/io/clock.ts` (clock spins in the music pauses, jumps on cards, freezes in the
  subscribe gag; wallet shakes 156.3/158.5 s, glows 258.4/624.3 s, shrinks 439.2 s). Do NOT edit clock.ts; if a beat must move, report it.
  Keep all text out of the HUD corner (x 1500–1840, y 80–320) or hide the HUD for that shot.
- **Music pauses** (no voice, no text/numbers, shots every 2–3 s): A: 105.18–112.33, 342.26–349.41; B: 402.21–405.36, 426.97–432.53.

## Project (do not break other episodes)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/io/index.ts` → `src/io/IoRoot.tsx` → `src/io/chapters.ts`. Register
  your chapter there (one import + one array entry; re-read the file right before editing — both builders touch it).
  Never edit `src/Root.tsx`, `src/pn/*`, other episodes' chapter folders (`pn_*`, `nd_*`, `c*`, …) or shared lib files (`src/lib/*.tsx`,
  `src/lib/pn|nd|fb|ws|as|bt|…`). Import them read-only; to change one, COPY it into `src/lib/io/a/` (A) or `src/lib/io/b/` (B). The
  `src/lib/io/*` kit is the director's: extend with OPTIONAL props only, or copy.
- Your chapter folders: `src/chapters/io_c1 … io_c8` (index.tsx + timeline.ts + scenes/, same shape as io_c0; composition ids
  `IO1-<Name>` …; shot ids `1.01` … → still ids `IO1-01-<shotName>`).
- Gotchas: a CSS `filter` on a parent of `<Footage>` also hits its children — darken with `Darken` in `top`; Footage's own `filter` prop is
  fine for exposure. `Counter` rolls integers only — «1–1,9 %», «6–11 млрд ₽», «≈ 8,5 млн» use `BigNumber`. `DotGrid` lit indices are grid
  positions (row-major). Glyphs «✓»/«✕» are not in Montserrat — use `Icon check|cross` or `IconChip ok|gone`. `Caption` accent defaults to
  NET cyan; pass `hlColor` (`IO.off`, `IO.works`, `IO.cash`). `Phone` screens are 400×820 logical px inside the device. `AskLink` coordinates
  are frame px; its far chip greys out automatically on `breakAt`.
- Tools `studio/tools/io/` (copies of tools/pn): `pxsheet.py`, `cvsheet.py`, `pximg.py`, `fetch.py`, `prep_io.sh`, `layers.py`,
  `film_data.py` (done), `vo_check.py` (done; `WMODEL=medium` for spot checks), `mix_audio.py`, `sfx_common.py`, `sfx_io_c0.py` (template),
  `render_io.sh`, `bundle_io_lowdisk.mjs`. Shared (read-only): `tools/stills.mjs`, `tools/depth.py`.

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it), Coverr (proxy key; ids case-sensitive), Wikimedia Commons PD/CC with credit, NASA (PD)
via `fetch.py url …`. Workflow: contact sheet → `fetch.py px <id> <name> 0 0` (raw only) → 8-frame strip with ffmpeg to pick the trim →
`fetch.py px <id> <name> <ss> <dur> [speed] io_cN` → `rm` the literal raw path `raw/io/px<id>.mp4`. Every clip goes into `studio/footage.json`
via fetch.py (re-read it before any manual edit). Names `cN_<what>`. Stock max 2 uses in the film, different trims; c0 uses are in
SCENE_PLAN §1. Where nothing fits, BUILD the shot (phone, terminal, links, icons, bars).
**Disk is TIGHT (≈ 3 GB free)**: keep clips ≤ 8 s, delete raw right after prep, keep ≥ 2 GB free, never delete other episodes' files or the
finished films in `out/episodes/`.

## Audio
- Music: ONE continuous bed `internet_off/music_full.wav` — **not made yet (waits for the owner's OK on the source)**. Until it exists,
  `render_io.sh` renders the picture and stops at the mix (chunks stay, rerun later to finish). Do not pick music yourselves.
- SFX: write `tools/io/sfx_io_cN.py` like `sfx_io_c0.py` (`shots("io_cN")` reads your timeline; `chip`, `snap`, `ok`, `num`, `tick`, `hum`,
  `bed`, soft `whoosh`, `riser`/`hit` only under the chapter flash). `mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice, low-passes it,
  −14 LUFS per chapter. No SFX in the music pauses except beds.

## Render (one worker per builder; CPU is shared (4 cores) with other episodes)
```
cd ru_geo/studio
node tools/io/bundle_io_lowdisk.mjs out/.bundle_io_a            # B: out/.bundle_io_b — re-bundle after code changes (~20 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_io_a node tools/stills.mjs <scratch>/stills IO1-01-<shot>:0,40,<last>     # look-dev
BUNDLE=$(pwd)/out/.bundle_io_a CONC=2 setsid nohup nice -n 10 tools/io/render_io.sh io_c1 > out/io_c1.log 2>&1 &
```
Poll with short checks. Chunks are resumable (`out/io_cN/chunks/`). At the end the script mixes audio, writes
`out/episodes/internet_off/io_cN.mp4`, and deletes chunks, the silent mp4 and the bundle (`KEEP_BUNDLE=1` keeps it). Run `df -h /` often.
Do NOT commit or push git (the director commits). No media in git.

## Checks before render (the owner's defect list — each one happened before)
- empty/dark shot openings → frame 0 of EVERY shot already shows the subject;
- garbled glyphs on held frames → NO split-flap; numbers roll via `Counter`/`rollInt` or appear whole;
- repeated stock → max 2 uses in the film, different trims (check `footage.json` `io/` records);
- cut-off or overlapping text → ≥ 80 px from edges, nothing overlaps, nothing under the HUD; check the LAST frame of each shot;
- small captions → captions ≥ 38 px, main words ≥ 65 px;
- faces → in passing / far / backs / hands / silhouettes; never a face captioned;
- brands/real UI → none: company names, logos, server vendor badges, airline liveries, real app screens, YouTube UI;
- off-style stock → no illustrated/AI/CG clips, no hacker-in-hoodie, no glossy stock-smile clichés;
- slow number-heavy stretches → ≤ 12 s on one graphic, ≤ 2 numbers on screen, every number is an event, footage within ≤ 8 s;
- numbers exactly as narrated, with hedges and «наш расчёт»/«оценка»/«ориентир» where SCRIPT says so;
- Latin on screen → none;
- 3D → none;
- loud SFX → SFX ≥ 18 dB under the voice (mix_audio.py enforces);
- music pauses → no text, no numbers;
- finale (B) → the three lines snap, the green row, the wallet glows with 24:00; last image ≤ 1 s after 630.79; film ends at 631.37.

## Report back
Chapter mp4 path / duration / LUFS, shot list as built (one line each), footage used (ids), substitutions vs plan, what still falls short.
