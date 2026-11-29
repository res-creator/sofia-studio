"""Extend becoming_dad/music.wav (537 s, ends before the voice) to cover the whole film (vo.mp3 = 589.2 s).
One musical splice, found by spectral-similarity search (47 log bands, ±3 s windows; tempo ≈ 60 bpm):
  film 0 … X = 447.70 s  = original 0 … 447.70
  film X …               = original Y = X − D (D = 59.84 s) onward, equal-power crossfade 1.6 s centred on X.
So everything before film 447.7 is bit-identical to music.wav; the original outro (sustain to ~527, final chord ring-out
527–531) now lands at film ~587–591: the last chord rings under the end card. Output: becoming_dad/music_ext.wav (48 kHz stereo).
Usage: python3 tools/music_extend_b4.py"""
import numpy as np, subprocess, wave, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = os.path.join(ROOT, '..', 'becoming_dad')
X, D, XF = 447.70, 59.84, 1.6
SR = 48000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(EP, 'music.wav'), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.float32).reshape(-1, 2)
i = int(X * SR); j = int((X - D) * SR); h = int(XF * SR / 2)
t = np.linspace(0, 1, 2 * h)[:, None]
fo, fi = np.cos(t * np.pi / 2), np.sin(t * np.pi / 2)
out = np.concatenate([a[:i - h], a[i - h:i + h] * fo + a[j - h:j + h] * fi, a[j + h:]])
out = np.clip(out, -1, 1)
dst = os.path.join(EP, 'music_ext.wav')
with wave.open(dst, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('music_ext', len(out) / SR, 's ->', dst)
