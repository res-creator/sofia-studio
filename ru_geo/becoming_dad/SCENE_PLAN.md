# SCENE PLAN: «Почему почти невозможно стать папой?» (v2, director pass)

This is the builders' working document. It follows PRODUCTION_V2.md (binding) and docs/VISUAL_STANDARD.md (recipes Г*/П*).
Project: `ru_geo/studio` (Remotion 4 + three.js, copied from ref_pilot). Kit: `studio/src/lib` (list at the end).
Bar for the whole film = the finished cold open: `studio/out/episodes/becoming_dad/c0_cold_open.mp4`
(source: `studio/src/chapters/c0_cold_open/`). Watch it before you build anything.

Times are FILM seconds (= vo.mp3 seconds). Every cut sits on a real voice pause: run
`ffmpeg -i ../becoming_dad/vo_clone/vo.mp3 -ss <a> -t <b> -af silencedetect=n=-38dB:d=0.12 -f null -` for your chapter and
write the pauses into the header of your `timeline.ts` (see c0). Narration text and order never change. Numbers on screen =
numbers in the narration, with the same hedges («около», «по разным оценкам», «до»).

## 0. The film in one paragraph
A race told in three worlds that keep cutting and morphing into each other. **Race world** (real marathon footage, daylight,
punchy grade, a TV-sports HUD with a running clock that never resets inside a race sequence). **Micro world** (our own 3D
microscopy: translucent cells, deep teal fluid, caustics, bokeh, lab HUD with ×400 and a true scale bar). **Data/history world**
(warm paper and amber: archive engravings in 2.5D, physical charts, warm embryo spheres for the sensitive facts).
Main transition device = match cuts between worlds: the SAME graphic object survives the cut (Гоша's name plate jumps from a
runner to a cell; the race clock becomes a cycle dial; the finish tape becomes the egg membrane; the microscope eyepiece opens
one world onto the other). Гоша (№ 1) is the through-line from the first minute to the last shot, where the plate finally
lands on the viewer: «ВЫ».

## 1. Rules for every builder (from the diagnosis of the last film)
- A shot shows an IDEA, not the sentence. One thought = 3–6 visual decisions, alternating real ↔ graphic (VISUAL_STANDARD §1).
- Subject fills the frame: hero objects 40–70% of frame height; no tiny thing in a big dark void. Foreground/background in
  every 3D shot (MicroStage: blurred back layer + sharp front + bokeh). Something always moves: camera drift (never static),
  secondary motion (tails beat, flaps flip, clocks run, particles float), events every 1–1.5 s inside long graphic shots.
- Graphics live INSIDE footage: tracked labels (`tools/track.py`), words behind people (`tools/depth.py fgseq` + ForegroundMatte),
  HUD that belongs to the race broadcast. Avoid footage with a pill stuck on top.
- Text: smallest on-screen text 28 px (HUD labels 30, values 64–150). Contour numbers only through `OutlineText`
  (clean ring, no artefacts). Max 3 accent colours per frame; lime #D7E012 only for numbers/markers.
- Never repeat the same recipe more than twice in a row. Never graphite + white model as a default: pick the world.
- Grades: wrap every shot in `<WorldGrade world="race|micro|paper|warm">`; HUD/labels go in `top` so they stay clean.
- Footage: specific to the words (marathon start/finish/route for race lines; not «any city»). Pixabay (`tools/pixabay_search.py`,
  drop anything tagged «ai created/generated»), Commons/NIH/Wellcome PD/CC with credit. Every clip → `studio/footage.json`.
- Tone: warm, witty, respectful; advertiser-friendly: no nudity/sexual imagery; anatomy only as stylised textbook-level shapes
  (the reproductive tract is ALWAYS a race-course map / tunnel, never an anatomical drawing). Sensitive facts (loss, infertility)
  in the warm world: slow, quiet, no red, no drama, no hits in the SFX.
