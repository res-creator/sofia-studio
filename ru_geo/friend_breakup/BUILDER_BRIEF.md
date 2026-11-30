# Builder brief: «Что если вы видите чужую дружбу лучше, чем свою?» chapters (step 2)

Two builders work in parallel, autonomously (look-dev stills → fix → render ONCE; no endless tests):
- **Builder A: chapters 1–3** → `fb_c1` ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА (57.67–131.65), `fb_c2` ОШИБКИ, КОТОРЫЕ СБЫВАЮТСЯ (131.65–245.72),
  `fb_c3` ЧЕГО ИССЛЕДОВАНИЕ НЕ ГОВОРИТ (245.72–318.62). A builds SP3 (one-way arrow + subscribe gag, silhouettes 1/3), SP4 (observer
  courtyard 2.5D), SP5 (top 10 %), SP6 (окольные дорожки), SP7 (bars + «≈»), SP8 (triangles); reuses SP1 (the c0 network) for 591/−181/+151.
- **Builder B: chapters 4–6** → `fb_c4` КУДА УХОДЯТ ДРУЗЬЯ (318.62–427.71), `fb_c5` САМОПРОВЕРКА (427.71–523.42), `fb_c6` ПРОГНОЗ МОЖНО
  ИЗМЕНИТЬ (523.42–581.30). B builds SP9 (Dunbar rings, `lib/fb/b/Rings.tsx`), SP10 (48 % group photo 2.5D), SP11 (hour bar + silhouettes
  2/3, `lib/fb/b/HourBar.tsx`), SP12 (the self-check card filled, silhouettes 3/3, the finale zoom-out of the SP1 network).

## NEW RULE (owner, 30.11): almost no 3D — in THIS film: none
- **Zero 3D scenes.** No `ThreeCanvas`, no PBR desks/figurines/Earth. Allowed: `DepthPhoto` (2.5D parallax of a real photo, ≤ 6 s),
  cut-outs (`tools/cutout.py` → `CutoutCard`), real footage, compositing, fast 2D. At most ONE tiny 3D shot (≤ 4 s) in the whole film and only
  after asking the director — expect the answer «no».
- The goal is SPEED at the same level: 2D frames render in ≈ 0.5–1 s; a chapter should take ≈ 1.5–2 h from plan to mp4.
- No character figurine. Faceless 2D silhouettes (`SilhouettePair`) in exactly 3 scenes of the film: c1 (mutual rule, A), c4 (hours, B),
  c5 Q4 (B). Otherwise address the viewer as «вы» with the amber «ВЫ» node (`FB.you`).

