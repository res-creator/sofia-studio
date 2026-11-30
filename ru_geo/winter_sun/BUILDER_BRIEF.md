# Builder brief: «Что если бы солнце зимой вставало в 10 утра?» chapters (step 2)

Two builders work in parallel:
- **Builder A: chapters 1–3** → `ws_c1` ЧАС, КОТОРОГО НЕТ (61.64–112.84), `ws_c2` ТРИ ЗИМЫ БЕЗ ПЕРЕВОДА (112.84–198.12),
  `ws_c3` ЧАСЫ ВНУТРИ (198.12–256.39). A builds the `ClockSun` 3D component (SP3) first; B may reuse it in ch.7.
- **Builder B: chapters 4–7** → `ws_c4` МИЛЛИАРД ПОХОДОВ В ШКОЛУ (256.39–360.17), `ws_c5` КАК ЖИВУТ ДРУГИЕ (360.17–408.86),
  `ws_c6` НАШ РАСЧЁТ (408.86–474.57), `ws_c7` СВЕТЛОЕ УТРО ИЛИ СВЕТЛЫЙ ВЕЧЕР (474.57–545.26). B builds `Coin3D` (SP9).

Read, in this order, and follow:
1. `ru_geo/becoming_dad/PRODUCTION_V2.md` (owner's binding requirements and the diagnosis NOT to repeat) and the owner's
   «средний путь» at the end of `ru_geo/docs/VISUAL_STANDARD.md` (2–3 strong 3D scenes per chapter, the rest footage / 2.5D /
   compositing / fast 2D; 4–6 h for the whole episode → about 1.5–2 h per chapter, render included).
2. `ru_geo/winter_sun/SCENE_PLAN.md` — rules (§1), set pieces (§2), YOUR chapter sections (§3), kit (§4), footage (§5),
   audio (§6), render (§7). You may improve ideas, never weaken them.
3. The cold open is the quality bar: `ru_geo/studio/out/episodes/winter_sun/ws_c0.mp4` and its source
   `ru_geo/studio/src/chapters/ws_c0/` (timeline header shows how cuts were placed on pauses/words).
4. Script `ru_geo/winter_sun/SCRIPT.md` (cue lines «>> {...}» are only hints), facts `RESEARCH.md`, our calc
   `winter_sun/calc/sun_final.json` (already in `src/lib/ws/data/russia.ts`).

Where your code goes (three other agents share this project):
- Chapters: `studio/src/chapters/ws_cN/` (copy the structure of ws_c0: `timeline.ts` with FILM_FROM = chapter start frame and
  TOTAL = chapter length in frames, `scenes/`, `index.tsx` with id `WSN-<Name>`). Register it in `studio/src/ws/chapters.ts`
  (one import + one array entry; that file is ours, only ws builders touch it — re-read before editing).
- Kit: `studio/src/lib/ws/` is shared by the two ws builders: ADD new files (`ClockSun.tsx`, `Coin3D.tsx`, …); do not change
  the signature of existing exports (extend with optional props only). Never edit `src/lib/*.tsx` outside `ws/`, `src/hg`,
  `src/chapters/hg_*`, `src/chapters/c*` (other episodes) or `src/Root.tsx`.
- Tools: `studio/tools/ws/` (fetch.py, pxsheet.py, cvsheet.py, make_map.py, music_bed.py, mix_audio.py, sfx_common.py,
  render_chapter.sh, bundle_ws.mjs). SFX: write `tools/ws/sfx_ws_cN.py` (copy sfx_ws_c0.py).
- Footage: `studio/public/footage/ws/`, names `cN_<what>`; every clip registered in `studio/footage.json` by fetch.py.

Timing:
- Chapter card: the chapter's timeline starts at the card time (e.g. ws_c1 FILM_FROM = round(61.64*30) = 1849). Card shot
  1.0–1.3 s (`ChapterCardV2` number + title, bg = the chapter's own world blurred), then the strongest real shot. The previous
  chapter's last shot has `out: "flash"`. Chapter numbers: 1…7 as in segments.json.
- Cuts on real pauses (`winter_sun/pauses.txt`) or 2–4 frames before a word start (`winter_sun/words.json`). The film.json caption
  times are estimates — don't cut on them. Last chapter TOTAL ends at 545.26 s (frame 16358).

Checks before render (each one is a defect from the previous film):
- garbled glyphs on held frames: NO split-flap; times/numbers via ClockPlate/rollInt/MapClock only;
- no shot opens on an empty/dark frame (check frame 0 of every shot);
- each stock clip used once (see SCENE_PLAN §5 list of clips already used);
- text inside title-safe, no overlaps; main words ≥ 65 px, secondary ≥ 35 px (TYPE in theme.ts);
- footage on-style (winter / dark morning / lamps / snow / low sun); no AI/illustrated stock; no news clips; no faces pretending to be Варя;
- the middle is not a slideshow of numbers: every number is an event, back to footage within 8 s;
- SFX soft (mix_audio.py enforces ≥ 18 dB under the voice; don't add loud whooshes/scrapes);
- numbers exactly as narrated with hedges (≈, около, почти, >).
Look-dev with stills at low cost (`tools/stills.mjs`, frames at 0 / middle / end of each shot); contact-sheet them next to ws_c0
frames; fix; render ONCE.

Render: one worker at a time on the shared CPU: `setsid nohup nice -n 10 tools/ws/render_chapter.sh ws_cN > out/ws_cN.log 2>&1 &`,
poll with `timeout 110`; Bash calls < 2 min. Disk is very tight (< 2 GB free): delete `raw/ws/px*.mp4` after prep; the render script
deletes its chunks. Do NOT commit or push git.

Report back: chapter mp4 path/duration/LUFS, shot list as built (one line each), substitutions vs plan, what still falls short.
