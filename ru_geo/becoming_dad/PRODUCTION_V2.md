# «Почему почти невозможно стать папой?»: production brief (new visual level)

The owner approved the reference-style episode «Как высоко можно построить?» as a finished stage and wants the NEXT episode
to be visibly better in direction, graphics, motion and editing. She agreed with this diagnosis of the previous episode
(do not re-analyse, apply it):
- shots illustrated each sentence literally instead of showing an idea; few strong set pieces;
- graphics built from primitives (white untextured models, grey boxes, flat icons) → "programmer graphics", not cinema;
- empty frames: tiny/thin subjects centred in a big dark void; no foreground/background, no depth;
- real footage generic (any city, any site) instead of specific to the words;
- graphics alternated with footage instead of living inside it (few composites);
- motion: elements pop in and freeze; little camera drift, secondary motion, parallax, motion blur;
- small unreadable pills, cluttered chapter cards, outline text artefacts;
- the same recipe (navy bg + white model + lime bracket) repeated many shots in a row;
- chapters built by different agents with different handwriting; nobody edited the film as one piece.

## What the owner wants now (binding)
- Find visual ideas, metaphors, unexpected compositions and attention hooks; do not just illustrate each phrase.
- Realistic objects, quality textures, light, shadows, reflections, volume, depth, perspective where justified.
- Mix real footage, photos, archive, 2D and 3D, animation, infographics and compositing; integrate graphics INTO real shots.
- Expressive editing: camera moves, zooms, fly-throughs, object dynamics, transitions, scale changes, rhythm, visual links
  between scenes.
- Deliberate composition: no empty frames, no tiny subjects, no monotonous centring, no repeated solution.
- Visual language follows the content of each scene; graphite bg + white objects is NOT a universal template.
- Use every tool actually available in this environment; don't limit visuals because the familiar way is easier.
- One coherent film, not a sum of chapters.
- Not a literal copy of the reference; comparable level of direction, expressiveness, dynamics and execution, gradually
  forming the channel's own recognisable style.
- No endless concepts/tests: small experiments only as part of production. Don't ask for approval of obvious steps.

## The episode
Topic: conception, told as a race: «Гоша», one sperm among ~300 million, the route, the filters, the meeting, the window,
the cost of a month, a look into the past (history of knowledge), the result. Script with sources:
/home/user/sofia-studio/ru_geo/becoming_dad/SCRIPT.md, RESEARCH.md; narration ru_geo/becoming_dad/vo_clone/vo.mp3
(589.2 s); sentence timings film.json (align cuts to real voice pauses: silencedetect / faster-whisper word times).
Chapters (film s): ХОЛОДНЫЙ СТАРТ 0, СТАРТ 50.6, ТРАССА 121.6, ВСТРЕЧА 192.8, ОКНО 230.7, ЦЕНА МЕСЯЦА 302.3,
ВЗГЛЯД В ПРОШЛОЕ 410.8, ИТОГ 519.2 → end 588.6.
Never change the narration or its order.
Tone: science, warm, witty, respectful. YouTube advertiser-friendly: no sexual imagery, no nudity, no explicit anatomy
beyond textbook-level stylised diagrams; the race metaphor carries the story. Medical numbers exactly as narrated, with hedges.

## Visual direction for this topic (art director's decisions; develop, don't replace)
Three worlds that cut and morph into each other (this is the episode's signature, so the race metaphor is the visual spine):
1. **The race world (real, human scale):** real marathon/stadium/crowd/aerial footage, start lines, finish tapes, runners'
   feet, race bibs, timing gantries, maps of routes. Graphics integrated INTO this footage: one runner is tagged «Гоша»
   (tracked label), live race-HUD overlays (position, distance, «осталось»), crowd counts rolling over aerial crowd shots.
2. **The micro world (scientific, cinematic macro):** realistic microscopy-style 3D: translucent cells with subsurface-like
   look, depth of field, particles, caustic light, fluid haze; real microscope footage (Pixabay/Commons/NIH/NASA where free).
   Scale bars and measurement callouts like a lab instrument HUD.
3. **The data/history world:** real archive (old microscopes, Leeuwenhoek's drawings, 17th–19th c. engravings, PD
   paintings animated in 2.5D with depth), documents, charts rendered as physical objects with light and depth.
Match cuts between worlds are the main transition device (stadium crowd → swarm of cells; finish tape → egg membrane;
a stopwatch in the race → a calendar/cycle dial). Colour: each world has its own grade (race: natural daylight, punchy;
micro: deep teal/cyan with warm amber accents; history: warm paper/sepia), unified by the channel's type system and accents.

## Tools to use (evaluate quickly, use what works here)
- Remotion (existing project at /home/user/sofia-studio/ru_geo/ref_pilot: lib, render scripts, footage manifest). Create
  this episode's project as /home/user/sofia-studio/ru_geo/studio (copy ref_pilot's src/lib, tools, configs, package.json;
  run npm install or reuse node_modules via a symlink; keep ref_pilot untouched — another agent is fixing its outline text
  and chapter cards right now; port that fix later).
- three.js with PBR materials, HDRI environment lighting (Poly Haven HDRIs/textures are CC0: download via their public API
  or files), transmission/translucent materials, depth of field, real motion blur for fast shots (sub-frame accumulation),
  instancing for crowds/swarms.
- Free 3D models with clear licences (Poly Haven, CC0 sources; CC-BY with credit) where they beat procedural geometry.
- Photo cut-outs: rembg (pip) to cut real objects out of licensed photos and use them as 2.5D cards in 3D/graphic scenes.
- Depth & parallax: monocular depth (MiDaS/DPT via torch or onnx, if installable) to make 2.5D parallax from photos and
  archive, and to put text/graphics behind foreground objects in footage.
- Tracking: OpenCV feature/optical-flow tracking to pin labels and HUD elements onto moving objects in footage.
- ffmpeg for grading (per-world LUT-like curves), speed ramps, film grain for archive.
- Footage: Pixabay API (key in env PIXABAY_API_KEY), Coverr API (proxy-injected), Wikimedia Commons (gentle, descriptive
  User-Agent), NASA, NIH/Wellcome-type PD/CC collections, archive.org PD. Record source/licence for everything
  (footage.json). No news clips, no AI-generated images, no unlicensed material.
- Rendering: no GPU; plan heavy 3D wisely (cache shots, low-res look-dev, pre-rendered loops, render final once).

## Process (production, not planning)
1. Director pass (one agent): write the episode's scene plan as a short list of 10–14 SET PIECES (strong visual ideas that
   carry several sentences each) plus connective coverage; decide each chapter's look; build the new kit (HDRI/PBR,
   cut-outs, depth parallax, tracked labels, micro-world materials, race HUD); then BUILD AND RENDER THE COLD OPEN
   (0–50.6 s) at final quality as the bar for the whole episode, and write the set-piece plan for the other chapters so
   other builders can follow it.
2. Builders (parallel) produce chapters from that plan and kit.
3. Editor pass (one agent): assembles the whole film, unifies rhythm, transitions between chapters, sound and grade,
   watches it in motion against the reference and fixes.
Do NOT commit or push git. Keep source code and asset manifests reusable.
