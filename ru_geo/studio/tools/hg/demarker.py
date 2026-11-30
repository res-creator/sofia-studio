"""Remove green-screen tracking markers from keyed RGBA frames: small opaque islands that sit inside the transparent screen hole
(not connected to the big opaque surround: hands, phone body, room) get alpha 0.  python3 demarker.py <src_dir> <dst_dir>"""
import cv2, numpy as np, os, sys
src, dst = sys.argv[1:3]; os.makedirs(dst, exist_ok=True); tot = 0
for fn in sorted(os.listdir(src)):
    a = cv2.imread(f'{src}/{fn}', cv2.IMREAD_UNCHANGED); al = a[..., 3]
    op = (al > 40).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(op, 8)
    big = np.argmax(stats[1:, cv2.CC_STAT_AREA]) + 1
    kill = np.zeros_like(op)
    for k in range(1, n):
        if k != big and stats[k, cv2.CC_STAT_AREA] < 4000: kill[lab == k] = 1
    if kill.any():
        kill = cv2.dilate(kill, np.ones((5, 5), np.uint8)); hole = (al < 200) | (kill > 0)
        al[(kill > 0)] = 0; tot += 1
    a[..., 3] = al; cv2.imwrite(f'{dst}/{fn}', a, [cv2.IMWRITE_WEBP_QUALITY, 92])
print('frames with markers removed', tot)
