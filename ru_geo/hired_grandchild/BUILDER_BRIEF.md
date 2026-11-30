# Builder brief: «Что если бы к врачу вас водил наёмный «внук»?» chapters (step 2)

Two builders: **A = chapters 1–3** (ГОРОД-БОЛЬНИЦА 66.0, ГДЕ ДЕТИ 138.02, ОДИН ДЕНЬ ВНУЧКИ 208.0 → 288.16) and
**B = chapters 4–7** (ЦЕНА ЗАБОТЫ 288.16, КРАСНЫЕ ЛИНИИ 366.29, КАК У ДРУГИХ 472.86, ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ 542.31 → 616.34).
Work autonomously; no endless tests: look-dev stills → fix → render once.

## Read first, in this order
1. `ru_geo/docs/VISUAL_STANDARD.md` (type system, palette, editing rules; the owner's 29.11.2026 decision «средний путь»:
   per chapter 2–3 strong 3D scenes, the rest real footage, 2.5D, compositing, fast 2D; 4–6 h per episode).
2. `ru_geo/becoming_dad/PRODUCTION_V2.md` (binding quality requirements + the diagnosis NOT to repeat).
3. `ru_geo/hired_grandchild/SCENE_PLAN.md` — concept, four worlds, 14 set pieces, YOUR chapter plan. Improve ideas, never weaken them.
4. The bar: `ru_geo/studio/out/episodes/hired_grandchild/hg_c0.mp4` and its source `ru_geo/studio/src/chapters/hg_c0/`.
   Your chapters must look like the same film at the same level or higher.
5. Script with cue lines `>> {...}`: `SCRIPT.md`; facts and sources: `RESEARCH.md`; review notes: `review/`.

## Timing
- Narration `vo_clone/vo.mp3` (616.3 s) is never changed. Sentence/caption times: `film.json`.
- Voice pauses (silencedetect −38 dB, ≥ 0.18 s): `pauses.txt`. Word starts (faster-whisper small): `words.json` ([start, end, word]).
  Whisper starts are the reliable ones (captions in film.json run ~0.3–0.5 s early). Cut on pauses; when a sentence has no pause,
  cut on a word start.
- Chapter local frame 0 = film time FILM_FROM. Each chapter starts with its card: `ChapterCardV2` (shared lib, import only) for the
  first ~1.0 s of the chapter (the voice starts 1.0 s after each chapter time), background = the chapter's own first world blurred.
  The previous chapter ends with `out: "flash"` (П2) exactly like hg_c0.

## Project (do not break becoming_dad)
- Remotion project `ru_geo/studio`. This episode has its OWN entry: `src/hg/index.ts` → `src/hg/HgRoot.tsx` → `src/hg/chapters.ts`.
  Register your chapter there (one import + one array entry). Never edit `src/Root.tsx`, `src/chapters/index.ts`,
  becoming_dad chapter folders (`src/chapters/c*`) or shared lib files (`src/lib/*.tsx`, `src/lib/b*`, `race`, `micro`, `three`):
  another agent works on them. Import shared components read-only; if you need a change, copy into `src/lib/hg/<your key>/`.
- Your chapter folders: `src/chapters/hg_c1 … hg_c7` (index.tsx + timeline.ts + scenes/, same shape as hg_c0; composition ids `HG1-…`).
- hg kit (`src/lib/hg/`, owned by the director; extend in `src/lib/hg/a/` (builder A) or `src/lib/hg/b/` (builder B)):
  - `theme.ts` — PERSONA colours (Чжао amber, Вэй teal, Сяо Линь coral), HG world colours, CJK font stack, clamp.
  - `Grade.tsx` — `HgGrade world="city|desk|studio|night"` per-world grade; `Caption` (screen-flat main ≥ 65 px + sub ≥ 36 px).
  - `Persona.tsx` + `Silhouette.tsx` — ID-card persona/role cards with rim-lit silhouettes (elder, young, man, elderMan).
    The ONLY way Чжао / Вэй / Сяо Линь appear. Real people only by name caption + source, never a photo.
  - `AppUI.tsx` — our own app UI: `PhoneFrame`, `OrderScreen` (rows + live status), `ChatBubble`. Build SMS-code modal, video call,
    hacker terminal, subscribe button the same way (Russian text, no real app logos).
  - `Ticket.tsx` — `TalonPrint` thermal ticket printing out of a slot (Russian талон, Chinese 号 tickets, receipts 188 ¥).
  - `Stamp.tsx` — `InkStamp` (slams, grainy ink) and `Sticker`.
  - `Desk.tsx` — 2.5D wood desk under a lamp (cards/papers lie on it). `Doc3D.tsx` — REAL 3D desk (Poly Haven wood PBR) with the
    GB/T 47801-2026 document, rubber stamp, ink imprint; `useTex` (texture loader that blocks the frame until decoded and forces a
    redraw: use it for every texture inside a ThreeCanvas). SP13 reuses `DocDesk3D`: add rows/stamps by drawing on the page canvas.
  - Shared kit you can import: `Footage`, `Word3D`, `ForegroundMatte`, `CounterPlate`, `LimeNumber`, `PinLabel`, `OutlineText`,
    `race/TrackedLabel` (tracked labels; use `dimOthers` to isolate one person in a crowd), `three/CameraRig` (+ `project()`),
    `three/env` (GLSetup, StudioEnv), `three/Hdri`, `Backgrounds` (Graphite/Studio/Tech, Grain, Vignette), `Transitions`, `Edit`.
