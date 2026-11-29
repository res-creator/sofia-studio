# Production brief: full episode «Как высоко можно построить?» (shared by all chapter agents)

The owner approved going from the pilot straight to the full episode. The pilot (cold open 0–31.5 s) is in this project
(/home/user/sofia-studio/ru_geo/ref_pilot). Read first:
- README.md here (structure, chapters, render scripts, footage.json, look-dev stills tool).
- /home/user/sofia-studio/ru_geo/docs/VISUAL_STANDARD.md (v2: palette, 3 backgrounds, type, 27 recipes, transitions, editing rules).
- /home/user/sofia-studio/ru_geo/building_height/STORYBOARD_REF.md: your chapter's shot table. Follow it; narration order and
  content never change; you may merge/split shots or swap a shot for a legal alternative, and you list every substitution.
- Narration: ru_geo/building_height/vo_clone/vo.mp3; timings in film.json, but ALIGN TO THE REAL VOICE PAUSES (silencedetect):
  the voice runs ~0.3–0.4 s later than film.json in places.
- Reference video for look checks: /tmp/claude-0/-home-user-sofia-studio/24c15af6-1f18-59ef-a680-971b83cb24ee/scratchpad/refhq/ref_main.mp4.

## Quality bar
Each shot must look as close as possible to the reference recipe it uses. Before rendering a chapter, make look-dev stills of every
graphic shot and compare them side by side with reference frames of the same recipe; fix anything that looks cheaper, flatter,
slower or more cartoonish. Known weak points from the pilot to improve in your chapter: building models need window-grid/facade
detail (not clean stepped silhouettes); 3D objects should be matte-satin like the reference, not glossy-plastic; avoid very narrow
subjects in frame; fast moves need motion smear; big flag fills: do NOT fill a whole country with a flag that carries religious
script (e.g. Saudi Arabia): use a flat accent colour fill for the country plus a small flag icon/pin (the pilot's map gets fixed
the same way by agent A).
No two Ken-Burns stills in a row; a graphic event every 1–1.5 s inside long graphic shots; real footage cut every 1–3 s.

## Ownership (avoid conflicts)
- src/lib: owned by agent A. Others never edit existing files there; add new components under src/lib/<yourChapter>/ and use
  existing ones as they are. If you need a change in a shared component, copy it into your folder.
- Your chapters: src/chapters/<chapter>/ only; your own sfx/cue file; your own section in footage.json (append entries; do not
  reorder others' entries; keep the JSON valid; if two agents edit at once, re-read before writing).
- One render worker per agent (4 CPUs shared by 4 agents). Render with tools/render_chapter.sh <chapter> via setsid nohup,
  resumable chunks.

## Footage
Pixabay (API key in env PIXABAY_API_KEY; CDN works), Coverr API (auth injected by proxy), Wikimedia Commons (send a descriptive
User-Agent; it rate-limits: be gentle, retry later), NASA, archive.org public domain. No news clips, no AI images, no unlicensed
material. Record every clip/photo in footage.json with source, author, licence, URL; CREDITS.md is generated from it.

## Practical
- Container restarts can kill processes: setsid nohup for long jobs; poll with `timeout 110 bash -c 'until …'`; Bash calls < 2 min.
- Disk is tight (~6 GB free shared): delete raw downloads after prep, delete render chunks after the chapter mp4 is encoded.
- Do NOT commit or push git (the lead commits code only).
- Output per chapter: out/chapters/<chapter>.mp4 (with its mixed audio window, −14 LUFS) + a list of stills you checked.
- Final report: chapter mp4 path and duration, shot list as built (one line per shot), substitutions vs storyboard, comparison
  notes vs the reference, problems left.
