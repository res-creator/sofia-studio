"""Track many people at once in a PREPARED 1920x1080 clip (public/footage/as/<name>.mp4) so network nodes can sit on real walkers.
  python3 -I tools/as/crowdtrack.py <prepared.mp4> <out.json> [max_people=40] [mode=dark|points] [x0,y0,x1,y1 roi]
mode dark  : people = dark blobs on a bright floor (top-down crowds like Pixabay 6387); centroids of connected components.
mode points: Shi-Tomasi corners (any footage), spread out (min distance 90 px).
Then every seed point is followed with LK optical flow frame by frame (30 fps, one entry per frame of the clip).
Output: {"fps":30,"n":N,"frames":F,"pts":[[[x,y],...N], ... F]}  (1920x1080 px of the prepared clip; lost points keep their
last position + the mean motion). Writes <out>.check.jpg (first and last frame with numbered points) for a visual check."""
import cv2, json, sys, numpy as np
vid, out = sys.argv[1], sys.argv[2]; N = int(sys.argv[3]) if len(sys.argv) > 3 else 40; mode = sys.argv[4] if len(sys.argv) > 4 else 'dark'
roi = [int(v) for v in sys.argv[5].split(',')] if len(sys.argv) > 5 else [120, 100, 1800, 980]
cap = cv2.VideoCapture(vid); frs = []
while True:
    ok, f = cap.read()
    if not ok: break
    frs.append(f)
g = [cv2.cvtColor(f, cv2.COLOR_BGR2GRAY) for f in frs]
x0, y0, x1, y1 = roi
if mode == 'dark':
    b = cv2.GaussianBlur(g[0], (9, 9), 0); th = (b < np.percentile(b, 8)).astype(np.uint8) * 255
    th = cv2.morphologyEx(th, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab, st, cen = cv2.connectedComponentsWithStats(th)
    cand = [(st[i, 4], cen[i]) for i in range(1, n) if 150 < st[i, 4] < 20000 and x0 < cen[i][0] < x1 and y0 < cen[i][1] < y1]
    cand.sort(key=lambda c: -c[0]); seeds = []
    for _, c in cand:
        if all(np.hypot(*(c - s)) > 70 for s in seeds): seeds.append(c)
        if len(seeds) >= N: break
    P = np.array(seeds, np.float32).reshape(-1, 1, 2)
else:
    m = np.zeros_like(g[0]); m[y0:y1, x0:x1] = 255
    P = cv2.goodFeaturesToTrack(g[0], N, 0.02, 90, mask=m)
track = [P.reshape(-1, 2).copy()]
for i in range(1, len(g)):
    Q, s, _ = cv2.calcOpticalFlowPyrLK(g[i - 1], g[i], P, None, winSize=(31, 31), maxLevel=3)
    s = s.reshape(-1).astype(bool); d = (Q - P).reshape(-1, 2); md = np.median(d[s], 0) if s.any() else np.zeros(2)
    Q = Q.reshape(-1, 2); Q[~s] = P.reshape(-1, 2)[~s] + md
    P = Q.reshape(-1, 1, 2).astype(np.float32); track.append(Q.copy())
json.dump(dict(fps=30, n=len(track[0]), frames=len(track), pts=[[[round(float(x), 1), round(float(y), 1)] for x, y in t] for t in track]), open(out, 'w'))
vis = []
for k in (0, len(frs) - 1):
    im = frs[k].copy()
    for j, (x, y) in enumerate(track[k]): cv2.circle(im, (int(x), int(y)), 14, (0, 0, 255), 3); cv2.putText(im, str(j), (int(x) + 16, int(y)), 0, 1.0, (0, 0, 255), 2)
    vis.append(cv2.resize(im, (960, 540)))
cv2.imwrite(out + '.check.jpg', np.vstack(vis)); print(out, len(track[0]), 'points', len(track), 'frames')
