"""Build ONE continuous music bed for «Что если бы к врачу вас водил наёмный «внук»?» (film 616.34 s).
Mixkit Stock Music Free License (commercial use OK, no attribution required). Sources in ru_geo/hired_grandchild/music_src/
(gitignored): mixkit_601 «Skyline», mixkit_22 «Piano Reflections», mixkit_606 «Drawing the Sky», mixkit_614 «Silent Descent».
Track changes sit just before chapter cards, with 4-5 s equal-power crossfades:
  601 Skyline          film   0.0 → 193  (cold open, ГОРОД-БОЛЬНИЦА, most of ГДЕ ДЕТИ)
  22  Piano Reflections film 189.0 → 368 (end of ГДЕ ДЕТИ, ОДИН ДЕНЬ ВНУЧКИ, ЦЕНА ЗАБОТЫ)
  606 Drawing the Sky   film 364.0 → 542 (КРАСНЫЕ ЛИНИИ, КАК У ДРУГИХ)
  614 Silent Descent    film 537.0 → end (ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ: its last ~80 s, so the track's natural ending closes the film)
Every source is loudness-matched to −22.5 LUFS (like becoming_dad/music.wav) before mixing; mix_audio ducks it under the voice.
Usage: python3 tools/hg/music_bed.py  ->  ru_geo/hired_grandchild/music_full.wav (48 kHz stereo)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'hired_grandchild'))
SR, TOTAL = 48000, 616.34 + 1.0
def load(n, gain_lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={gain_lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
# (track, film_start, src_offset, src_end or None, fade_in, fade_out)
# 601 has 2.9 s of lead-in silence and decays from 196 s; 614's audible end (155.1 s) is pinned to film 616.0.
PLAN = [(601, 0.0, 2.4, 195.0, 0.3, 4.5), (22, 189.0, 0.0, 179.5, 4.5, 4.0), (606, 364.0, 0.0, 178.0, 4.0, 5.0), (614, 537.0, 155.1 - (616.0 - 537.0), None, 5.0, 0.0)]
out = np.zeros((int(TOTAL * SR), 2), np.float32)
for n, t0, off, end, fi, fo in PLAN:
    a = load(n)
    if off is None: off = max(0.0, len(a) / SR - (TOTAL - t0))       # align the track's ending with the film end
    seg = a[int(off * SR): int(end * SR) if end else None]
    seg = seg[: len(out) - int(t0 * SR)]
    L = len(seg); env = np.ones(L, np.float32)
    if fi: k = int(fi * SR); env[:k] = np.sin(np.linspace(0, np.pi / 2, k)) ** 1
    if fo: k = int(fo * SR); env[-k:] = np.minimum(env[-k:], np.cos(np.linspace(0, np.pi / 2, k)))
    out[int(t0 * SR): int(t0 * SR) + L] += seg * env[:, None]
    print(f'mixkit_{n}: film {t0:.1f}–{t0 + L / SR:.1f} (src {off:.1f}–{off + L / SR:.1f})')
k = int(3 * SR); out[-k:] *= np.linspace(1, 0, k)[:, None]
dst = os.path.join(EP, 'music_full.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', dst], input=out.tobytes(), check=True)
print('->', dst, len(out) / SR, 's')
