"""cl (copy of tools/io/layers.py = of tools/fb/layers_b.py): split a photo into depth layers for CSS 2.5D parallax (no WebGL; DepthPhoto renders black with the current headless
Chromium here). Usage: python3 -I tools/cl/layers.py <img.jpg> <depth.png> <out_prefix> [t1,t2,...]   (thresholds 0..1, white = near)
Writes <out_prefix>_L0.jpg (background, near parts inpainted away) and <out_prefix>_L1.png … (RGBA, everything nearer than t_k,
feathered alpha). Use with src/lib/cl/Depth25.tsx."""
import sys, numpy as np, cv2
img = cv2.imread(sys.argv[1]); dep = cv2.imread(sys.argv[2], cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255.0
dep = cv2.resize(dep, (img.shape[1], img.shape[0])); out = sys.argv[3]
ts = [float(v) for v in sys.argv[4].split(',')] if len(sys.argv) > 4 else [0.45, 0.72]
m1 = (dep >= ts[0]).astype(np.uint8) * 255
hole = cv2.dilate(m1, np.ones((25, 25), np.uint8))
small = cv2.resize(img, None, fx=0.5, fy=0.5); hs = cv2.resize(hole, None, fx=0.5, fy=0.5)
bg = cv2.inpaint(small, hs, 9, cv2.INPAINT_TELEA); bg = cv2.resize(bg, (img.shape[1], img.shape[0]))
bg = np.where(hole[..., None] > 0, bg, img)
cv2.imwrite(f'{out}_L0.jpg', bg, [cv2.IMWRITE_JPEG_QUALITY, 92])
for k, t in enumerate(ts, 1):
    m = (dep >= t).astype(np.uint8) * 255
    m = cv2.GaussianBlur(cv2.dilate(m, np.ones((5, 5), np.uint8)), (9, 9), 0)
    rgba = np.dstack([img, m]); cv2.imwrite(f'{out}_L{k}.png', rgba)
print('ok', out, len(ts) + 1, 'layers')
