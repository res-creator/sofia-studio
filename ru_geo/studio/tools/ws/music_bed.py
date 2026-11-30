"""ONE continuous music bed for «Что если бы солнце зимой вставало в 10 утра?» (film 545.26 s).
Mixkit Stock Music Free License (commercial use incl. YouTube OK, no attribution required). Sources in
ru_geo/winter_sun/music_src/ (gitignored), downloaded from https://assets.mixkit.co/music/<id>/<id>.mp3:
  577  «Cristales»          (mixkit.co/free-stock-music, tags winter/dreamy; glassy, slow)       film   0.0 → 201  (cold open → ТРИ ЗИМЫ)
  593  «Opalescent»         (ambient, slow build, hopeful)                                       film 196.0 → 478  (ЧАСЫ ВНУТРИ → НАШ РАСЧЁТ)
  1028 «Fifth of February»  (calm, steady; its natural ending closes the film)                   film 472.0 → end  (СВЕТЛОЕ УТРО ИЛИ СВЕТЛЫЙ ВЕЧЕР)
Changes sit just before the chapter cards at 198.12 and 474.57, 5 s equal-power crossfades. Sources loudness-matched to −22.5 LUFS
(as the other episodes); tools/ws/mix_audio.py ducks the bed under the voice.
Usage: python3 tools/ws/music_bed.py  ->  ru_geo/winter_sun/music_full.wav (48 kHz stereo, gitignored)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'winter_sun'))
SR, TOTAL = 48000, 545.26 + 1.0
def load(n, lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
# (track, film_start, src_offset (None = align ending with film end), src_end, fade_in, fade_out, gain_db)
# 577 is near-silent for its first ~80 s: start at src 78 s (soft entry) so the cold open has a present but quiet bed.
PLAN = [(577, 0.0, 78.0, 284.0, 1.5, 5.0, 2.0), (593, 196.0, 0.0, 282.0, 5.0, 5.0, 0.0), (1028, 472.0, None, None, 5.0, 0.0, 0.0)]
out = np.zeros((int(TOTAL * SR), 2), np.float32)
for n, t0, off, end, fi, fo, g in PLAN:
    a = load(n) * (10 ** (g / 20))
    if off is None: off = max(0.0, len(a) / SR - 1.0 - (TOTAL - t0))
    seg = a[int(off * SR): int(end * SR) if end else None][: len(out) - int(t0 * SR)]
    L = len(seg); env = np.ones(L, np.float32)
    if fi: k = int(fi * SR); env[:k] = np.sin(np.linspace(0, np.pi / 2, k))
    if fo: k = int(fo * SR); env[-k:] = np.minimum(env[-k:], np.cos(np.linspace(0, np.pi / 2, k)))
    out[int(t0 * SR): int(t0 * SR) + L] += seg * env[:, None]
    print(f'mixkit_{n}: film {t0:.1f}–{t0 + L / SR:.1f} (src {off:.1f}–{off + L / SR:.1f})')
k = int(3 * SR); out[-k:] *= np.linspace(1, 0, k)[:, None]
dst = os.path.join(EP, 'music_full.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', dst], input=out.tobytes(), check=True)
print('->', dst, len(out) / SR, 's')
