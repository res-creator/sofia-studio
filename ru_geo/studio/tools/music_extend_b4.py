"""Extend becoming_dad/music.wav (537 s, ends before the voice) to cover the whole film (vo.mp3 = 589.2 s).
One musical splice on a phrase boundary. The body 425–505 s is built from 6-s phrases with the same texture; the attack
that opens the phrase at 495.717 s matches the one at 435.752 s (and 501.746 ↔ 441.775): D = 59.968 s (≈ 60 beats at
60 bpm). So:
  film 0 … X = 495.717 s = original 0 … X (bit-identical, every other chapter is unchanged)
  film X …               = original X − D … end, short equal-power crossfade (0.12 s) ending just before the attack.
The original outro (sustain to ~527, final chord 527, ring-out to 531) now lands at film ~563–591: the final chord
falls at ~587.0 = the end card of ИТОГ. Output: becoming_dad/music_ext.wav (48 kHz stereo).
Usage: python3 tools/music_extend_b4.py"""
import numpy as np, subprocess, wave, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = os.path.join(ROOT, '..', 'becoming_dad')
X, D, XF = 495.717, 59.968, 0.12
SR = 48000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(EP, 'music.wav'), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.float32).reshape(-1, 2)
e = int((X - 0.01) * SR); e2 = int((X - D - 0.01) * SR); h = int(XF * SR)
t = np.linspace(0, 1, h)[:, None]
fo, fi = np.cos(t * np.pi / 2), np.sin(t * np.pi / 2)
out = np.concatenate([a[:e - h], a[e - h:e] * fo + a[e2 - h:e2] * fi, a[e2:]])
out = np.clip(out, -1, 1)
dst = os.path.join(EP, 'music_ext.wav')
with wave.open(dst, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('music_ext', len(out) / SR, 's ->', dst)
