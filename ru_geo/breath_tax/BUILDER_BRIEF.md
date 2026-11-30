# Builder brief: «Что если бы вы платили налог за то, что дышите?» chapters (step 2)

Two builders work in parallel, autonomously (look-dev stills → fix → render ONCE; no endless tests):
- **Builder A: chapters 1–3** → `bt_c1` ВЫДОХ ЧЕЛОВЕЧЕСТВА (57.04–137.81), `bt_c2` КУРЬЕР ПЛАТИТ БОЛЬШЕ (137.81–231.28),
  `bt_c3` НАШ РАСЧЁТ (231.28–305.62). A builds `TonneCube` (SP9), the Миша variants (uphill / breath-hold / sleep) and SP7/SP8.
- **Builder B: chapters 4–6** → `bt_c4` ДОЛГ, КОТОРЫЙ ВОЗВРАЩАЕТСЯ (305.62–394.74), `bt_c5` ВОЗДУХ УЖЕ ОБЛАГАЛИ (394.74–485.64),
  `bt_c6` ЗА ЧТО ПЛАТИТЬ (485.64–568.40). B builds `CarbonLoop` (SP11), `ReceiptPrint` (SP14), the window-bricking (SP13) and the
  finale sunrise ride (copy of `CourierScene`).

## Read first, in this order
1. `ru_geo/HANDOFF_MYSL.md` (channel rules: no real leaders/politicians, no news footage, sources, owner's wishes).
2. `ru_geo/docs/VISUAL_STANDARD.md` — type system, editing rules, and the owner's «средний путь» at the end (2–3 strong 3D scenes per
   chapter, the rest real footage, 2.5D, compositing, fast 2D). Reference look: https://youtu.be/iUT5JvkZJf0 (real footage with
   3D/2D integrated into it, big numbers).
3. `ru_geo/breath_tax/SCENE_PLAN.md` — rules (§1), set pieces (§2), the built cold open (§3), YOUR chapter sections (§4), kit (§5),
   footage (§6), audio (§7), render (§8). Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/breath_tax/bt_c0.mp4` and its source `ru_geo/studio/src/chapters/bt_c0/` (timeline header
   shows how cuts sit on pauses/words; `scenes/Three.tsx` shows how the 3D kit is driven). Your chapters must look like the same film.
5. Script `breath_tax/SCRIPT.md` (cue lines «>> {...}» are only hints; the «big» entries give the exact on-screen numbers and their
   captions), facts `RESEARCH.md`, our maths `calc/calc_out.txt`, critics/fact-check `review/`.

## Timing
- Narration `breath_tax/vo_clone/vo.mp3` (568.40 s) is never changed. Chapter starts (film s): 0 · 57.04 · 137.81 · 231.28 · 305.62 ·
  394.74 · 485.64 · end 568.40 (frame 17052). Chapter local frame 0 = FILM_FROM = round(start × 30); TOTAL = next start frame − FILM_FROM.
- Voice pauses: `breath_tax/pauses.txt` (silencedetect −38 dB / 0.18 s). Word times: `breath_tax/words.json` ([start, end, word],
  faster-whisper small). Cut in pauses; when a sentence has no pause, cut 2–4 frames before a word start. `film.json` captions are
  estimates — never cut on them. `env.json` = voice loudness per frame (for breath-synced effects if you want them).
- Chapter card: the first ~1.0 s of each chapter (voice starts ~1 s after the chapter time): `ChapterCardV2` (shared lib, import only)
  with number + title, bg = the chapter's own world blurred. The previous chapter's last shot has `out: "flash"` (П2).

## Project (do not break other episodes)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/bt/index.ts` → `src/bt/BtRoot.tsx` → `src/bt/chapters.ts`.
  Register your chapter there (one import + one array entry; re-read the file right before editing — both builders touch it).
  Never edit `src/Root.tsx`, `src/chapters/index.ts`, other episodes' chapter folders (`c*`, `hg_*`, `ws_*`) or shared lib files
  (`src/lib/*.tsx`, `src/lib/ws|hg|b*|three/…`). Import them read-only; to change one, COPY it into `src/lib/bt/a/` (A) or `src/lib/bt/b/` (B).
- Your chapter folders: `src/chapters/bt_c1 … bt_c6` (index.tsx + timeline.ts + scenes/, same shape as bt_c0; composition ids
  `BT1-<Name>` … `BT6-<Name>`; shot ids `1.01`, `1.02` … → still ids `BT1-01-<shotName>`).
