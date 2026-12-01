# Builder brief: «Что если бы вместо стипендии вам платили нейросетью?» chapters (step 2)

Two builders work in parallel, autonomously (look-dev stills → fix → render ONCE; no endless tests):
- **Builder A: chapters 1–4** → `as_c1` ЗАРПЛАТА В ТОКЕНАХ (53.36–134.39), `as_c2` СТО МИЛЛИОНОВ ЭТО СКОЛЬКО (134.39–191.69),
  `as_c3` СКОЛЬКО ЭТО В РУБЛЯХ (191.69–279.41), `as_c4` НА ЧТО ИХ ТРАТЯТ (279.41–359.91). A builds SP4 (map of ≥ 8 universities, voucher
  card), SP5 (word → tokens), SP6 (books / 27 lamps, Depth25), SP7 (coursework ×100: new chat vs one chat), SP8 (price ladder + bus /
  helicopter), SP9 (stipend → meter), SP10 (40 обедов + midnight burn); reuses SP1 meter, SP2 chat, SP3 tags.
- **Builder B: chapters 5–7** → `as_c5` КОСТЫЛЬ (359.91–465.55), `as_c6` РЕПЕТИТОР (465.55–529.56), `as_c7` ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ
  (529.56–591.70). B builds SP11 (test bars +48 % → −17 %, +127 % → 0; two chat bots; «пустое обучение» loop), the tutor steps, the
  Nigeria calendar, SP12 (the final balance, Monday refill → burn, the comment question).

## RULE (owner, 30.11): almost no 3D — in THIS film: none
- **Zero 3D.** No `ThreeCanvas`, no `lib/DepthPhoto` (WebGL renders BLACK in this headless Chromium). 2.5D = `lib/as/Depth25`
  (photo → `tools/depth.py` → `tools/as/layers.py` → CSS layers, ≤ 6 s). Real footage, compositing, fast 2D.
- Goal: SPEED at the same level. 2D/footage frames render in ≈ 0.5–1.5 s; a chapter should take ≈ 1.5–2 h from plan to mp4.
- No character / figurine / silhouettes. The viewer is «вы» (captions like «ХВАТИТ НА НЕДЕЛЮ?», «ВАШ МЕСЯЦ = ИХ НЕДЕЛЯ»).

