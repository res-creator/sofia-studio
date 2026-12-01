#!/usr/bin/env python3
"""as copy of tools/fb/patch_fb.py (editor pass, ai_stipend, Dec 1 2026): chapter mp4 = out/episodes/ai_stipend/<slug>.mp4, CONC workers (default 3), splice CRF 16.
Ranges used: see the comment block at the end of this file.
Re-render only some frame ranges of a finished chapter and splice them into its mp4 (audio stream kept bit-exact).

  python3 tools/patch_chapter.py <slug> <a-b> [<a-b> ...]        frames are chapter-local, inclusive (e.g. 0-86 1488-1592)
  env: BUNDLE=<dir from tools/bundle.mjs> (required: one prebuilt bundle, public/ hard-linked)

Resumable: each range is rendered once to out/<slug>/patch/rA_B.mp4 (CRF 13, like the chunks of render_chapter.sh);
finished ranges are skipped on a re-run. The splice decodes the current chapter video (out/<slug>/<slug>_silent.mp4 when it
exists — the lossless-ish CRF-13 master — else out/chapters/<slug>.mp4), swaps in the new frames, re-encodes with the same
settings as render_chapter.sh (x264 high, preset slow, CRF 18, maxrate 11M) and copies the chapter's mixed audio unchanged.
The frame count is checked against TOTAL in timeline.ts. Result: out/chapters/<slug>.mp4 (the previous one is kept as
out/<slug>/<slug>_prev.mp4; a later patch replaces it). Delete out/<slug>/patch after checking the result.
Used for v2 (Nov 29 2026: clean outline text + one shared chapter-card layout), see out/fix_v2/run_all.sh for the ranges.
"""
import json, os, re, subprocess, sys, time

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
slug, specs = sys.argv[1], sys.argv[2:]
B = os.environ["BUNDLE"]
tl = open(f"src/chapters/{slug}/timeline.ts").read()
TOTAL = int(re.search(r"export const TOTAL = (\d+)", tl).group(1))
COMP = re.search(r'id: "([^"]+)"', open(f"src/chapters/{slug}/index.tsx").read()).group(1)
ranges = sorted(tuple(map(int, s.split("-"))) for s in specs)
for (a, b), nxt in zip(ranges, ranges[1:] + [(TOTAL, TOTAL)]):
    assert 0 <= a <= b < TOTAL and b < nxt[0], (a, b)
D = f"out/{slug}"; P = f"{D}/patch"; os.makedirs(P, exist_ok=True)

def nframes(p):
    out = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v", "-show_entries", "stream=nb_read_frames",
                          "-of", "csv=p=0", p], capture_output=True, text=True).stdout.strip()
    return int(out.split(",")[0].split()[0])

for a, b in ranges:
    f = f"{P}/r{a:04d}_{b:04d}.mp4"
    if os.path.exists(f) and os.path.getsize(f) > 0:
        continue
    t0 = time.time()
    subprocess.run(["npx", "remotion", "render", B, COMP, f + ".part.mp4", f"--frames={a}-{b}", "--codec=h264", "--crf=13", "--concurrency=" + os.environ.get("CONC", "3"),
                    "--muted", "--log=error"], check=True)
    os.replace(f + ".part.mp4", f)
    assert nframes(f) == b - a + 1, f
    print(f"{slug} {a}-{b} {time.time() - t0:.0f}s", flush=True)

final = f"out/episodes/ai_stipend/{slug}.mp4"
prev = f"{D}/{slug}_prev.mp4"
if not os.path.exists(prev):
    os.replace(final, prev)
silent = f"{D}/{slug}_silent.mp4"
# the CRF-13 silent master is used only if it belongs to the current chapter file (made by render_chapter.sh a few
# minutes before it); after a patch it is stale (older than the patched chapter) and the chapter mp4 itself is the source
fresh = os.path.exists(silent) and os.path.getmtime(silent) > os.path.getmtime(prev) - 1800
src = silent if fresh and nframes(silent) == TOTAL else prev
assert nframes(src) == TOTAL, src

# filter graph: original pieces between the ranges + the new ranges, concatenated in order
inputs = ["-i", src, "-i", prev]
parts, fc, cur = [], [], 0
for k, (a, b) in enumerate(ranges):
    inputs += ["-i", f"{P}/r{a:04d}_{b:04d}.mp4"]
    if a > cur:
        fc.append(f"[0:v]trim=start_frame={cur}:end_frame={a},setpts=PTS-STARTPTS[o{k}]"); parts.append(f"[o{k}]")
    fc.append(f"[{k + 2}:v]setpts=PTS-STARTPTS,format=yuv420p[n{k}]"); parts.append(f"[n{k}]")
    cur = b + 1
if cur < TOTAL:
    fc.append(f"[0:v]trim=start_frame={cur}:end_frame={TOTAL},setpts=PTS-STARTPTS[oe]"); parts.append("[oe]")
fc.append("".join(parts) + f"concat=n={len(parts)}:v=1:a=0[v]")
tmp = f"{D}/{slug}_patched.part.mp4"
subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(fc), "-map", "[v]", "-map", "1:a",
                "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-maxrate", "14M", "-bufsize", "28M", "-pix_fmt", "yuv420p",
                "-profile:v", "high", "-r", "30", "-c:a", "copy", "-movflags", "+faststart", tmp], check=True)
assert nframes(tmp) == TOTAL, "frame count changed"
os.replace(tmp, final)
print("DONE", slug, json.dumps(ranges), flush=True)

# Editor pass ranges (Dec 1 2026), chapter-local frames — tools/as/patch_all_as.sh:
#   as_c0 633-830              skyline brand signs softened (0.05)
#   as_c1 0-135 427-594 819-899  card map visible (1.01), Bund neon signs softened (1.02), dark server clip -> lit network rack (1.05), book title softened (1.08)
#   as_c3 2395-2479            Bund neon signs softened (3.16)
#   as_c5 1809-2042            «КОНТРОЛЬНАЯ» clear of the bar (5.14)
#   as_c6 1625-1920            calculator on «калькулятор» (6.12), «решает за вас» = our chat (6.13)
#   as_c7 463-621 724-900      Latin handwriting softened (7.07), 2 296 ₽ tag clear of the beam (7.09)
