#!/usr/bin/env python3
"""Replace shots in a FINISHED film when the chapter mp4s are gone (Dec 1 2026: AI-generated stock clips swapped for real ones).

  BUNDLE=<bundle dir> CONC=2 nice -n 10 python3 tools/aifix/patch_film.py <film> <ch:a-b> [<ch:a-b> ...] [--yt "<x264 args>"]
        [--share "<x264 args>"] [--limiter 0.7] [--stage render|yt|share|all]

  <ch:a-b>  chapter slug + chapter-local inclusive frames, e.g. nh_c0:835-1088 (the shot ± 8 frames); append @+1 when the final
            carries an extra frame before that chapter (breath_tax, winter_sun: 1 frame longer than the sum of the chapters).
  Film frame = FILM_FROM (src/chapters/<ch>/timeline.ts) + local frame; the films are a plain concat of the chapters.

1. render: each range -> out/aifix_<film>/<ch>_<a>_<b>.mp4 (Remotion, chapter composition, CRF 13, muted; resumable).
2. yt: the final out/episodes/<film>/<film>_1080p_yt.mp4 is decoded frame by frame, the re-rendered frames are swapped in at the
   same film frames (raw yuv420p pipe, so frame alignment is exact) and the video is encoded ONCE with the film's own 2-pass
   settings (--yt, from its assemble script); the existing AAC audio is copied unchanged. -> <film>_1080p_yt.new.mp4
3. share: 720p from the new 1080p, 2-pass (--share), audio AAC 96k through the same limiter as the assemble script (--limiter;
   if TP still lands above -1 dBTP, re-encode only the share audio with a lower limit, e.g. 0.63 for hired_grandchild, and remux). -> <film>_share.new.mp4
Frame count and A/V duration are checked; replacing the old files is done by hand after a visual check of the splice boundaries.
"""
import argparse, os, re, shlex, subprocess, sys, time

ST = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
os.chdir(ST)
ap = argparse.ArgumentParser()
ap.add_argument("film"); ap.add_argument("ranges", nargs="+")
ap.add_argument("--yt", default="-preset slow -b:v 4900k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60")
ap.add_argument("--share", default="-preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60")
ap.add_argument("--limiter", default="0.7", help="alimiter limit for the share audio ('' = none)")
ap.add_argument("--stage", default="all")
A = ap.parse_args()
O = f"out/episodes/{A.film}"; FIN = f"{O}/{A.film}_1080p_yt.mp4"; P = f"out/aifix_{A.film}"; os.makedirs(P, exist_ok=True)
W, H = 1920, 1080; FS = W * H * 3 // 2


def probe(p, what="stream=nb_read_frames", sel="v"):
    cf = ["-count_frames"] if "nb_read_frames" in what else []
    r = subprocess.run(["ffprobe", "-v", "error", *cf, "-select_streams", sel, "-show_entries", what, "-of", "csv=p=0", p],
                       capture_output=True, text=True).stdout.strip()
    return r.split(",")[0].split()[0]


def ch_info(ch):
    tl = open(f"src/chapters/{ch}/timeline.ts").read()
    comp = re.search(r'id: "([^"]+)"', open(f"src/chapters/{ch}/index.tsx").read()).group(1)
    return int(re.search(r"FILM_FROM = (\d+)", tl).group(1)), int(re.search(r"TOTAL = (\d+)", tl).group(1)), comp


jobs = []  # (film_a, film_b, file)
for r in A.ranges:
    r, _, sh = r.partition("@")          # optional "@+1": the final has extra frame(s) before this chapter (checked by PSNR)
    ch, ab = r.split(":"); a, b = map(int, ab.split("-"))
    ff, tot, comp = ch_info(ch); assert 0 <= a <= b < tot, r
    ff += int(sh or 0)
    jobs.append((ff + a, ff + b, f"{P}/{ch}_{a:04d}_{b:04d}.mp4", ch, a, b, comp))
jobs.sort()
for j, k in zip(jobs, jobs[1:]):
    assert j[1] < k[0], "overlapping ranges"

if A.stage in ("render", "all"):
    B = os.environ.get("BUNDLE", "")
    for fa, fb, f, ch, a, b, comp in jobs:
        if os.path.exists(f) and os.path.getsize(f) > 0:
            continue
        t0 = time.time(); assert B, "set BUNDLE"
        subprocess.run(["npx", "remotion", "render", B, comp, f + ".part.mp4", f"--frames={a}-{b}", "--codec=h264", "--crf=13",
                        "--concurrency=" + os.environ.get("CONC", "2"), "--muted", "--log=error"], check=True)
        os.replace(f + ".part.mp4", f)
        assert int(probe(f)) == b - a + 1, f
        print(f"render {ch} {a}-{b} (film {fa}-{fb}) {time.time() - t0:.0f}s", flush=True)