## Read first, in this order
1. `ru_geo/HANDOFF_MYSL.md` (channel rules; last section = the no-3D decision), `CLAUDE.md` (no API keys anywhere, owner speaks Russian).
2. `ru_geo/docs/VISUAL_STANDARD.md` — type system, pacing (real 1–3 s, graphics 4–10 s with an event every 1–1.5 s), П2 flash, «чего не делаем».
3. `ru_geo/ai_stipend/SCENE_PLAN.md` — rules (§1), set pieces (§2), the built cold open (§3), YOUR chapter sections (§4), kit (§5),
   footage (§6), audio (§7), render (§8). Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/ai_stipend/as_c0.mp4`, its contact sheet `ru_geo/ai_stipend/review/as_c0_contact.jpg` and source
   `ru_geo/studio/src/chapters/as_c0/` (timeline header shows how cuts sit on pauses/words; `scenes/Real.tsx` = graphics inside footage
   with a multiply `Darken` layer; `scenes/Graphic.tsx` = the meter and the balance). Your chapters must look like the same film.
5. Script `ai_stipend/SCRIPT.md` (cue lines «>> {...}»: `b` = footage hints, `big` = the EXACT on-screen number + caption), facts
   `RESEARCH.md` (§10 = caption → source), maths `calc/calc_out.txt`, critics/fact-check `review/`.

## Timing
- Narration `ai_stipend/vo_clone/vo.mp3` (591.70 s) is never changed. Chapter starts (film s / frame): 0 · 53.36/1601 · 134.39/4032 ·
  191.69/5751 · 279.41/8382 · 359.91/10797 · 465.55/13966 · 529.56/15887 · end 591.70 (frame 17751). Chapter local frame 0 = FILM_FROM =
  round(start × 30); TOTAL = next start frame − FILM_FROM (c1 2431, c2 1719, c3 2631, c4 2415, c5 3169, c6 1921, c7 1864).
- Voice pauses: `ai_stipend/pauses.txt` (silencedetect −38 dB / 0.18 s). Word times: `ai_stipend/words.json` ([start, end, word],
  faster-whisper small; digits as numbers; Chinese names garbled: «ХФЭ» = Хэфэй). Cut in pauses; when a sentence has no pause, cut 2–4
  frames before a word start. SCENE_PLAN §4 sentence times are ± 0.3 s — re-check. `film.json` captions are estimates — never cut on them.
  `env.json` = voice loudness per frame (e.g. pulse the meter glow with it).
- Chapter card: the first ~1.0 s of each chapter: `AsChapterCard` (`lib/as/Type.tsx`, number + title; long titles `size={84}`, check the
  last frame) with bg = the chapter's own world blurred. The previous chapter's last shot has `out: "flash"` (П2).

## Project (do not break other episodes)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/as/index.ts` → `src/as/AsRoot.tsx` → `src/as/chapters.ts`.
  Register your chapter there (one import + one array entry; re-read the file right before editing — both builders touch it).
  Never edit `src/Root.tsx`, `src/fb/*`, `src/chapters/index.ts`, other episodes' chapter folders (`c*`, `fb_*`, `bt_*`, `hg_*`, `ws_*`) or
  shared lib files (`src/lib/*.tsx`, `src/lib/fb|bt|ws|hg|b*|three/…`). Import them read-only; to change one, COPY it into
  `src/lib/as/a/` (A) or `src/lib/as/b/` (B). The `src/lib/as/*.tsx` kit is the director's: extend with OPTIONAL props only, or copy.
- Your chapter folders: `src/chapters/as_c1 … as_c7` (index.tsx + timeline.ts + scenes/, same shape as as_c0; composition ids
  `AS1-<Name>` … `AS7-<Name>`; shot ids `1.01`, `1.02` … → still ids `AS1-01-<shotName>`).
- Kit `src/lib/as/` (SCENE_PLAN §5): `AsGrade`, `ScreenBg`; `TokenMeter`, `TokenHex`; `ChatWindow`, `Notice`; `PriceTag`, `Stamp`,
  `Balance`, `Bars`; `Depth25`; via `Type.tsx`: `Kicker`/`Strike`/`Caption`/`Counter`/`BigNumber`/`ClockPlate`/`Tag`/`Leader`/`rollInt`/
  `thin`/`CitationCard`/`Plate`/`AsChapterCard`; palette `AS` (token teal, ruble gold, burn ember; lime = numbers only); `kf` keyframes.
- Gotchas: a CSS `filter` on `<Footage>` also hits its children — darken footage with a multiply/rgba layer as the FIRST child (see
  `Darken` in `as_c0/scenes/Real.tsx`). `PriceTag` is rotated: keep its right edge ≤ 1800 px. `Counter` rolls integers only — for
  «≈ 1,9» / «× 2,3» use `BigNumber` (appears whole).
- Tools `studio/tools/as/` (copies of tools/fb adapted to ai_stipend): `pxsheet.py`, `cvsheet.py` (search → contact sheet), `fetch.py`
  (download + trim/grade → `public/footage/as/<name>.mp4` + append to `footage.json`; refuses AI-tagged clips), `layers.py` (2.5D layers),
  `crowdtrack.py`, `vo_check.py` (done), `music_bed.py` (done), `mix_audio.py`, `sfx_common.py`, `sfx_as_c0.py` (template),
  `render_as.sh`, `bundle_as_lowdisk.mjs`. Shared: `tools/stills.mjs`, `tools/depth.py`, `tools/prep_footage.sh`.

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it), Coverr (proxy-injected key), Wikimedia Commons only PD/CC with credit.
Workflow: contact sheet → `fetch.py … <ss> 0` (raw only) → 8-frame strip with ffmpeg to pick the trim → `fetch.py … <ss> <dur> [speed]
as_cN` → `rm raw/as/<that file>` (literal path). Every clip goes into `studio/footage.json` via fetch.py (append-only, stays valid JSON;
by hand: re-read, append, write to a tmp file, json-load it, then replace). Names `cN_<what>`. Where nothing fits, BUILD the shot (meter,
chat, tags, 2.5D photo) rather than use off-style stock (no handshakes, no «robot hand», no glowing AI brains, no green code rain).

