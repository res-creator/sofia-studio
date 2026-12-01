# Builder brief: «Наследников нет. Кому достанутся квартира и кот?» chapters (step 2)

Two builders work in parallel, autonomously (look-dev stills → fix → render ONCE; no endless tests):
- **Builder A: first half, chapters 1–4** → `nh_c1` РЕКОРД КАЗНЫ (58.87–109.10), `nh_c2` КТО ВАМ РОДНЯ (109.10–181.69), `nh_c3` КОГДА НИКТО
  НЕ ПОЗВОНИЛ (181.69–242.51, incl. the MUSIC PAUSE 230.31–236.86), `nh_c4` ДОРОГА В КАЗНУ (242.51–340.57). A builds SP4 (treasury bars, per-day
  ruble tag, 0,1 % grid), SP5 (three causes), SP2 in c2 (the Japanese tree drawn line by line, cousins cut, subscribe gag), SP6 (map 2,9 →
  4,5 млн), SP7 (windows 76 941, ≈ 29 %), SP8 (the full estate path with month ticks and the green «был рядом» branch), SP9 (empty houses,
  ¥200 000 → ≈ 100 000 ₽).
- **Builder B: second half, chapters 5–8** → `nh_c5` КОТ И МОГИЛА (340.57–410.81), `nh_c6` ЯПОНСКИЙ ОТВЕТ (410.81–482.93), `nh_c7` А КАК В
  РОССИИ (482.93–548.70), `nh_c8` ФИНАЛ (548.70–606.19, incl. the MUSIC PAUSE 549.70–554.70). B builds SP10 (7 из 10 cats, the cat-will card,
  191 212 transfers), SP11 (СЮКАЦУ two meanings, will-in-the-archive, Yokosuka/Yokohama pins, «к 2028» checklist), SP3 in c7 (the full Russian
  ladder, then JP vs RU side by side, ст. 1139 cat card), SP12 (finale: the row again, three causes, «решить заранее» checklist, the comment
  question ДРУГУ · ГОРОДУ · ПРИЮТУ · КАЗНЕ).

## RULES (owner, 30.11 + this film)
- **Zero 3D.** No `ThreeCanvas`, no `lib/DepthPhoto` (WebGL renders BLACK in this headless Chromium). 2.5D = `lib/nh/Depth25`
  (photo → `tools/depth.py image` → `tools/nh/layers.py` → CSS layers, ≤ 6 s). Real Japan footage, maps (`JapanMap`), compositing, fast 2D.
- No character / figurine / silhouettes. The viewer is «вы». **Elderly people only from behind / far / hands.**
- Calm tone. **No bodies, no gore, no coffins/urns close-up, no hospitals, no police, no suicide imagery.** Kodokushi = absence only (full
  mailbox, silent phone, dark window, closed door, evening light).
- Graves: no readable names (far / defocus / `lib/bt/BrandBlur`). No logos, brands, shop signs, news clips, politicians, app UIs.
- Goal: SPEED at the same level. 2D/footage frames render in ≈ 0.3–1 s; a chapter should take ≈ 1.5–2 h from plan to mp4.

