"""Green-screen phone plate → RGBA webp sequence (green = transparent) + per-frame screen track (centroid, angle, size).
  python3 tools/hg/a/greenkey.py public/footage/hg/<name>.mp4 public/footage/hg/<name>_key src/data/hg/<name>_screen.json
The UI is drawn UNDER the keyed plate in Remotion, so fingers occlude it naturally."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image
src, outdir, tj = sys.argv[1:4]
os.makedirs(outdir, exist_ok=True)
w, h = 1920, 1080
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
tr = []; i = 0
while True:
    b = p.stdout.read(w * h * 3)
    if len(b) < w * h * 3: break
    a = np.frombuffer(b, np.uint8).reshape(h, w, 3).astype(np.int16)
    r, g, bl = a[..., 0], a[..., 1], a[..., 2]
    gness = g - np.maximum(r, bl)
    m = np.clip((gness - 18) / 30.0, 0, 1)  # 1 = green
    # despill: pull green down to max(r,b) where partially green
    g2 = np.where(gness > 0, np.maximum(r, bl) + (g - np.maximum(r, bl)) * (1 - m), g)
    rgba = np.dstack([r, g2, bl, (255 * (1 - m))]).clip(0, 255).astype(np.uint8)
    Image.fromarray(rgba, 'RGBA').save(f'{outdir}/{i:04d}.webp', quality=82, method=3)
    ys, xs = np.nonzero(m > 0.5)
    if len(xs) > 500:
        cx, cy = xs.mean(), ys.mean(); cov = np.cov(np.vstack([xs - cx, ys - cy]))
        ev, evec = np.linalg.eigh(cov); v = evec[:, 1]; ang = float(np.degrees(np.arctan2(v[1], v[0])))
        if ang < 0: ang += 180
        L, S = 4 * np.sqrt(ev[1]), 4 * np.sqrt(ev[0])  # full extents ~ 2*2sigma for a uniform rect ≈ sqrt(12) sigma
        tr.append([round(float(cx), 1), round(float(cy), 1), round(ang - 90, 2), round(float(S * 0.866), 1), round(float(L * 0.866), 1)])
    else:
        tr.append(tr[-1] if tr else [960, 540, 0, 400, 800])
    i += 1
json.dump({'fps': 30, 'pts': tr}, open(tj, 'w'))
print('frames', i, 'first', tr[0])
