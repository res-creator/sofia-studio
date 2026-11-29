# Builder brief: «Почему почти невозможно стать папой?» chapters (step 2)

Read, in this order, and follow:
1. ru_geo/becoming_dad/PRODUCTION_V2.md (owner's binding requirements and the diagnosis NOT to repeat).
2. ru_geo/becoming_dad/SCENE_PLAN.md (14 set pieces, connective coverage per chapter, rules for builders, transitions,
   audio, kit, render budget, known gaps). Your chapter section is your plan; you may improve ideas, never weaken them.
3. The cold open is the quality bar: ru_geo/studio/out/episodes/becoming_dad/c0_cold_open.mp4 and its source
   ru_geo/studio/src/chapters/c0_cold_open/. Your chapter must look like the same film, at the same level or higher.
4. Kit: ru_geo/studio/src/lib (README in ru_geo/studio). Extend it in a subfolder you own (src/lib/<your chapter key>/);
   don't edit existing shared files; if you need a change, copy into your folder.

Known gaps from the cold open to fix forward in your chapters: wide swarm shots read as noise (use fewer, larger near
cells, always one sharp hero in the foreground); micro world too dark and all teal (vary light per chapter: amber near
the egg, denser haze in mucus); flat props (use CC0 Poly Haven models/textures for hero props); HUD panels at most one per
minute, prefer graphics inside the scene; find 1–2 real microscope clips per chapter if any free/PD/CC exist (NIH, Wellcome,
Commons; Commons rate-limits: be gentle); stadium split-flap board must never show garbled glyphs on a held frame.

Rules:
- Align every cut to the real voice (silencedetect / faster-whisper on ru_geo/becoming_dad/vo_clone/vo.mp3); never
  change narration. Numbers on screen exactly as narrated, with hedges.
- Advertiser-friendly: no nudity, no sexual imagery; stylised textbook-level biology only.
- Every shot: deliberate composition (subject 40–70% of frame, depth, no void, no monotonous centring), motion that
  settles with secondary motion, readable type (main word ≥ 6% of frame height), graphics inside footage where possible,
  no two identical solutions in a row.
- Look-dev at low res first; check stills of every shot next to the cold open and the reference; fix; render final once.
- Render with tools/render_chapter.sh (one worker; setsid nohup; resumable chunks). Output:
  ru_geo/studio/out/episodes/becoming_dad/<chapter>.mp4 with your mixed audio window (voice + ducked music + SFX at ~40%,
  −14 LUFS). music.wav is 537 s, shorter than the voice: the last builder (ИТОГ) extends it musically (crossfade loop).
- Each chapter starts with ChapterCardV2 (number + title over the chapter's own blurred world) exactly like the plan says.
- Footage: Pixabay API (env PIXABAY_API_KEY, send a User-Agent), Coverr API (proxy-injected), Commons, NASA, PD archives;
  record everything in ru_geo/studio/footage.json (append; keep JSON valid; re-read before writing). No news, no AI images.
- Disk ~7 GB shared: delete raw downloads/chunks when done. Container restarts: setsid nohup, timeout-110 polling,
  Bash calls < 2 min. Do NOT commit or push git.
- Report: chapter mp4 path/duration, shot list as built (one line each), substitutions vs plan, what still falls short.
