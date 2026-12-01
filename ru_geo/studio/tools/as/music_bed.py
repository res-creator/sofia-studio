"""ONE continuous music bed for «Что если бы вместо стипендии вам платили нейросетью?» (as, film 591.70 s; copy of tools/fb/music_bed.py).
Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree: commercial use incl. YouTube OK, no attribution required),
instrumental (checked: no vocals), mood: curious, modern, light electronic. Sources in ru_geo/ai_stipend/music_src/ (gitignored),
downloaded from https://assets.mixkit.co/music/<id>/<id>.mp3:
  609 «Moon Walk»          Eugenio Mininni, Electronica (205 s)   film   0.0 → 191.7 (ХОЛОДНЫЙ СТАРТ, ЗАРПЛАТА В ТОКЕНАХ, СТО МИЛЛИОНОВ)
  556 «Xceed Thru Johann»  Eugenio Mininni, Electronica (232 s)   film 186.7 → 359.9 (СКОЛЬКО ЭТО В РУБЛЯХ, НА ЧТО ИХ ТРАТЯТ)
  554 «Sonnor»             Eugenio Mininni, Underscore  (232 s)   film 354.9 → 529.6 (КОСТЫЛЬ, РЕПЕТИТОР; calmer, more serious)
  568 «Focus on Yourself»  Eugenio Mininni, Electronica (286 s)   film 524.6 → end   (ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ; its natural ending, src ~284 s,
                           is pinned to the film end 591.70)
Changes sit just before the chapter cards at 191.69, 359.91 and 529.56 (5 s equal-power crossfades). Sources loudness-matched to −22.5 LUFS;
tools/as/mix_audio.py ducks the bed under the voice.
Usage: python3 tools/as/music_bed.py  ->  ru_geo/ai_stipend/music_full.wav (48 kHz stereo, gitignored)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'ai_stipend'))
SR, END = 48000, 591.70; TOTAL = END + 1.0
def load(n, lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
# (track, film_start, src_offset, src_end or None, fade_in, fade_out, gain_db)
PLAN = [(609, 0.0, 0.0, 191.7, 0.3, 5.0, 0.0), (556, 186.7, 0.0, 173.2, 5.0, 5.0, 0.0), (554, 354.9, 20.0, 20.0 + 174.7, 5.0, 5.0, 0.0),
        (568, 524.6, 284.0 - (END - 524.6), None, 5.0, 0.0, 0.0)]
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