if A.stage == "render":
    sys.exit(0)
N = int(probe(FIN, "stream=nb_frames")); DUR = float(probe(FIN, "format=duration", "v"))


def feed(enc):
    """decode the final, swap in the patch frames, write raw frames to enc.stdin"""
    dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", FIN, "-map", "0:v", "-f", "rawvideo", "-pix_fmt", "yuv420p", "-"], stdout=subprocess.PIPE)
    n, ji = 0, 0
    while n < N:
        if ji < len(jobs) and n == jobs[ji][0]:
            fa, fb, f = jobs[ji][:3]
            pd = subprocess.Popen(["ffmpeg", "-v", "error", "-i", f, "-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", f"{W}x{H}", "-"], stdout=subprocess.PIPE)
            for _ in range(fb - fa + 1):
                fr = pd.stdout.read(FS); assert len(fr) == FS, f
                old = dec.stdout.read(FS); assert len(old) == FS
                enc.stdin.write(fr); n += 1
            assert pd.stdout.read(1) == b""; pd.wait(); ji += 1
            continue
        fr = dec.stdout.read(FS); assert len(fr) == FS, n
        enc.stdin.write(fr); n += 1
    assert dec.stdout.read(1) == b""; dec.wait(); enc.stdin.close(); assert enc.wait() == 0


RAWIN = ["-f", "rawvideo", "-pix_fmt", "yuv420p", "-s", f"{W}x{H}", "-r", "30", "-i", "-"]
NEW = f"{O}/{A.film}_1080p_yt.new.mp4"
if A.stage in ("yt", "all"):
    t0 = time.time(); log = f"{P}/yt2p"
    feed(subprocess.Popen(["ffmpeg", "-v", "error", "-y", *RAWIN, "-c:v", "libx264", *shlex.split(A.yt), "-pass", "1", "-passlogfile", log,
                           "-an", "-f", "mp4", "/dev/null"], stdin=subprocess.PIPE))
    feed(subprocess.Popen(["ffmpeg", "-v", "error", "-y", *RAWIN, "-i", FIN, "-map", "0:v", "-map", "1:a", "-c:v", "libx264", *shlex.split(A.yt),
                           "-pass", "2", "-passlogfile", log, "-c:a", "copy", "-movflags", "+faststart", NEW + ".part.mp4"], stdin=subprocess.PIPE))
    os.replace(NEW + ".part.mp4", NEW)
    nn, va, aa = int(probe(NEW)), float(probe(NEW, "stream=duration", "v")), float(probe(NEW, "stream=duration", "a"))
    print(f"yt frames {nn} (old {N}) v {va} a {aa} size {os.path.getsize(NEW) / 2**20:.1f} MiB {time.time() - t0:.0f}s", flush=True)
    assert nn == N and abs(va - aa) < 0.05 and os.path.getsize(NEW) < 380 * 2**20
    for f in os.listdir(P):
        if f.startswith("yt2p"): os.remove(f"{P}/{f}")

if A.stage in ("share", "all"):
    t0 = time.time(); SH = f"{O}/{A.film}_share.new.mp4"; log = f"{P}/sh2p"
    af = ["-af", f"aresample=192000,alimiter=limit={A.limiter}:attack=2:release=60:level=false,aresample=48000"] if A.limiter else []
    v = ["-vf", "scale=1280:720:flags=lanczos", "-c:v", "libx264", *shlex.split(A.share)]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", NEW, "-map", "0:v", *v, "-pass", "1", "-passlogfile", log, "-an", "-f", "mp4", "/dev/null"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", NEW, "-map", "0:v", "-map", "0:a", *v, "-pass", "2", "-passlogfile", log, *af,
                    "-c:a", "aac", "-b:a", "96k", "-ar", "48000", "-t", f"{DUR}", "-movflags", "+faststart", SH + ".part.mp4"], check=True)
    os.replace(SH + ".part.mp4", SH)
    nn = int(probe(SH)); va, aa = float(probe(SH, "stream=duration", "v")), float(probe(SH, "stream=duration", "a"))
    lo = subprocess.run(["ffmpeg", "-nostats", "-i", SH, "-map", "0:a", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", lo)[-1]; TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", lo)[-1]
    print(f"share frames {nn} v {va} a {aa} size {os.path.getsize(SH) / 1e6:.1f} MB I {I} LUFS TP {TP} dBTP {time.time() - t0:.0f}s", flush=True)
    for f in os.listdir(P):
        if f.startswith("sh2p"): os.remove(f"{P}/{f}")
print("ALLDONE", flush=True)