## Read first, in this order
1. `ru_geo/HANDOFF_MYSL.md` (channel rules; last section = the no-3D decision), `CLAUDE.md` (no API keys anywhere, owner speaks Russian).
2. `ru_geo/docs/VISUAL_STANDARD.md` — type system, pacing (real 1–3 s, graphics 4–10 s with an event every 1–1.5 s), П2 flash, «чего не делаем».
3. `ru_geo/friend_breakup/SCENE_PLAN.md` — rules (§1), set pieces (§2), the built cold open (§3), YOUR chapter sections (§4), kit (§5),
   footage (§6), audio (§7), render (§8). Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/friend_breakup/fb_c0.mp4` and its source `ru_geo/studio/src/chapters/fb_c0/` (timeline header
   shows how cuts sit on pauses/words; `scenes/Real.tsx` shows a network pinned on tracked walkers and graphics inside footage;
   `scenes/Graphic.tsx` the SP1 network — copy its `DORMS`/seed 2022 so c1/c6 show THE SAME network). Your chapters must look like the same film.
5. Script `friend_breakup/SCRIPT.md` (cue lines «>> {...}» are hints; the «big» entries give the exact on-screen numbers and captions),
   facts `RESEARCH.md`, maths `calc/calc_out.txt`, critics/fact-check `review/`.

## Timing
- Narration `friend_breakup/vo_clone/vo.mp3` (581.30 s) is never changed. Chapter starts (film s / frame): 0 · 57.67/1730 · 131.65/3950 ·
  245.72/7372 · 318.62/9559 · 427.71/12831 · 523.42/15703 · end 581.30 (frame 17439). Chapter local frame 0 = FILM_FROM = round(start × 30);
  TOTAL = next start frame − FILM_FROM (c1 2220, c2 3422, c3 2187, c4 3272, c5 2872, c6 1736).
- Voice pauses: `friend_breakup/pauses.txt` (silencedetect −38 dB / 0.18 s). Word times: `friend_breakup/words.json` ([start, end, word],
  faster-whisper small; digits as numbers). Cut in pauses; when a sentence has no pause, cut 2–4 frames before a word start. SCENE_PLAN §4
  sentence times are ± 0.3 s — re-check. `film.json` captions are estimates — never cut on them. `env.json` = voice loudness per frame
  (use it for a «breathing» network in c1 if you like).
- Chapter card: the first ~1.0 s of each chapter: `FbChapterCard` (`lib/fb/ChapterCard.tsx`, number + title; long titles `size={92}`,
  check the last frame) with bg = the chapter's own world blurred. The previous chapter's last shot has `out: "flash"` (П2).

## Project (do not break other episodes)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/fb/index.ts` → `src/fb/FbRoot.tsx` → `src/fb/chapters.ts`.
  Register your chapter there (one import + one array entry; re-read the file right before editing — both builders touch it).
  Never edit `src/Root.tsx`, `src/bt/*`, `src/chapters/index.ts`, other episodes' chapter folders (`c*`, `bt_*`, `hg_*`, `ws_*`) or shared lib
  files (`src/lib/*.tsx`, `src/lib/bt|ws|hg|b*|three/…`). Import them read-only; to change one, COPY it into `src/lib/fb/a/` (A) or
  `src/lib/fb/b/` (B). The `src/lib/fb/*.tsx` kit is the director's: extend with OPTIONAL props only, or copy into your subfolder.
- Your chapter folders: `src/chapters/fb_c1 … fb_c6` (index.tsx + timeline.ts + scenes/, same shape as fb_c0; composition ids
  `FB1-<Name>` … `FB6-<Name>`; shot ids `1.01`, `1.02` … → still ids `FB1-01-<shotName>`).
- Kit `src/lib/fb/` (SCENE_PLAN §5): `FbGrade`; `Kicker`/`Strike`/`Caption`/`Counter` + `BigNumber`/`ClockPlate`/`Tag`/`Leader`/`rollInt`;
  `NetBg`/`makeNet`/`NetGraph`/`edgesFrom` (edge kinds `mutual|ghost|made|broken|oneway|both`, `solidAt`, `breakAt`, pinned nodes via
  `track`+`nodeTrack`); `PairGrid`, `SelfCheckCard`, `CitationCard`, `SilhouettePair`, `Plate`; `FbChapterCard`; palette `FB` (edge colours =
  meaning; lime = numbers only).
- Gotcha: a CSS `filter` on `<Footage>` also hits its children. To darken footage under a pinned network, put a multiply layer as the FIRST
  child (see `Darken` in `fb_c0/scenes/Real.tsx`), not `filter=`.
- Tools `studio/tools/fb/`: `pxsheet.py`, `cvsheet.py` (search → contact sheet), `fetch.py` (download + trim/grade via
  `tools/prep_footage.sh` → `public/footage/fb/<name>.mp4` + append to `footage.json`; refuses AI-tagged clips), `crowdtrack.py` (many
  walkers → node tracks), `vo_check.py` (done: words.json + listen-check), `music_bed.py` (done), `mix_audio.py`, `sfx_common.py`,
  `sfx_fb_c0.py` (template), `render_fb.sh`, `bundle_fb_lowdisk.mjs`, `sfx_bus_fb.py` + `mix_full_fb.py` (editor: one continuous mix;
  update their chapter table first). Shared: `tools/stills.mjs`, `tools/depth.py` / `tools/cutout.py` (2.5D), `tools/track.py` (one object).

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it), Coverr (proxy-injected key), Wikimedia Commons only PD/CC with credit, NASA (PD).
Workflow: contact sheet → `fetch.py … <ss> 0` (raw only) → 8-frame strip with ffmpeg to pick the trim → `fetch.py … <ss> <dur> [speed]
fb_cN` → `rm raw/fb/<that file>` (literal path). Every clip goes into `studio/footage.json` via fetch.py (append-only, stays valid JSON; if
you must edit by hand: re-read, append, write to a tmp file, json-load it, then replace). Names `cN_<what>`. Where nothing fits, BUILD the shot
(network, 2.5D photo) rather than use off-style stock. Images for 2.5D: Pixabay image API (same key) or Commons; depth with
`python3 -I tools/depth.py image <in.jpg> public/img/fb/<name>_depth.png`.