- Kit `src/lib/bt/` (director's; do not change signatures, extend with optional props only or copy into your subfolder): see
  SCENE_PLAN §5. Highlights: `InvoiceDesk3D`, `EarthScene` + `POP_CENTERS`, `BreathPuffs` (3D), `Puffs2D` (on footage), `CourierScene`
  (Миша figurine), `Lungs`/`BreathGauge`, `CountryBars`/`TwoBars`, `RubleCoin`/`CoinStack`, `Thermometer`, `InvoiceCard`, `BtGrade`,
  `BigNumber`/`ClockPlate`/`RubleRoll`/`Tag`/`Leader`/`Kicker`/`Strike`. Canvas text inside a ThreeCanvas → `useCanvasTex` (it holds the
  frame until the texture is uploaded; without it stills render a BLACK page). Any canvas text → wait for `useFontGate()`.
- Tools `studio/tools/bt/`: `pxsheet.py`, `cvsheet.py` (search → contact sheet), `fetch.py` (download + trim/grade via
  `tools/prep_footage.sh` → `public/footage/bt/<name>.mp4` + append to `footage.json`; refuses AI-tagged clips), `music_bed.py` (done),
  `mix_audio.py`, `sfx_common.py`, `sfx_bt_c0.py` (template), `render_bt.sh`, `bundle_bt_lowdisk.mjs`. Shared: `tools/stills.mjs`,
  `tools/depth.py` / `tools/cutout.py` (2.5D), `tools/track.py` (tracking).

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it; scripts send a User-Agent), Coverr (proxy-injected key), Poly Haven (CC0), NASA (PD),
Wikimedia Commons only PD/CC with credit. Workflow: contact sheet → `fetch.py … <ss> 0` (raw only) → 8-frame strip with ffmpeg to pick
the trim → `fetch.py … <ss> <dur> [speed] bt_cN` → `rm raw/bt/<that file>` (literal path). Every clip goes into `studio/footage.json`
via fetch.py (append-only; if you must edit by hand: re-read, append, write to a tmp file, json-load it, then replace). Names
`cN_<what>`. Where nothing fits, BUILD the shot (kit, 2.5D, 3D) rather than use off-style stock.

## Audio
- Music: ONE continuous bed `breath_tax/music_full.wav` (done; gitignored) — do not replace it per chapter.
- SFX: write `tools/bt/sfx_bt_cN.py` like `sfx_bt_c0.py` (`shots("bt_cN")` reads your timeline; `breath_swell`, `bed`, `tick`, `pop`,
  `thump`, soft `whoosh`). `mix_audio.py` keeps the SFX bus ≥ 18 dB under the voice, low-passes it, −14 LUFS per chapter window.

## Render (one worker per builder, shared CPU, disk ≈ 1 GB free)
```
cd ru_geo/studio
node tools/bt/bundle_bt_lowdisk.mjs out/.bundle_bt_a            # B: out/.bundle_bt_b — re-bundle after code changes (~40 s, no disk)
SERVE_URL=$(pwd)/out/.bundle_bt_a node tools/stills.mjs /tmp/…/stills BT1-ExhaleOfMankind:0,40,90     # look-dev
BUNDLE=$(pwd)/out/.bundle_bt_a CONC=2 setsid nohup nice -n 10 tools/bt/render_bt.sh bt_c1 > out/bt_c1.log 2>&1 &
```
Poll with `timeout 110` (Bash calls < 2 min). Chunks are resumable (`out/bt_cN/chunks/`). At the end the script mixes audio, writes
`out/episodes/breath_tax/bt_cN.mp4`, and deletes chunks, the silent mp4 and the bundle (`KEEP_BUNDLE=1` keeps it). Run `df -h /` often;
delete your raw downloads right after prep; never delete other episodes' files. Do NOT commit or push git (the lead commits).

## Checks before render (the owner's defect list — each one happened before)
- garbled split-flap glyphs on held frames → NO split-flap; numbers roll via `ClockPlate`/`RubleRoll`/`rollInt` or appear whole;
- empty/dark shot openings → frame 0 of EVERY shot already shows the subject (check stills at frame 0);
- repeated stock → max 2 uses in the film, different trims (check `footage.json` `bt/` records + SCENE_PLAN §1 list);
- cut-off or overlapping text → ≥ 80 px from edges, nothing overlaps (tags vs numbers: fade one out); check the LAST frame of each shot;
- small captions → captions ≥ 38 px, main words ≥ 65 px;
- off-style stock → no business clichés, no AI/painted clips, no news clips, no politicians, no real tax-service look;
- slow number-heavy stretches → ≤ 12 s on one graphic, ≤ 2 numbers on screen, every number is an event, footage within ≤ 8 s;
- overlong finale → c6 ends ≤ 1 s after «комментариях.»; the last beats are exactly: tear → ride → the question;
- loud SFX → SFX ≥ 18 dB under the voice (mix_audio.py enforces), soft low-passed whooshes only, one soft hit per chapter flash;
- Миша only as the figurine/silhouette/hands; the invoice only our design with «ВЫДУМАНО»;
- numbers exactly as narrated, with hedges (≈, около, больше, примерно) and «(наш расчёт)» where SCRIPT says so.

## Report back
Chapter mp4 path / duration / LUFS, shot list as built (one line each), footage used (ids), substitutions vs plan, what still falls short.
