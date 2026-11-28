# Style lab, round 2: from a look to a full artistic language

Same topic, same four directions (each keeps its own identity: do not blend styles, do not swap in a new concept).
Round 1 proved each look on one continuous move. Round 2 must show that each style is a complete film language
that a professional science-pop channel could use for dozens of episodes.

## Owner's direction (translated, binding)
Aim at high-quality modern science-pop animation: not just pretty, a full artistic language.
- Unusual visual solutions and METAPHORS.
- Variety of shots: wide / medium / close / macro, different angles and compositions.
- Expressive objects and an interesting environment (a world the scene lives in, not a map floating in a void).
- Considered colour combinations.
- Information and aesthetics together: the style must help the viewer understand and remember, never get in the way.
- Smooth, natural animation; depth and a sense of space (parallax, depth of field, foreground/background layers).
- Interesting TRANSITIONS that link the shots (match cuts, shape morphs, camera moves through objects, wipes made of
  the style's own material), not plain dissolves everywhere.
Avoid: a children's educational cartoon, a corporate presentation, template infographics, a set of AI-looking images.
Do not force every frame into a complex composition: sometimes a simple shot works better. Clarity first.
You make the art decisions yourself, like the art director of a professional channel.

## The mini-film (25–35 s, no narration, Russian on-screen text kept minimal)
Topic: «Почему Гренландия на картах кажется размером с Африку, хотя на самом деле Африка больше в 14 раз?»
Tell it in 5–7 shots, roughly:
1. Establish the familiar world map / the world, with atmosphere (where are we? who made this map and why?).
2. WHY it happens: a visual metaphor for projecting a sphere onto a flat sheet (e.g. peeling a globe like an orange
   into gores, a paper cylinder wrapped round a lit globe, a rubber sheet stretched in a press, a balloon inflating
   towards the poles). The viewer must feel that the map stretches more and more towards the poles.
3. The camera moves to Greenland and Africa; Greenland looks huge (at least as big as Africa).
4. The true-size transformation (Greenland moved to the equator on the sphere and re-projected, shrinking for real).
5. The payoff: the 14× difference made unforgettable (e.g. 14 Greenlands filling Africa, a stack, a counter), ending
   on a strong, simple closing image.
Facts: Mercator linear scale = 1/cos(latitude), area scale = 1/cos²(latitude); Africa ≈ 30,4 млн км², Greenland
≈ 2,17 млн км², ≈ 14×. Keep all maths true (real Natural Earth coastlines, real projection maths).

## Same technical rules as round 1 (see BRIEF.md)
1920×1080, 30 fps (60 if cheap), H.264 + AAC; sound design synthesised in code (no music files); no AI images;
licences as before; Cyrillic fonts with real glyphs; frame-exact rendering; resumable renders with setsid nohup;
one render worker; delete frames after encoding; look at ~15 stills across the film and fix problems before you report.

## Files and git
Work in a NEW folder next to your round-1 folder: <your folder>_v2 (copy what you need from round 1).
Output: <folder>_v2/<name>_v2.mp4. Keep the mp4 under ~45 MB (crf 22–26 is fine) so it can be sent to the owner.
Do NOT commit or push anything (the owner asked not to store videos in git). Put a .gitignore with *.mp4, frames/,
out/, raw/, stills/, node_modules/ in your folder.
Report: mp4 path, duration, a shot list (what each shot shows, its metaphor and the transition into the next), the
palette/type/motion rules that make it a reusable language, stills paths, problems left.