## Audio
- Music: ONE continuous bed `friend_breakup/music_full.wav` (done; gitignored) — do not replace it per chapter.
- SFX: write `tools/fb/sfx_fb_cN.py` like `sfx_fb_c0.py` (`shots("fb_cN")` reads your timeline; `thread`, `snap`, `tick`, `pop`, `bed`,
  soft `whoosh`). `mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice, low-passes it, −14 LUFS per chapter window.

## Render (one worker per builder, shared CPU (4 cores), disk ≈ 7 GB free — keep it that way)
```
cd ru_geo/studio
node tools/fb/bundle_fb_lowdisk.mjs out/.bundle_fb_a            # B: out/.bundle_fb_b — re-bundle after code changes (~40 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_fb_a node tools/stills.mjs <scratch>/stills FB1-ThirdOfFriendships:0,40,90     # look-dev
BUNDLE=$(pwd)/out/.bundle_fb_a CONC=2 setsid nohup nice -n 10 tools/fb/render_fb.sh fb_c1 > out/fb_c1.log 2>&1 &
```
Poll with short checks (Bash calls < 2 min). Chunks are resumable (`out/fb_cN/chunks/`). At the end the script mixes audio, writes
`out/episodes/friend_breakup/fb_cN.mp4`, and deletes chunks, the silent mp4 and the bundle (`KEEP_BUNDLE=1` keeps it). Run `df -h /` often;
delete your raw downloads right after prep; never delete other episodes' files and never touch `node_modules` (shared with ref_pilot; on
30.11 some `data/` folders inside it went missing and had to be restored from npm — if a bundle fails with «Cannot find module …/data/…»,
tell the director). Do NOT commit or push git (the director commits). No media in git (`vo_clone/vo.mp3`, `*.wav`, `music_src/` are ignored).

## Checks before render (the owner's defect list — each one happened before)
- empty/dark shot openings → frame 0 of EVERY shot already shows the subject (check stills at frame 0);
- garbled glyphs on held frames → NO split-flap; numbers roll via `Counter`/`ClockPlate`/`rollInt` or appear whole;
- repeated stock → max 2 uses in the film, different trims (check `footage.json` `fb/` records + SCENE_PLAN §1 list);
- cut-off or overlapping text → ≥ 80 px from edges, nothing overlaps (labels vs node clusters: move the cluster or fade one out); check the
  LAST frame of each shot;
- small captions → captions ≥ 38 px, main words ≥ 65 px (`Caption` default 72);
- faces → backs / far / hands; never a face captioned as a person; silhouettes only in the 3 planned scenes; no AI images;
- logos → none (crests, brand names, laptop logos, app UIs, journal mastheads); `BrandBlur` if a clip is otherwise perfect;
- off-style stock → no business clichés (handshakes, high-fives in offices), no news clips, no politicians, no illustrated/AI clips;
- slow number-heavy stretches → ≤ 12 s on one graphic, ≤ 2 numbers on screen, every number is an event, footage within ≤ 8 s;
- numbers exactly as narrated, with hedges («почти», «около», «примерно», «≈») and «наш расчёт»/«шкалу придумали мы» where SCRIPT says so;
- 3D → none;
- loud SFX → SFX ≥ 18 dB under the voice (mix_audio.py enforces), soft low-passed whooshes only, one soft hit per chapter flash;
- finale (B) → last image ≤ 1 s after «…от нуля до четырёх?»; film ends at 581.30.

## Report back
Chapter mp4 path / duration / LUFS, shot list as built (one line each), footage used (ids), substitutions vs plan, what still falls short.
