#!/usr/bin/env python3
"""nd copy of tools/nh/patch_nh.py (editor pass, no_diploma, Dec 1 2026): chapter mp4 = out/episodes/no_diploma/<slug>.mp4, CONC workers (default 2), splice CRF 16.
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
    subprocess.run(["npx", "remotion", "render", B, COMP, f + ".part.mp4", f"--frames={a}-{b}", "--codec=h264", "--crf=13", "--concurrency=" + os.environ.get("CONC", "2"),
                    "--muted", "--log=error"], check=True)
    os.replace(f + ".part.mp4", f)
    assert nframes(f) == b - a + 1, f
    print(f"{slug} {a}-{b} {time.time() - t0:.0f}s", flush=True)

final = f"out/episodes/no_diploma/{slug}.mp4"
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

# Editor pass ranges (Dec 1 2026), chapter-local frames — tools/nd/patch_all_nd.sh:
#   nd_c1 835-923 1674-1701 2133-2199   1.09 the 46 % bar rises on «диплом только у» (was visible ~1.5 s); 1.15 servers brighter;
#                                       1.19 two shop banners (Latin brand names) blurred (BrandBlur)
#   nd_c2 831-1336 1760-1785            2.06 ВЫ/ДВОЙНИК labels lifted clear of the door tops; 2.09 «≈ 0 $» no longer shows before the roll
#   nd_c3 97-170 1077-1151              3.02 dice: later + slower trim, brighter (the dark motion-blurred start skipped); 3.08 shop banners blurred
#   nd_c4 2235-2275                     4.16 ДВОЙНИК chip lands ~0.4 s sooner (kicker was alone ~1.6 s)
#   nd_c5 290-671 1812-1875             5.04 second camera move after the caption (12.7 s graphic); 5.14 AI-generated tram clip replaced by a real one
#   nd_c6 1850-1885                     6.11 ДИПЛОМ chip lands ~0.3 s sooner
#   nd_c7 937-1012                      7.07 feet clip (branded sneakers) replaced by an aerial of a man climbing a long staircase