## Audio
- Music: ONE continuous bed `ai_stipend/music_full.wav` (done; gitignored) — do not replace it per chapter.
- SFX: write `tools/as/sfx_as_cN.py` like `sfx_as_c0.py` (`shots("as_cN")` reads your timeline; `chime`, `fill`, `coin`, `crackle`,
  `tick`, `pop`, `bed`, soft `whoosh`). `mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice, low-passes it, −14 LUFS per chapter.

## Render (one worker per builder, shared CPU (4 cores) with the friend_breakup builders; disk ≈ 6 GB free — keep ≥ 3 GB)
```
cd ru_geo/studio
node tools/as/bundle_as_lowdisk.mjs out/.bundle_as_a            # B: out/.bundle_as_b — re-bundle after code changes (~20 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_as_a node tools/stills.mjs <scratch>/stills AS1-SalaryInTokens:0,40,90     # look-dev
BUNDLE=$(pwd)/out/.bundle_as_a CONC=2 setsid nohup nice -n 10 tools/as/render_as.sh as_c1 > out/as_c1.log 2>&1 &
```
Poll with short checks (Bash calls < 2 min). Chunks are resumable (`out/as_cN/chunks/`). At the end the script mixes audio, writes
`out/episodes/ai_stipend/as_cN.mp4`, and deletes chunks, the silent mp4 and the bundle (`KEEP_BUNDLE=1` keeps it). Run `df -h /` often;
delete your raw downloads right after prep; never delete other episodes' files and never touch `node_modules`. Do NOT commit or push
git (the director commits). No media in git (`vo_clone/vo.mp3`, `vo_clone/c/`, `*.wav`, `music_src/` are ignored).

## Checks before render (the owner's defect list — each one happened before)
- empty/dark shot openings → frame 0 of EVERY shot already shows the subject (check stills at frame 0);
- garbled glyphs on held frames → NO split-flap; numbers roll via `Counter`/`ClockPlate`/`rollInt`/`TokenMeter` or appear whole;
- repeated stock → max 2 uses in the film, different trims (check `footage.json` `as/` records + SCENE_PLAN §1 list);
- cut-off or overlapping text → ≥ 80 px from edges (rotated tags too), nothing overlaps; check the LAST frame of each shot;
- small captions → captions ≥ 38 px, main words ≥ 65 px (`Caption` default 72);
- faces → backs / far / hands; never a face captioned as a person; no AI images or clips;
- brands → none: no real chat-bot UI, model or company names/logos, no crests, laptop logos, app UIs, journal mastheads (`BrandBlur` if
  a clip is otherwise perfect); generic campuses never labelled as a named university;
- off-style stock → no business clichés, no news clips, no politicians, no illustrated/AI clips, no «AI brain» imagery;
- slow number-heavy stretches → ≤ 12 s on one graphic, ≤ 2 numbers on screen, every number is an event, footage within ≤ 8 s;
- numbers exactly as narrated, with hedges («до», «почти», «около», «примерно», «≈», «больше») and «наш расчёт» where SCRIPT says so;
- 3D → none;
- loud SFX → SFX ≥ 18 dB under the voice (mix_audio.py enforces), soft low-passed whooshes only, one soft hit per chapter flash;
- finale (B) → last image ≤ 1 s after «…деньги или токены.»; film ends at 591.70.

## Report back
Chapter mp4 path / duration / LUFS, shot list as built (one line each), footage used (ids), substitutions vs plan, what still falls short.
