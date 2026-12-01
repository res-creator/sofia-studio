"""ONE continuous music bed for «Требовать диплом перестали. А без диплома всё равно не берут» (nd, film 567.70 s).
Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree: commercial use incl. YouTube OK, no attribution required),
instrumental. Mood: curious, analytical, calm (a data story, not a drama), warmer and hopeful at the end. None used in earlier episodes
(checked against all ru_geo/*/music_src and tools/*/music_bed.py). Sources in ru_geo/no_diploma/music_src/ (gitignored),
from https://assets.mixkit.co/music/<id>/<id>.mp3:
  552 «Masking the Masters» Eugenio Mininni, Orchestral Hybrid / Electronica, hypnotic serious (220 s)  film   0.0 → 138.7 (ХОЛОДНЫЙ СТАРТ, БУМАЖНЫЙ ПОТОЛОК)
  571 «Voxscape»            Eugenio Mininni, Ambient, atmospheric (300 s)                           film 133.7 → 287.6 (ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА, ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ;
                                                                                                    src from 30 s, its 40 s fade-in skipped)
  565 «Fallen (Asper)»      Eugenio Mininni, Atmospheres / Film Score, mysterious (295 s)          film 282.6 → 523.4 (ОДИН ИЗ СЕМИСОТ, А В РОССИИ?, ГДЕ ДИПЛОМ НЕ ОБОЙТИ)
  587 «Discover»            Eugenio Mininni, Orchestral Pop / Film Score, hopeful reflective (144 s) film 518.4 → end (ЦЕНА ОДНОЙ СТРОЧКИ; its natural ending pinned to the film end)
Changes sit just before the chapter cards at 138.73, 287.64 and 523.46 (5 s equal-power crossfades). Sources loudness-matched to −22.5 LUFS;
tools/nd/mix_audio.py ducks the bed under the voice. The script has NO music pauses (no `>> {"pause":N}` lines); the 2.6 s chapter gaps
carry the music (the sidechain un-ducks there).
Usage: python3 tools/nd/music_bed.py  ->  ru_geo/no_diploma/music_full.wav (48 kHz stereo, gitignored)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'no_diploma'))
SR, END = 48000, 567.70; TOTAL = END + 1.0
def load(n, lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
# (track, film_start, src_offset, src_end or None, fade_in, fade_out, gain_db)
PLAN = [(552, 0.0, 0.0, 138.7, 0.3, 5.0, 0.0), (571, 133.7, 30.0, 30.0 + 153.9, 5.0, 5.0, 0.0), (565, 282.6, 0.0, 240.8, 5.0, 5.0, 0.0),
        (587, 518.4, 144.0 - (END + 1.0 - 518.4), None, 5.0, 0.0, 0.0)]
out = np.zeros((int(TOTAL * SR), 2), np.float32)
for n, t0, off, end, fi, fo, g in PLAN:
    a = load(n) * (10 ** (g / 20))
    seg = a[int(off * SR): int(end * SR) if end else None][: len(out) - int(t0 * SR)]
    L = len(seg); env = np.ones(L, np.float32)
    if fi: k = int(fi * SR); env[:k] = np.sin(np.linspace(0, np.pi / 2, k))
    if fo: k = min(int(fo * SR), L); env[-k:] = np.minimum(env[-k:], np.cos(np.linspace(0, np.pi / 2, k)))
    out[int(t0 * SR): int(t0 * SR) + L] += seg * env[:, None]
    print(f'mixkit_{n}: film {t0:.1f}–{t0 + L / SR:.1f} (src {off:.1f}–{off + L / SR:.1f})')
k = int(3 * SR); out[-k:] *= np.linspace(1, 0, k)[:, None]
dst = os.path.join(EP, 'music_full.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', dst], input=out.tobytes(), check=True)
m = out.mean(1); r = [20 * np.log10(np.sqrt(np.mean(m[i:i + 5 * SR] ** 2)) + 1e-9) for i in range(0, len(m) - 5 * SR, 5 * SR)]
print('5 s RMS:', ' '.join('%.0f' % x for x in r)); print('->', dst, len(out) / SR, 's')