- Tools (`tools/hg/`): `pxsheet.py` (Pixabay search → contact sheet), `../b1/cvsheet.py` (Coverr), `fetch.py` (download + trim/grade
  via prep_footage.sh to `public/footage/hg/<name>.mp4` + append to `footage.json`; refuses AI-generated clips), `skymatte.py`
  (sky matte so a word stands BEHIND towers), `../track.py` (OpenCV tracking, `global` mode for drone shots), `../depth.py` /
  `../cutout.py` (2.5D depth parallax, rembg cut-outs), `music_bed.py` (already run), `mix_hg.py`, `render_hg.sh`, `bundle_hg.mjs`.
  Stills: `node tools/hg/bundle_hg.mjs out/.bundle_hg` once, then `SERVE_URL=$(pwd)/out/.bundle_hg node tools/stills.mjs <dir> HG1-Ch1:30,90`.
  Re-bundle after code changes (≈ 40 s). The bundle dir is shared: builder A uses `out/.bundle_hg_a`, builder B `out/.bundle_hg_b`
  (`BUNDLE=$(pwd)/out/.bundle_hg_a tools/hg/render_hg.sh hg_c1`).

## Rules (owner's critique of the previous film: avoid every one)
- Content in frame from frame 1 in every graphic shot (no empty/dark openings, no slow fade-ins from black).
- No split-flap boards. No garbled glyphs on any held frame.
- A stock clip at most twice in the whole film (different trims). Check `footage.json` (chapter hg_c0 already used: phone hands
  174003, feet 3627, hospital aerial Coverr rmWTPp3UZj (twice), elders park 6096, Shanghai 177032, hall from above 6387,
  office 4723, night train 316737, carer 229069 / 229071).
- No generic off-style stock (doctor with tablet, woman with headphones, smiling call-centre). No faces pretending to be our characters.
- Text never cut by frame edges or overlapping other text; keep 80 px margins. Secondary captions ≥ 35 px (3.2 %), main words ≥ 65 px.
  TrackedLabel underestimates the width of long Cyrillic names: for names > 10 letters use size ≤ 54 and check the still.
- Middle chapter (ЦЕНА ЗАБОТЫ) must not be a slow number parade: ONE number per shot, every number is an object (receipt, wad,
  balance, dot grid), real footage between graphics; numbers exactly as narrated with hedges («около», «примерно», «по оценке»).
- Finale (ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ, 598–616): exactly three beats + the question card. No extra beats.
- Real footage 1–3 s per shot; graphics 4–10 s with an event every 1–1.5 s; never two different graphic scenes in a row without a
  real shot between (except a deliberate continuous scene).
- 3D: at most 2–3 shots per chapter (SCENE_PLAN marks which). CPU render (swangle): keep 3D shots ≤ 8 s, test at stills first.
- Sources on screen: Синьхуа / полиция Шанхая / суд / «Ицай»/Sixth Tone/ООН as small `SourceCredit` text («по данным …»), no logos,
  no news footage, no Chinese state media footage, no AI images.

## Footage
Pixabay API (env `PIXABAY_API_KEY`, never print it; scripts send a User-Agent), Coverr API (proxy-injected key), Wikimedia Commons
(gently, descriptive User-Agent, PD/CC with credit), NASA/PD. Pixabay is weak on hospitals: search Coverr and Pixabay with several
words («hospital building», «clinic corridor», «waiting area», «queue», «ticket machine», «pharmacy», «x-ray», «blood test tube»,
«train station crowd», «bus at dusk», «seoul street», «tokyo street», «moscow street»). Where nothing fits, build the shot
(own UI, desk, studio, 3D) rather than use off-style stock. Record EVERYTHING via `fetch.py` (it appends to footage.json; if you add
records by hand: re-read, append, keep JSON valid).

## Audio
- Music: ONE continuous bed `ru_geo/hired_grandchild/music_full.wav` (617.3 s, done; gitignored). Do not replace it per chapter.
- SFX: write `tools/hg/sfx_hg_cN.py` like `sfx_hg_c0.py` (soft synth helpers from `tools/sfx_c_common.py`; whooshes/scrapes quiet and
  low-passed). `mix_hg.py` checks SFX ≥ 18 dB below the voice and lowers it automatically; final −14 LUFS.
- `render_hg.sh hg_cN` renders chunks (resumable), mixes voice + ducked music + SFX for the chapter window and writes
  `out/episodes/hired_grandchild/hg_cN.mp4`.

## Practical
- Bash calls < 2 min; long jobs: `setsid nohup … &`, poll with `timeout 110`. ONE render worker at a time per builder.
- Disk is tight (~3 GB free): delete `raw/hg/*` you downloaded and `out/hg_cN/chunks` after the final chapter mp4 is written.
- Do NOT commit or push git. Never commit media.
- Report: chapter mp4 path/duration/LUFS, shot list as built (one line each), substitutions vs plan, what still falls short.
