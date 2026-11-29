"""Monocular depth (Depth-Anything-V2-Small, Apache-2.0, ONNX on CPU) for 2.5D parallax and occlusion mattes.
  python3 -I tools/depth.py image <in.jpg> <out_depth.webp>                      # 16-bit-ish 8-bit PNG, white = near
  python3 -I tools/depth.py fgseq <prepared.mp4> <t0> <dur> <near_thr 0..1> <out_dir> [feather_px=3]
      -> RGBA WebP sequence of the NEAR part of a prepared 1920x1080 clip (frames 0000.webp ...), for putting words/graphics
         BEHIND foreground objects (<ForegroundMatte dir=... />). thr: depth (0 far .. 1 near) above which a pixel is foreground.
Model file: models/depth_anything_v2_small.onnx (download: huggingface onnx-community/depth-anything-v2-small)."""
import sys, os, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sess = ort.InferenceSession(os.path.join(ROOT, 'models', 'depth_anything_v2_small.onnx'), providers=['CPUExecutionProvider'])
MEAN, STD = np.array([0.485, 0.456, 0.406]), np.array([0.229, 0.224, 0.225])
def depth(img: Image.Image, long=518):
    w, h = img.size; s = long / max(w, h); W, H = int(round(w * s / 14) * 14), int(round(h * s / 14) * 14)
    x = (np.asarray(img.convert('RGB').resize((W, H), Image.BICUBIC)) / 255.0 - MEAN) / STD
    d = sess.run(None, {'pixel_values': x.transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
    d = (d - d.min()) / (d.max() - d.min() + 1e-6)
    return np.asarray(Image.fromarray((d * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)) / 255.0
mode = sys.argv[1]
if mode == 'image':
    im = Image.open(sys.argv[2]); d = depth(im); Image.fromarray((d * 255).astype(np.uint8)).save(sys.argv[3]); print('ok', sys.argv[3])
elif mode == 'fgseq':
    import subprocess
    src, t0, dur, thr, out = sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
    fe = int(sys.argv[7]) if len(sys.argv) > 7 else 3
    os.makedirs(out, exist_ok=True)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t0), '-t', str(dur), '-i', src, '-vf', 'scale=1920:1080,fps=30', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    n = len(raw) // (1920 * 1080 * 3)
    for i in range(n):
        fr = np.frombuffer(raw, np.uint8, 1920 * 1080 * 3, i * 1920 * 1080 * 3).reshape(1080, 1920, 3)
        d = depth(Image.fromarray(fr), 700)
        a = np.clip((d - thr) / 0.04, 0, 1)
        A = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(fe))
        Image.fromarray(np.dstack([fr, np.asarray(A)])).save(os.path.join(out, f'{i:04d}.webp'), quality=88, method=4)
    print('frames', n, out)
