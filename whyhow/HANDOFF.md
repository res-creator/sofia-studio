# Handoff — next session (written Nov 30 2026)

Owner talks Russian; answer in Russian, simply. Read CLAUDE.md, whyhow/README.md and whyhow/STYLE_NOTES.md first (incl. "Critic pass lessons" and "Photo motion").

## State
- EP14–EP22 are finished; all were re-rendered (static photos, quiet SFX FX_GAIN 0.1, 3 s end fade + limiter in atlaskit/mix.py) and checked by critics; fixes applied.
- Published on YouTube: Singapore (EP14). Next to publish: Rjukan (EP22), then Dubai, Tokyo (both fixed before publishing on Nov 30), Diomede, others. Not published yet: EP15–EP22.
- Download pages (Artifacts, parts + downloads capability): see the previous session; each episode's page URL is reused when a video is re-rendered.
- New episodes, scripts written AND critic-reviewed, revisions applied — ready for production:
  - ep23_vernon — "This LA City Has 200 Residents and 50,000 Jobs. Who Runs It?"
  - ep24_kalaupapa — "You Need an Invitation to Enter This US County. Why?"
  - ep25_colma — "This Town Has 1,500 People and 1.5 Million Graves. Who Pays the Bills?"
  - ep26_indiancreek — "This Miami Island Has 89 Residents and 16 Police. Who Are They Guarding It From?"
  Each folder has script.md, SOURCES.md, VISUALS.md, upload_kit.md. Open checks before voicing are listed at the end of each SOURCES.md / the revision notes (e.g. Kalaupapa: have residents returned? Indian Creek: "$25,000 per home lot" figure unconfirmed; Colma: FY2025-26 revenue share, SB 549 appeal; Vernon: Farmer John mural / Village Park photos via Flickr CC).

## Session Dec 1 2026
- EP23 Vernon, EP24 Kalaupapa, EP25 Colma, EP26 Indian Creek: ALL FINISHED (voice, render, covers A/B, SRT, pinned comment, CREDITS, upload kit). Final MP4s are NOT in git (sent to the owner in chat).
- Facts re-checked: Kalaupapa return home still unconfirmed (hedged line kept); Colma: tribes DID appeal (script updated); Indian Creek: "butlers with badges" cut (unconfirmed), audit "out of control" kept; $25,000/lot from the court opinion.
- Fish lessons: never write a respelling in ALL CAPS in say.json (Fish spells the letters: "KOHL-mah" -> "K-O-H-L ma"); Fish sometimes drops the 2nd sentence of a paragraph: split the paragraph (A007/A007B) or join with a colon, then re-voice.
- Indian Creek aerials: USGS The National Map export service (public domain, no login): basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?bbox=...&bboxSR=4326&imageSR=3857&size=1920,1080&format=jpg&f=image — each crop counts as its own photo.
- mix.py sometimes fails once at the loudnorm step (raw wav not found): just run it again.

## Session Nov 30 2026 (late)
- EP23 Vernon DONE: vernon_final.mp4 (9:08, -14 LUFS; NOT in git, sent to the owner in chat), covers A/B, SRT, pinned comment, CREDITS, upload kit with real chapters. No Artifact download page made this time.
- Renderer: photo motion A/C/D/E implemented in atlaskit/scenes.js (`motion`, `spot`, `fit`, `img2`); shots.js beats now accept `cutN`.
- Voice samples: voice_tests/sample3_lively.mp3 and sample2_curious.mp3 are gitignored (owner's voice) — the owner re-uploads them if a new container lacks them.
- Fish sometimes drops the 2nd sentence of a short paragraph: check stt_report, join sentences with a colon and re-voice that take.
- Pixabay API needs a browser User-Agent (403 otherwise). Scratchpad tools px.py / dl script are lost with the container; copy the patterns from this note.
- EP24 Kalaupapa: SCRIPT_EN.csv + say.json made; all 62 raw Fish takes done in voice_raw/ (gitignored, lost with the container; re-run fish_takes.py if missing), next: master_voice, stt check; Commons photos from VISUALS.md downloaded to footage/. Return home of patients still NOT confirmed (latest news early Oct 2026) — keep the hedged A046B line.

## Production steps per new episode
1. Re-check the open facts. 2. SCRIPT_EN.csv from script.md (phonetic spellings only in the voice text). 3. Voice: Fish instant clone with the lively reference (voice_tests/sample3_lively.mp3 + ref_text_lively.txt, speed 1.0) via dubtools/fish_takes.py — one request at a time under `flock /tmp/fish.lock`, 3 s apart. 4. master_voice.py, stt_words.py, align_words.py, make_timeline.py. 5. Footage per VISUALS.md (Commons via scratchpad tools cm.py / px.py / nasa.py; keep downloads small — disk is tight; footage folders are gitignored). 6. shots.js — footage-first, card ≤3–5 s, never card→card, photo ≤2 uses, hold ≤6 s. 7. music.json (Kevin MacLeod CC BY 4.0 + credit line). 8. Render: rend.sh under `flock /tmp/render.lock`, CHUNK_CRF=22 CHUNK_MAXRATE=3100k. 9. Critic QC on frames + audio, fix, re-render. 10. Covers in the owner's Hong Kong style (covers_v5), SRT, pinned comment, upload kit. 11. Deliver: Artifact download page (14 MiB parts) and SendUserFile of the MP4 (owner prefers the file in chat).

## TODO in the renderer (owner-approved photo motion, Nov 30 2026)
Implement in atlaskit (photo scene option `motion`): 0 still (default), A slow centered pull-back (sparingly), C spotlight + yellow ring on a detail (x,y,r), D photo card pop-in over blurred copy (archive photos), E then/now wipe with yellow line (two images). Reference implementation: whyhow/style_research/motion_demo.py (PIL) — re-create in canvas code. KB_MOTION stays off (no zoom-in, no sideways drift).

## Hard rules
No API keys in files/chat. No mp4/wav in git (LFS full; *.raw.wav and mix.wav are gitignored). Branch claude/magical-turing-2rdepd, PR https://github.com/res-creator/sofia-studio/pull/95. Commit footer as in CLAUDE.md instructions. Never rm with shell variables in the path.