- Chapter change: П2 flash → `ChapterCardV2` (1.7 s, number + title, background = the chapter's own world blurred) → straight
  into that chapter's strongest real shot. Chapter card sits in the chapter's timeline at its start (t_chapter … t_chapter+1.0
  is silence + card).

## 2. Set pieces (14) and connective coverage, per chapter

### ХОЛОДНЫЙ СТАРТ 0.0–50.6 — BUILT (`chapters/c0_cold_open`), the quality bar
**SP1 «Забег в прямом эфире» 0.0–15.0 (race world).** Feet on asphalt + start pistol; HUD bug «LIVE · ЗАБЕГ · ПРЯМОЙ ЭФИР» with
a race clock that keeps running across all race shots; «МИЛЛИОНЫ» standing inside the start corral (near runners pass in front:
depth matte); drone over the finish arch with a globally tracked «ФИНИШ» tag and HUD stats (миллионы → несколько сотен);
a PBR gold medal (Poly Haven HDRI) swinging over the defocused race («Приз: один»); a navigation panel failing («КАРТА нет,
ПОДСКАЗКИ нет»); a lime ruler from one runner-length up the road to the arch while the camera pulls back 1.55→1.0, ×1 → ×1 000.
**SP2 «Окуляр» 15.0–19.7 (race → micro).** Medellín marathon from above, participant counter rolling to 300 000 000 →
microscope eyepiece closes, refocuses, opens on the swarm flowing up the screen like the street did (Eyepiece transition).
**SP3 «Знакомьтесь, Гоша» 19.7–31.9 (label match cut).** OpenCV-tracked name plate «ГОША № 1» on a real runner (crowd dims) →
hard cut, the SAME plate on a 3D cell (×400, scale bar 10 мкм, «ХВОСТ: 1», «НАВИГАЦИЯ: КАРТА нет, НАВИГАТОР нет» rhymes with
SP1) → pull-back with motion smear to the swarm, «300 МЛН / бегунов на старте» → swarm thins, lime rings on the few
(«ДО ФИНИША: единицы») → push back to Гоша inside a ring («в группе финиша · не в курсе»).
Connective 31.9–50.6: split-flap stadium board («ГЛАВНОЕ ЧИСЛО», digits keep scrambling, «покажем в конце выпуска»), the
listener with headphones (you), the race strip «ВЫ → ЦИФРА ? → ЧИСЛО/ФИНИШ»; warm data world for «около 1/3 беременностей,
выявленных по гормону…» (three early embryos, the third quietly loses focus; time strip «чаще всего — очень рано»);
episode title over the swarm → flash.

### СТАРТ 50.6–121.6 (card «1 СТАРТ», bg: corral footage)
**SP4 «Стартовый коридор» 51.6–86.2.** The range as a race-start corral. Real corral footage (px15741 has pace boards
«401–500»): replace the board numbers with our own tracked boards (global/object track) and build the idea «у каждого число
своё»: the corral stretches/shrinks (time-remap + crowd density overlay) while a HUD range slider runs «десятки миллионов …
несколько сотен миллионов», «300 млн = верхний край» marked at its top. Then 69.1 «39 млн»: the lower bound becomes a PAINTED
LANE LINE on an athletics track (3D track in perspective, or real track footage with the line composited on the asphalt,
depth-matted under runners' feet), label «39 млн · нижняя граница диапазона»; «каждый двадцатый» = 1 of 20 runner icons
(cut-outs of real runners, rembg) stepping behind the line; 81.4 «это просто отметка на графике»: camera cranes up and the
lane line becomes a line on a graph (race → data match cut). Narration numbers exactly: «39 млн», «примерно каждый двадцатый».
Connective 86.9–102.5 «Зачем столько бегунов»: road-trip footage (highway, real), a jerrycan cut-out drops into frame
(«лишний бензин»), car fuel gauge needle (real macro footage if found; else 3D PBR dial) whose scale relabels to the crowd count;
«другие объяснения обсуждают» → question marks as road signs on the route map.
**SP5 «Анатомия бегуна» 103.1–119.5 (micro, product-teardown style).** Hero cell on the micro stage, camera orbits; exploded
view: head / midpiece / tail slide apart along the axis with Г2 callouts «головка: ДНК», «шейка: запас энергии»,
«хвост-жгутик ≈ 0,05 мм» (lime number) + true ScaleBar; then «0,05 мм» compared to a real object at the same scale (photo
cut-out of a human hair / pencil line under a macro lens: 2.5D card in the micro fluid). 111.8 «Спросить дорогу не у кого»
— a lone road sign «?» drifting past Гоша (cut-out), joke beat; 117.2 «лёгкая часть» → П1 pixel to the race strip HUD: progress
bar barely moved.

### ТРАССА 121.6–192.8 (card «2 ТРАССА», bg: route map)
**SP6 «Полоса препятствий» 122.6–157.0.** The route = an obstacle course map (race-course map style, NOT anatomy): a 3D
relief map / tunnel with checkpoints «КИСЛОТА», «СИТО», «ТРУБА», the race HUD counter rolling DOWN at each gate («многие
гибнут в первые минуты» → «несколько тысяч» → «сотни или меньше», with «по разным оценкам»). Each checkpoint gets its own
world shot: acid = real litmus/pH strip turning colour (macro footage or photo cut-out) dissolving into micro fluid with amber
haze; «слизь как сито» = micro 3D mesh of fibres (instanced tubes) the swarm pushes through, sluggish cells get caught (lab HUD
«ПРОПУСК / ЗАДЕРЖАН» tags on cells); «на каждом повороте меньше» = real aerial of a winding road race with runners peeling off
(dim them with a depth/track mask), counter falling. 155.1 «Источники дают разные цифры» → two HUD counters disagree.
**SP7 «Приют: секундомер → дни» 157.6–171.3.** Real: runners resting at a refreshment station / tent at night (race world,
night grade); micro: cells resting against a wall in the tube (3D, calm). Match cut: a race stopwatch (3D PBR, HDRI) whose
dial morphs into a DAY counter: «не минуты, а дни». «Запомните это» → the stopwatch freezes with a lime bracket, flagged for
later (it returns in SP10).
Connective 171.9–190.5: Гоша in the tube: tunnel light (real tunnel footage with the micro grade), dice (3D PBR dice on felt)
for «отчасти случайный», «точной карты нет» → the course map with an un-drawn part (dashed). 188.0 «тот, кто сам не бежит» →
finish arch footage, slow push.

### ВСТРЕЧА 192.8–230.7 (card «3 ВСТРЕЧА», bg: egg glow)
**SP8 «Та, кто не бежит» 193.8–211.7.** A huge 3D egg on the micro stage (Membrane spheres: zona as thick clear shell, corona
cells as instanced small spheres, warm amber inner light; scale: egg ≈ 20× head, use real proportions); camera dollies around
it while it stays still (it waits). «одна за месяц» → a calendar page (real paper, history/warm world) with one circle;
«несколько сотен за жизнь» vs «в тысячи раз больше к рождению» → two physical heaps (glass jar of a few hundred beads vs a
warehouse-size heap, scale jump with a П3 pull-back). 206.4 «десятки бегунов вокруг» → swarm arrives, rings around the egg.
**SP9 «Фотофиниш» 212.4–228.4.** The finish tape (real slow-motion finish footage) match-cuts to the egg membrane: the
winner's head fuses, a shock ripple runs across the zona (shader ripple), others bounce off. 218.1 «Гоша пришёл вторым» →
PHOTO-FINISH strip (classic slit-scan race photo look built in code: vertical time strip, two cells crossing the line,
timing «+0,00…» and «2» on Гоша's plate). Subscribe beat 221.5–228.4: light, witty: Гоша's plate with a small «😢»-free sad
tilt, HUD «ПОДПИСАТЬСЯ» styled as the race bug (no logos), «дальше: чего ему не хватило — не скорость».

### ОКНО 230.7–302.3 (card «4 ОКНО», bg: clock)
**SP10 «Окно» 231.7–266.6.** The stopwatch from SP7 returns and morphs into a cycle dial (3D PBR watch bezel with 28 day ticks):
the 6-day fertile window lights up as a lime arc, the last day = ovulation. Two bars on the dial: egg «12–24 ч» (thin amber)
and runners «до 5 дней» (long teal). 252.3 Гоша's plate waits in a «зал ожидания» — the micro world calm, clock running fast
(time-lapse light), «нужна не скорость, а терпение» → the egg appears, the one who stayed gets the ring.
Connective 267.2–299.9: chance per day as physical glass columns on the dial (≈10% … до трети; never > 1/3 → a glass ceiling
line), coin toss (3D PBR coin or real slow-motion coin footage) «орёл или решка»; 282.7 «день овуляции плавает» → the window arc
slides month to month (real calendar pages flipping, warm world); «несколько месяцев — обычное дело» → 3–6 dials in a row.

### ЦЕНА МЕСЯЦА 302.3–410.8 (card «5 ЦЕНА МЕСЯЦА», bg: slot reels)
**SP11 «Шесть замков» 303.3–350.4.** Six events = six reels of a mechanical counter / six combination-lock dials (split-flap kit
or 3D PBR reels): each locks as it's named (кислота и слизь · труба · созрела вовремя · встретились в окне · оплодотворение ·
закрепление), «минимум шесть событий, и все в одном месяце». 318.9 result «от одной пятой до трети» as two lime marks on a
physical scale; «чаще нет, чем да» = the reels spin again. 335.7 «Возьмите кубик»: 3D PBR dice (HDRI, felt table, real bounce
with motion blur), two throws, six on the second, «примерно у каждого третьего».
Connective 351.1–368.1: age (warm data world): a bent-wire 3D curve on paper, «выше в 20-е и начале 30-х», «у мужчин мягче»;
«по группам, не про конкретного человека» → the curve dissolves into a crowd of real faces (stock, blurred, respectful).
368.8–408.6 (sensitive, warm world, quiet): the early embryo (Morula kit) drifts to the wall and settles (implantation, stylised);
«около трети … заканчиваются потерей» echoes the cold-open shot (same three embryos, same composition: visual rhyme); «виноватых
нет» on a calm real shot (couple walking, backs, warm light); «каждый шестой» = 1 of 6 real people (cut-out portraits) lit warmer.
408.6 «Но откуда мы всё это знаем?» → П7 smear into history.

### ВЗГЛЯД В ПРОШЛОЕ 410.8–519.2 (card «6 ВЗГЛЯД В ПРОШЛОЕ», bg: Delft painting)
**SP12 «Микроскоп Левенгука» 411.8–442.6 (history world).** «1677» counter plate on a Delft cityscape (PD painting in 2.5D:
`tools/depth.py image` + DepthPhoto, paper grade, dust particles). His real microscope replica (ph_lw_replica → rembg cut-out)
as a CutoutCard turning in warm light, a hand-size scale; the camera dives into the tiny lens → Eyepiece transition
(history → micro, reverse of SP2) onto his own drawing (ph_lw_drawing) animated in 2.5D, then our 3D cells match its poses.
«неприличной … сдержанно» → letter page (Philosophical Transactions PD scan) with a modest highlight. «шлифовать стекло лучше
всех» → macro of glass lens grinding (footage if found) or 3D lens PBR with caustics.
**SP13 «Гомункулус-матрёшка» 443.3–478.2.** Hartsoeker 1694 drawing (ph_hartsoeker) in 2.5D; the camera pushes into the head
and finds a smaller one inside, and again (Droste zoom, 3 levels) = «как матрёшки»; a real matryoshka cut-out opens in sync
(warm world). «сам этого не видел» → the drawing's lines fade to dashed. 462 «в 19 веке увидели встречу двух клеток»:
ph_sperm_egg micrograph with depth parallax, П7 into our 3D fusion shot (reuse SP9 ripple), «сложнее и интереснее».
**SP14 «Эстафета предков» 478.9–517 (+ payoff in ИТОГ).** A relay race through time: baton passes between real runners'
hands (macro footage) → a single line of runners (instanced rembg cut-outs, each in a slightly older grade: colour → sepia →
engraving → stone-age silhouette near ph_irhoud's site) receding to the horizon; HUD «ПОКОЛЕНИЙ ПОДРЯД: ≥ 12 000», «≈ 300 000
лет». 496.5 «1 из 400 триллионов» on the split-flap board that jumps orders of magnitude and never settles («игра с
допущениями»); «ни одно звено не было гарантировано» → one baton almost drops (slow-mo), caught.

### ИТОГ 519.2–588.6 (card «7 ИТОГ», bg: swarm)
Connective «Три масштаба» 520.2–554.1: the same idea at three zoom levels in one continuous move: one runner (micro, «шанс
ничтожный») → one month (cycle dial, «примерно четверть», lime) → one year (12 dials, «у 8–9 из 10», with «по разным данным»).
538.4 «обратиться к врачу совершенно нормально»: calm real clinic exterior/consultation (stock, respectful). 549.3 «природа не
ставит на одну попытку»: swarm + spare days on the dial + many months: three worlds side by side (triptych).
Payoff 575.0–588.5: «Гоша проиграл забег, а вы нет»: the name plate leaves Гоша, flies through the relay line of 12 000
generations and lands on the listener from the cold open: «ВЫ». End card over the race at golden hour, comment prompt.

## 3. Transitions (use these, in this order of preference)
| Device | Where |
|---|---|
| Label match cut (same plate survives the cut) | race ↔ micro (SP3, payoff), runner ↔ ancestor (SP14) |
| Eyepiece (`lib/Eyepiece`) | race → micro (SP2), history → micro (SP12) |
| Object morph match cut | stopwatch → cycle dial (SP7→SP10), finish tape → membrane (SP9), lane line → graph (SP4) |
| П3 pull-back reveal | macro → wide (swarm300, heaps in SP8) |
| П1 pixel / П2 flash | graphic → footage once per chapter / chapter cards only |
| П7 smear | between history plates |
Hard cuts for everything else (85%).

## 4. Audio
Voice untouched. Music `becoming_dad/music.wav` (537 s, ends before 589.2 s: the editor extends/loops the tail for ИТОГ) ducked
under the voice (`tools/mix_audio.py`, sidechain). SFX synthesized per chapter (`tools/sfx_<slug>.py`, helpers in
`sfx_c_common.py`, ×0.4, low-passed): race = crowd bed, footsteps, HUD pops; micro = underwater bed, soft pops, whooshes on
camera moves; history = paper, clock ticks; warm/sensitive = pad only. Mix −14 LUFS per chapter window (seamless concat).

## 5. Kit (studio/src/lib) — use it, extend it, don't re-invent it
- `Grade.tsx` WorldGrade (race / micro / paper / warm): grade + split tone + vignette + grain, HUD in `top`.
- `race/Hud.tsx` HudBug (LIVE + title + running clock), HudStat (label + big value, wipe-in), HudProgress (route strip with
  waypoints), rollValue/fmt (odometer numbers with thin spaces).
- `race/TrackedLabel.tsx` name plate + corner brackets + leader, follows an OpenCV track JSON or a projected 3D point; dimOthers.
- `ForegroundMatte.tsx` + `tools/depth.py fgseq`: words/graphics BEHIND people in footage.
- `micro/MicroScene.tsx` spermGeometry/SpermSwarm (instanced, GPU tail wave, fog, highlight), Sperm (hero), MicroBackdrop
  (fluid, caustics, light shafts), Bokeh (real defocus), Membrane, Morula, makeSwarm/swarmPos (to pin 2D overlays to cells).
- `micro/MicroStage.tsx` two-layer DOF stage + motion smear; `micro/LabHud.tsx` LabFrame, ScaleBar, StatusCard.
- `three/Hdri.tsx` Poly Haven HDRI IBL (public/hdri: studio_small_09, brown_photostudio_02); `three/Medal.tsx` PBR example.
- `DepthPhoto.tsx` 2.5D parallax from one photo/painting + depth map; `CutoutCard.tsx` rembg cut-out as a lit card.
- `Eyepiece.tsx` world-morph transition; `SplitFlap.tsx` stadium board; `OutlineText.tsx` clean contour text (2× supersampled
  morphology ring, one SVG per string); `ChapterCardV2.tsx` chapter card.
- Old ref_pilot kit still there: Footage/Plate, Word3D, LimeNumber, Callout/Callout3D, CounterPlate, MapSatellite, Transitions.
Tools: `pixabay_search.py`, `track.py` (object / global), `depth.py` (image / fgseq), `cutout.py`, `prep_all.py` + footage.json,
`stills.mjs` (look-dev stills: always check stills next to reference frames before rendering), `render_chapter.sh` (resumable).

## 6. Render budget (measured on the cold open, software WebGL, 4 CPUs shared)
Footage + HUD shots ≈ 1–2 s/frame; micro-world shots ≈ 5–7 s/frame per still (two 1080p canvases), PBR + HDRI ≈ 3 s.
Plan ≈ 2–3 h per 70 s chapter with CONC=2. Look-dev with stills, render each chapter once.

## 7. Known gaps after the cold open (fix forward, don't copy)
- Wide swarm shots (300 МЛН, «единицы») read as fine noise at 1080p: for wide micro shots use fewer, larger cells close to the
  camera + the far layer as glow, and always give the eye one sharp hero in the foreground.
- The micro world is still a little dark/monotone teal: vary it per chapter (amber key light near the egg, cooler in the tube,
  denser haze in «слизь»), and keep 1–2 warm accents per frame.
- Medal ribbon is a flat plane: for hero PBR props use real CC0 models (Poly Haven models API) or a proper cloth curve.
- HUD panels (StatusCard/HudStat) are clean but generic; don't use them more than once per minute; prefer in-scene graphics.
- No real microscopy footage yet (Pixabay has little usable): search NIH/Wellcome/Commons for PD/CC phase-contrast video for
  1–2 inserts per chapter (credit on frame), so the 3D world is anchored to reality.
- Motion blur is CSS directional smear on camera moves only; for fast object motion render sub-frames with
  @remotion/motion-blur <CameraMotionBlur samples=5> on that shot only (×5 render time).
