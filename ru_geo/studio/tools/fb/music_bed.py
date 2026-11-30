"""ONE continuous music bed for «Что если вы видите чужую дружбу лучше, чем свою?» (fb, film 581.30 s; copy of tools/bt/music_bed.py).
Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree: commercial use incl. YouTube OK, no attribution required),
instrumental, no vocals; mood tags on mixkit.co: hopeful / peaceful / documentary (warm, light, thoughtful, not sad). Sources in
ru_geo/friend_breakup/music_src/ (gitignored), downloaded from https://assets.mixkit.co/music/<id>/<id>.mp3:
  187 «Mountains»       Andrew Ev, Electronica (hopeful, steady pulse; 277 s)          film   0.0 → 245.8 (cold open, ТРЕТЬ ДРУЖБ, ОШИБКИ)
  585 «Sonor 07»        Eugenio Mininni, New Age (hopeful, airy; 238 s)                film 240.8 → 427.8 (ЧЕГО НЕ ГОВОРИТ, КУДА УХОДЯТ)
  598 «We Will Get It»  Eugenio Mininni, Film Score (hopeful, warm build; 269 s)       film 422.7 → end   (САМОПРОВЕРКА, ПРОГНОЗ МОЖНО ИЗМЕНИТЬ;
                        its natural ending, audible to src ~250 s, is pinned to the film end 581.30)
Changes sit just before the chapter cards at 245.72 and 427.71 (5 s equal-power crossfades). Sources loudness-matched to −22.5 LUFS;
tools/fb/mix_audio.py ducks the bed under the voice.
Usage: python3 tools/fb/music_bed.py  ->  ru_geo/friend_breakup/music_full.wav (48 kHz stereo, gitignored)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'friend_breakup'))
SR, END = 48000, 581.30; TOTAL = END + 1.0
def load(n, lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
# (track, film_start, src_offset, src_end or None, fade_in, fade_out, gain_db)
PLAN = [(187, 0.0, 0.0, 245.8, 0.3, 5.0, 0.0), (585, 240.8, 0.0, 187.0, 5.0, 5.0, 0.0), (598, 422.7, 250.0 - (END - 422.1), None, 5.0, 0.0, 0.0)]
out = np.zeros((int(TOTAL * SR), 2), np.float32)
for n, t0, off, end, fi, fo, g in PLAN:
    a = load(n) * (10 ** (g / 20))
    seg = a[int(off * SR): int(end * SR) if end else None][: len(out) - int(t0 * SR)]
    L = len(seg); env = np.ones(L, np.float32)
    if fi: k = int(fi * SR); env[:k] = np.sin(np.linspace(0, np.pi / 2, k))
    if fo: k = int(fo * SR); env[-k:] = np.minimum(env[-k:], np.cos(np.linspace(0, np.pi / 2, k)))
    out[int(t0 * SR): int(t0 * SR) + L] += seg * env[:, None]
    print(f'mixkit_{n}: film {t0:.1f}–{t0 + L / SR:.1f} (src {off:.1f}–{off + L / SR:.1f})')
k = int(3 * SR); out[-k:] *= np.linspace(1, 0, k)[:, None]
dst = os.path.join(EP, 'music_full.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', dst], input=out.tobytes(), check=True)
# level check: 5 s RMS (dBFS) so holes/jumps show up
m = out.mean(1); r = [20 * np.log10(np.sqrt(np.mean(m[i:i + 5 * SR] ** 2)) + 1e-9) for i in range(0, len(m) - 5 * SR, 5 * SR)]
print('5 s RMS:', ' '.join('%.0f' % x for x in r)); print('->', dst, len(out) / SR, 's')
