"""Foreground (non-sky) RGBA matte sequence for a skyline clip, so an in-scene word can stand BEHIND the towers.
Sky = bright blue or bright low-saturation (clouds) pixels connected to the top edge; everything else is foreground.
Usage: python3 -I tools/hg/skymatte.py <clip.mp4> <outdir> [ymax_frac=0.75] [check.jpg]   -> outdir/0000.webp ... (use <ForegroundMatte>)"""
import cv2, numpy as np, os, sys
src, out = sys.argv[1], sys.argv[2]; ymax = float(sys.argv[3]) if len(sys.argv) > 3 else 0.75
os.makedirs(out, exist_ok=True); cap = cv2.VideoCapture(src); i = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    hsv = cv2.cvtColor(fr, cv2.COLOR_BGR2HSV); h, s, v = hsv[..., 0].astype(int), hsv[..., 1].astype(int), hsv[..., 2].astype(int)
    b, g, r = [fr[..., k].astype(int) for k in range(3)]
    sky = ((b > r + 25) & (v > 150)) | ((s < 45) & (v > 185))
    sky[int(fr.shape[0] * ymax):] = False
    sky = cv2.morphologyEx(sky.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab = cv2.connectedComponents(sky)            # keep sky regions that touch the top edge
    top = set(np.unique(lab[0])) - {0}; sky = np.isin(lab, list(top))
    fgm = (~sky).astype(np.uint8); n2, lab2 = cv2.connectedComponents(fgm)   # foreground islands not touching the bottom = cloud speckle
    bot = set(np.unique(lab2[-1])) - {0}; fgm = np.isin(lab2, list(bot))
    fg = fgm.astype(np.uint8) * 255
    fg = cv2.GaussianBlur(fg, (3, 3), 0)
    rgba = np.dstack([fr, fg]); cv2.imwrite(f'{out}/{i:04d}.webp', rgba, [cv2.IMWRITE_WEBP_QUALITY, 92])
    if i == 0 and len(sys.argv) > 4:
        chk = fr.copy(); chk[fg < 128] = (chk[fg < 128] * 0.3 + np.array([255, 0, 255]) * 0.7).astype(np.uint8); cv2.imwrite(sys.argv[4], cv2.resize(chk, (960, 540)))
    i += 1
print('frames', i, out)