## Read first, in this order
1. `ru_geo/HANDOFF_MYSL.md` (channel rules; last section = the no-3D decision), `CLAUDE.md` (no API keys anywhere, owner speaks Russian).
2. `ru_geo/docs/VISUAL_STANDARD.md` — type system, pacing (real 1–3 s, graphics 4–10 s with an event every 1–1.5 s), П2 flash, «чего не делаем».
3. `ru_geo/no_heirs/SCENE_PLAN.md` — FY2025 note, music pauses, rules (§1), set pieces (§2), the built cold open (§3), YOUR chapter sections
   (§4), kit (§5), footage (§6), audio (§7), render (§8). Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/no_heirs/nh_c0.mp4`, its contact sheet `ru_geo/no_heirs/review/nh_c0_contact.jpg` and source
   `ru_geo/studio/src/chapters/nh_c0/` (timeline header: how cuts sit on pauses/words; `scenes/Real.tsx` = graphics over footage with a
   `Darken` layer, the `ROW` constant for the motif row; `scenes/Graphic.tsx` = tree, treasury, address card, JP/RU ladders). Your chapters
   must look like the same film. Kit look-dev board: composition `NH-Kit`.
5. Script `no_heirs/SCRIPT.md` (cue lines «>> {...}»: `b` = footage hints, `big` = the EXACT on-screen number + its source line), facts
   `RESEARCH.md`, maths `calc/calc_out.txt`, critics/fact-check `review/`.

## Timing
- Narration `no_heirs/vo_clone/vo.mp3` (606.19 s) is never changed. Chapter starts (film s / frame): 0 · 58.87/1766 · 109.10/3273 ·
  181.69/5451 · 242.51/7275 · 340.57/10217 · 410.81/12324 · 482.93/14488 · 548.70/16461 · end 606.19 (frame 18186). Chapter local frame 0 =
  FILM_FROM = round(start × 30); TOTAL = next start frame − FILM_FROM (c1 1507, c2 2178, c3 1824, c4 2942, c5 2107, c6 2164, c7 1973, c8 1725).
- Voice pauses: `no_heirs/pauses.txt` (silencedetect −38 dB / 0.18 s). Word times: `no_heirs/words.json` ([start, end, word], faster-whisper
  small; digits as numbers; «кот» sometimes «код»; «сюкацу» → «сюк отцу»). Cut in pauses; when a sentence has no pause, cut 2–4 frames before
  a word start. SCENE_PLAN §4 sentence times are ± 0.3–0.5 s — re-check. `film.json` captions are estimates — never cut on them.
  `env.json` = voice loudness per frame.
- Chapter card: the first ~1.0 s of each chapter: `NhChapterCard` (`lib/nh/Type.tsx`, number + title; long titles `size={84}`–`{96}`, check
  the last frame) with bg = the chapter's own world blurred. The previous chapter's last shot has `out: "flash"` (П2).
- MUSIC PAUSES: A (c3) 230.31–236.86 and B (c8) 549.70–554.70: real shots 2–3 s each, no text, no numbers, no faces.

## Project (do not break other episodes)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/nh/index.ts` → `src/nh/NhRoot.tsx` → `src/nh/chapters.ts`.
  Register your chapter there (one import + one array entry; re-read the file right before editing — both builders touch it).
  Never edit `src/Root.tsx`, `src/as/*`, `src/fb/*`, `src/chapters/index.ts`, other episodes' chapter folders (`c*`, `as_*`, `fb_*`, `bt_*`,
  `hg_*`, `ws_*`) or shared lib files (`src/lib/*.tsx`, `src/lib/as|fb|bt|ws|hg|b*|three/…`). Import them read-only; to change one, COPY it into
  `src/lib/nh/a/` (A) or `src/lib/nh/b/` (B). The `src/lib/nh/*.tsx` kit is the director's: extend with OPTIONAL props only, or copy.
- Your chapter folders: `src/chapters/nh_c1 … nh_c8` (index.tsx + timeline.ts + scenes/, same shape as nh_c0; composition ids
  `NH1-<Name>` … `NH8-<Name>`; shot ids `1.01`, `1.02` … → still ids `NH1-01-<shotName>`).
- Kit `src/lib/nh/` (SCENE_PLAN §5): `NhGrade`, `NhBg`, `Darken`; `Icon`, `IconChip`, `Inventory`; `FamilyTree`, `JP_TREE`, `QueueLadder`,
  `JP_QUEUES`, `RU_QUEUES`; `EstatePath`; `YenRubTag`, `AddressCard`, `PriceTag`, `Stamp`; `JapanMap`, `geo`; `Depth25`; via `Type.tsx`:
  `Kicker`/`Strike`/`Caption`/`Counter`/`BigNumber`/`ClockPlate`/`Tag`/`Leader`/`rollInt`/`thin`/`CitationCard`/`Plate`/`NhChapterCard`/
  `OutlineText`; palette `NH` (kin amber, cut crimson, treasury blue, jp vermilion, ru blue, near green; lime = numbers only); `kf`; `CBR`.
  Bars: `Bars` from `lib/as/Money` (read-only import) or copy.
- Gotchas: a CSS `filter` on `<Footage>` also hits its children — darken with `Darken` in `top` or as the first child. `Counter` rolls integers
  only — for «≈ 0,1 %», «13,8 %», «2,86 → 4,48 млн» use `BigNumber` (appears whole). `QueueLadder` clips long labels: JP needs `w ≥ 850`.
  `EstatePath` labels alternate above/below; with > 6 stations shorten labels. `Strike` width is in px — measure against the Kicker text.
  `IconChip` `fly` scales to 0.35 by default via `Inventory`.
