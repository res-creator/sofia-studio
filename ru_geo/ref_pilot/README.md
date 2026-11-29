# ref_pilot — «Мысленный эксперимент» episode engine (Remotion + three.js)

Pilot = cold open (0.0–31.5 s) of «Как высоко можно построить?», built shot by shot from
`ru_geo/building_height/STORYBOARD_REF.md` in the visual language of `ru_geo/docs/VISUAL_STANDARD.md` v2.
The project is laid out for the **whole episode**: one Remotion project, one folder per storyboard chapter,
a shared component library, a footage manifest and a resumable per-chapter render script.

## Layout
```
src/
  index.ts, Root.tsx          registers, per chapter: the chapter edit (e.g. C0-ColdOpen) + one composition per shot (S0-05-shaftWord …)
  lib/                        SHARED, reusable across chapters/episodes
    theme.ts                  palette (§2), easing presets (§5), fps
    fonts.ts                  Montserrat / Golos Text (OFL, local woff2)
    Backgrounds.tsx           TechBackground (СИН + blueprint lines), GraphiteBackground (ГРАФ), StudioBackground (СВЕТ), Vignette, Grain
    Type.tsx                  LimeNumber (lime fill + dark outline, typed per char), OutlineGlyphs (Г6 outline digits popping in random order),
                              Pill (label tablet), PinLabel (map label + pin), Callout (Г2 45° leader + number), Bracket (Г4), SourceCredit
    Word3D.tsx                Г5 huge extruded word placed in a real shot (perspective, cast shadow, left→right reveal)
    Footage.tsx               Footage (graded clip + camera push/pan/shake + in-scene children + credit), Plate (still photo)
    Transitions.tsx           PixelFilter/PixelDissolve (П1), WhiteFlash (П2), WhipBlur (П4/П7), MotionSmear (directional motion blur)
    Edit.tsx                  ChapterEdit: shots → <Sequence>s + outgoing transitions (cut | pixel | flash)
    MapSatellite.tsx          Г12 satellite plate with camera, CountryPop (Г9 country pushed out: flat accent `fill` or `flag`), FlagPin, DashedRoute, MapPin
    ChapterCard.tsx           Г7 chapter card: graphite, giant outline number (morphology outline, no inner contours), 3D icon pop, word typed per letter
    CounterPlate.tsx          Г11 silver counter plate: opens from a strip, digits roll to `text` (e.g. "1854") or odometer `value` (km)
    Callout3D.tsx             Г2 callouts / edge dashes / Г4 brackets pinned to 3D points (project with the shot camera)
    SparksOverlay.tsx         spark streaks projected from 3D into 2D (glow)
    three/                    react-three-fiber pieces (all driven by useCurrentFrame, no useFrame)
      env.tsx                 GLSetup (ACES, sRGB, clipping), StudioEnv (soft-box PMREM reflections, no network HDR)
      CameraRig.tsx           frame-driven camera + project() to pin 2D overlays to 3D points
      SteelRope.tsx           procedural 6×19 wire rope (instanced per lay period), SteelRopeLite (far LOD), broken wires
      Shaft.tsx               endless lift shaft (ribs, rails, lamps, fog)
      TowerModel.tsx          supertalls in one scale (1 unit = 100 m): variant "burj" | "taipei" | "jeddah"; window-grid facade on a
                              matte-satin material; reveal/clipX/slabs, GhostTower (dashed). TOWER_HEIGHT per variant
      RopeHank.tsx            «моток троса» icon (steel or dark/carbon), useStrandTexture (twisted-strand map for rope tubes)
      SteelRope.tsx           … + RopeEndCaps (cut face: 7×19 wire discs)
      Scales.tsx              Г17 chrome balance, RopeCoil, MiniCabin
      GroundShadow.tsx        soft contact shadow
  chapters/
    index.ts                  CHAPTERS registry
    c0_cold_open/             timeline.ts (shots, frames, VO-aligned), index.tsx (chapter edit), scenes/*.tsx
  data/arabia_map.json        country outlines (Natural Earth) projected into the satellite plate
footage.json                  footage manifest: every clip/photo, source URL, trim, licence, on-screen credit
tools/
  prep_footage.sh             trim/scale/grade one clip → public/footage/<name>.mp4
  prep_all.py                 rebuild all footage from footage.json (downloads Pixabay originals into raw/)
  make_map.py                 satellite plate + country paths for the map shot
  stills.mjs                  look-dev: bundle once, render many stills  (node tools/stills.mjs <dir> S0-12-scales:0,40,80)
  sfx_c0_cold_open.py         synthesized SFX cue sheet for the chapter (numpy; owner: quiet, ×0.4)
  mix_audio.py                VO + ducked music + SFX for a film window → −14 LUFS
  render_chapter.sh           resumable chunked render → silent mp4 → SFX → mix → final H.264/AAC
  make_credits.py             CREDITS.md from footage.json
```

## Setup
```
npm ci                                  # Remotion 4.0.547, three r179, r3f 9, drei 10
python3 tools/prep_all.py               # footage → public/footage (git-ignored)
python3 tools/make_map.py <ne_50m_admin_0_countries.geojson>   # map plate (needs ../lemo/bh_map/assets)
```
`remotion.config.ts` points Remotion at the preinstalled headless Chromium and uses software WebGL (`swangle`).
On a machine with a GPU set `REMOTION_BROWSER` and change the GL renderer to `angle` — 3D shots get ~10× faster.

## Render
```
setsid nohup tools/render_chapter.sh c0_cold_open > out/c0.log 2>&1 &     # resumable; re-run after a crash
# result: out/c0_cold_open/c0_cold_open.mp4  (copied to out/pilot_cold_open.mp4 for the pilot)
npx remotion studio                                                     # interactive preview of every shot
node tools/stills.mjs out/stills C0-ColdOpen:0,300,600                 # quick stills
```

## Adding a chapter (e.g. chapter 1 «Трос»)
1. `src/chapters/c1_rope/timeline.ts`: `FILM_FROM` (film frame where the chapter starts), `SHOTS` (local frames,
   aligned to VO pauses — run `ffmpeg -i vo.mp3 -af silencedetect=n=-38dB:d=0.12`), `TOTAL`.
2. `scenes/*.tsx` using `src/lib` components; `scenes/index.ts` maps shot names → components.
3. `index.tsx` exporting `chapter` (copy c0), add it to `src/chapters/index.ts`.
4. Footage → `footage.json` + `python3 tools/prep_all.py --only <name>`; SFX cue sheet `tools/sfx_c1_rope.py`.
5. `tools/render_chapter.sh c1_rope`. The full film = concat of chapter mp4s in order (audio is mixed per film window,
   so chapter files butt together seamlessly).

## Rules baked in
Palette/backgrounds/type sizes from VISUAL_STANDARD §2–4; numbers on screen = narration; small CC credit bottom-right
on every CC frame; no AI images; SFX quiet (×0.4, low-passed); music ducked under VO; −14 LUFS.
