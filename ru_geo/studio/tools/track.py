"""Pin a label to a moving object in footage (OpenCV LK optical flow, median-flow style, with scale).
Usage: python3 -I tools/track.py <video> <t0_s> <dur_s> <x,y,w,h at t0 in 1920x1080 px> <out.json> [fps_out=30] [global]
  object mode (default): median optical flow of features inside the box (people, cars, the runner «Гоша»)
  global mode: whole-frame camera motion (RANSAC similarity) applied to the box centre — pins labels to STATIC things in drone/pan shots
Output JSON: {"fps":30, "t0":..., "pts":[[cx,cy,scale],...]} one entry per OUTPUT frame (resampled to fps_out),
in 1920x1080 coordinates of the *prepared* clip (prep_footage.sh scales to 1920x1080). Use with <TrackedLabel track=...>.
Writes <out>.check.jpg (first/middle/last frame with the box) for a quick visual check."""
import cv2, json, sys, numpy as np
vid, t0, dur, box, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), [float(v) for v in sys.argv[4].split(',')], sys.argv[5]
fps_out = float(sys.argv[6]) if len(sys.argv) > 6 and sys.argv[6] != 'global' else 30
GLOBAL = 'global' in sys.argv[6:]  # camera-motion mode: follow a STATIC point in a moving shot (drone/pan) via RANSAC similarity of the whole frame
cap = cv2.VideoCapture(vid); src_fps = cap.get(cv2.CAP_PROP_FPS)
cap.set(cv2.CAP_PROP_POS_MSEC, t0 * 1000)
def read():
    ok, fr = cap.read()
    if not ok: return None
    fr = cv2.resize(fr, (1920, 1080)) if fr.shape[1] != 1920 else fr
    return fr
fr = read(); g0 = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
x, y, w, h = box; cx, cy, s = x + w / 2, y + h / 2, 1.0
mask = np.zeros_like(g0); mask[int(y):int(y + h), int(x):int(x + w)] = 255
pts = cv2.goodFeaturesToTrack(g0, 200, 0.01, 4, mask=mask)
track = [(cx, cy, s)]; frames = [fr.copy()]
n = int(dur * src_fps)
for i in range(n):
    fr = read()
    if fr is None: break
    g1 = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
    if GLOBAL:
        q0 = cv2.goodFeaturesToTrack(g0, 600, 0.01, 12)
        q1, st, _ = cv2.calcOpticalFlowPyrLK(g0, g1, q0, None, winSize=(21, 21), maxLevel=3)
        ok = st.ravel() == 1
        M, inl = cv2.estimateAffinePartial2D(q0[ok], q1[ok], method=cv2.RANSAC, ransacReprojThreshold=2.0)
        if M is not None:
            cx, cy = M[0, 0] * cx + M[0, 1] * cy + M[0, 2], M[1, 0] * cx + M[1, 1] * cy + M[1, 2]; s *= float(np.hypot(M[0, 0], M[1, 0]))
        track.append((cx, cy, s)); frames.append(fr); g0 = g1; continue
    if pts is None or len(pts) < 4:  # lost features: re-seed in a wider box, else hold position
        m = np.zeros_like(g0); ww, hh = w * s * 2, h * s * 2
        m[int(max(0, cy - hh / 2)):int(cy + hh / 2), int(max(0, cx - ww / 2)):int(cx + ww / 2)] = 255
        pts = cv2.goodFeaturesToTrack(g0, 200, 0.005, 3, mask=m)
        if pts is None: track.append((cx, cy, s)); frames.append(fr); g0 = g1; continue
    p1, st, _ = cv2.calcOpticalFlowPyrLK(g0, g1, pts, None, winSize=(21, 21), maxLevel=3)
    pb, stb, _ = cv2.calcOpticalFlowPyrLK(g1, g0, p1, None, winSize=(21, 21), maxLevel=3)
    fb = np.linalg.norm(pts - pb, axis=2).ravel(); good = (st.ravel() == 1) & (fb < 1.5)
    a, b = pts[good].reshape(-1, 2), p1[good].reshape(-1, 2)
    if len(a) >= 4:
        d = np.median(b - a, axis=0); cx += d[0]; cy += d[1]
        ia, ib = np.triu_indices(len(a), 1)
        da = np.linalg.norm(a[ia] - a[ib], axis=1); db = np.linalg.norm(b[ia] - b[ib], axis=1)
        k = da > 5
        if k.sum() > 3: s *= float(np.median(db[k] / da[k]))
    track.append((cx, cy, s)); frames.append(fr)
    # re-seed features inside the current box every few frames
    if i % 5 == 4 or good.sum() < 20:
        m = np.zeros_like(g1); ww, hh = w * s, h * s
        m[int(max(0, cy - hh / 2)):int(cy + hh / 2), int(max(0, cx - ww / 2)):int(cx + ww / 2)] = 255
        pts = cv2.goodFeaturesToTrack(g1, 200, 0.01, 4, mask=m)
    else:
        pts = b.reshape(-1, 1, 2)
    g0 = g1
T = np.array(track); ts = np.arange(len(T)) / src_fps
k = np.ones(5) / 5  # light smoothing
sm = np.stack([np.convolve(np.pad(T[:, j], 2, mode='edge'), k, 'valid') for j in range(3)], 1)
to = np.arange(0, ts[-1], 1 / fps_out)
res = [[round(float(np.interp(t, ts, sm[:, j])), 2) for j in range(3)] for t in to]
json.dump({"fps": fps_out, "t0": t0, "box": box, "pts": res}, open(out, 'w'))
chk = []
for idx in [0, len(frames) // 2, len(frames) - 1]:
    f = frames[idx].copy(); cx, cy, s = T[idx]
    cv2.rectangle(f, (int(cx - w * s / 2), int(cy - h * s / 2)), (int(cx + w * s / 2), int(cy + h * s / 2)), (0, 255, 255), 4)
    chk.append(cv2.resize(f, (640, 360)))
cv2.imwrite(out + '.check.jpg', np.hstack(chk)); print('frames', len(res), 'last', res[-1])