- Tools `studio/tools/nh/` (copies of tools/as adapted to no_heirs): `pxsheet.py`, `cvsheet.py` (video search → contact sheet), `pximg.py`
  (Pixabay PHOTO search → sheet; `get` downloads a pick, refuses AI), `fetch.py` (`px` / `cv` / `url` → `public/footage/nh/<name>.mp4` at CRF 23 +
  append to `footage.json`; refuses AI-tagged clips), `prep_nh.sh`, `layers.py` (2.5D layers), `film_data.py`, `vo_check.py` (done),
  `music_bed.py` (done), `mix_audio.py`, `sfx_common.py`, `sfx_nh_c0.py` (template), `render_nh.sh`, `bundle_nh_lowdisk.mjs`.
  Shared (read-only): `tools/stills.mjs`, `tools/depth.py`.

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it), Coverr (proxy-injected key), Wikimedia Commons only PD/CC with credit (`fetch.py url …`).
Workflow: contact sheet → `fetch.py px <id> <name> 0 0` (raw only) → 8-frame strip with ffmpeg to pick the trim → `fetch.py px <id> <name> <ss>
<dur> [speed] nh_cN` → `rm raw/nh/px<id>.mp4` (literal path). Photos for 2.5D: `pximg.py get <dir> <id> <file>` → crop 16:9, upscale to
1920×1080 → `python3 -I tools/depth.py image <img> <depth.png>` → `python3 -I tools/nh/layers.py <img> <depth.png> public/img/nh/<name>`.
Every clip goes into `studio/footage.json` via fetch.py (append-only, stays valid JSON). Names `cN_<what>`. Stock max 2 uses in the film,
different trims; c0 uses are listed in SCENE_PLAN §1 (224223 is already used twice). Pixabay «japan» searches are full of AI clips — check
tags and look: anime/lofi/too-perfect neon = refuse. Where nothing fits, BUILD the shot (icons, tree, path, paper card, map, 2.5D photo).

## Audio
- Music: ONE continuous bed `no_heirs/music_full.wav` (done; gitignored; credits in `tools/nh/music_bed.py`) — do not replace it per chapter.
- SFX: write `tools/nh/sfx_nh_cN.py` like `sfx_nh_c0.py` (`shots("nh_cN")` reads your timeline; `chip`, `jingle`, `breath`, `coin`, `paper`,
  `tick`, `pop`, `bed`, soft `whoosh`). `mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice, low-passes it, −14 LUFS per chapter.
  Chapter 3 and the music pauses: room tone / distant street only.

## Render (one worker per builder; CPU is shared (4 cores) with another episode; disk ≈ 4 GB free — keep ≥ 3 GB)
```
cd ru_geo/studio
node tools/nh/bundle_nh_lowdisk.mjs out/.bundle_nh_a            # B: out/.bundle_nh_b — re-bundle after code changes (~20 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_nh_a node tools/stills.mjs <scratch>/stills NH1-01-<shot>:0,40,<last>     # look-dev
BUNDLE=$(pwd)/out/.bundle_nh_a CONC=2 setsid nohup nice -n 10 tools/nh/render_nh.sh nh_c1 > out/nh_c1.log 2>&1 &
```
Poll with short checks (Bash calls < 2 min). Chunks are resumable (`out/nh_cN/chunks/`). At the end the script mixes audio, writes
`out/episodes/no_heirs/nh_cN.mp4`, and deletes chunks, the silent mp4 and the bundle (`KEEP_BUNDLE=1` keeps it). Run `df -h /` often;
delete your raw downloads right after prep; never delete other episodes' files and never touch `node_modules`. Do NOT commit or push
git (the director commits). No media in git (`vo_clone/vo.mp3`, `vo_clone/c/`, `*.wav`, `music_src/` are ignored).

## Checks before render (the owner's defect list — each one happened before)
- empty/dark shot openings → frame 0 of EVERY shot already shows the subject (check stills at frame 0);
- garbled glyphs on held frames → NO split-flap; numbers roll via `Counter`/`rollInt` or appear whole;
- repeated stock → max 2 uses in the film, different trims (check `footage.json` `nh/` records + SCENE_PLAN §1 list);
- cut-off or overlapping text → ≥ 80 px from edges, nothing overlaps; check the LAST frame of each shot;
- small captions → captions ≥ 38 px, main words ≥ 65 px (`Caption` default 72);
- faces → backs / far / hands; elderly ONLY from behind; never a face captioned as a person; no AI images or clips;
- grim imagery → no bodies, coffins, urns close-up, hospitals, police, hazmat, «cleaning» crews; graves without readable names;
- brands → none: no logos, shop signs, bank/court seals as real documents, app UIs, news, politicians (`BrandBlur` if a clip is otherwise perfect);
- off-style stock → no business clichés, no stock «sad old face», no illustrated/AI clips;
- slow number-heavy stretches → ≤ 12 s on one graphic, ≤ 2 numbers on screen, every number is an event, footage within ≤ 8 s;
- numbers exactly as narrated, with hedges («около», «почти», «больше», «≈») and «наш расчёт» where SCRIPT says so; one CBR rate (28.11.2026);
- Russian law chapter (B) → plate «СПРАВКА, НЕ ЮРИДИЧЕСКИЙ СОВЕТ» visible ≥ 2 s; article numbers exactly as in SCRIPT;
- 3D → none;
- loud SFX → SFX ≥ 18 dB under the voice (mix_audio.py enforces), soft low-passed sounds only, one soft hit per chapter flash;
- music pauses → no voice, no text, shots 2–3 s;
- finale (B) → last image ≤ 1 s after «…Напишите одно слово.»; film ends at 606.19.

## Report back
Chapter mp4 path / duration / LUFS, shot list as built (one line each), footage used (ids), substitutions vs plan, what still falls short.
