"""ONE continuous music bed for «Мы остановили время. Где сейчас все 8 миллиардов людей?» (pn, film 585.14 s).
Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree: commercial use incl. YouTube OK, no attribution required),
instrumental. Mood: wonder, calm curiosity, a «stopped» planet seen from above; pulse in the sky/metro chapters; warm piano at the end.
None used in earlier episodes (checked against all ru_geo/*/music_src, tools/*/music_bed.py, tools/*/mix*.py: «Vastness» 184 is used by as,
so not taken). Sources in ru_geo/people_now/music_src/ (gitignored), from https://assets.mixkit.co/music/<id>/<id>.mp3:
  563 «Red Lights Adhafera»   Eugenio Mininni, Ambient / Electronica, space (299 s)        film   0.0 → 156.2 (ХОЛОДНЫЙ СТАРТ, КТО СПИТ;
                                                                                              src from 25 s, its 25 s fade-in skipped)
  548 «A Voice from The Past» Eugenio Mininni, Electronica, steady pulse (224 s)          film 151.2 → 305.9 (ГОРОД В НЕБЕ, ПОД ЗЕМЛЁЙ И НА ВОДЕ; −3 dB, it is dense)
  616 «What it Takes»         Eugenio Mininni, Ambient, space, builds (298 s)              film 300.9 → 489.5 (РАБОЧИЙ ПОЛДЕНЬ, САМЫЕ ТИХИЕ ЦИФРЫ, ДЕСЯТЬ НАД ВСЕМИ;
                                                                                              src from 40 s: its build lands in the orbit chapter)
  599 «Possible Dreams»       Eugenio Mininni, Classical piano, hopeful (159 s)            film 484.5 → end (ВЫ В ЭТОМ КАДРЕ; its natural ending (src ≈ 151 s) pinned to the film end)
Changes sit just before the chapter cards at 156.20, 305.85 and 489.47 (5 s equal-power crossfades). Sources loudness-matched to −22.5 LUFS;
tools/pn/mix_audio.py ducks the bed under the voice. ONE music pause (`>> {"pause":12}` after «…все мы где-то на этой линии.»):
547.8–559.8 s, the bed gets a gentle +3 dB swell there (the sidechain un-ducks anyway).
Usage: python3 tools/pn/music_bed.py  ->  ru_geo/people_now/music_full.wav (48 kHz stereo, gitignored)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'people_now'))
SR, END = 48000, 585.14; TOTAL = END + 1.0
def load(n, lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
# (track, film_start, src_offset, src_end or None, fade_in, fade_out, gain_db)
PLAN = [(563, 0.0, 25.0, 25.0 + 156.2, 0.3, 5.0, 0.0), (548, 151.2, 0.0, 154.65, 5.0, 5.0, -3.0), (616, 300.85, 40.0, 40.0 + 188.6, 5.0, 5.0, 0.0),
        (599, 484.47, 151.0 - (END - 484.47), None, 5.0, 0.0, 0.0)]
SWELL = (547.8, 559.8, 3.0)  # music pause: +3 dB with 1.5 s ramps
out = np.zeros((int(TOTAL * SR), 2), np.float32)
for n, t0, off, end, fi, fo, g in PLAN:
    a = load(n) * (10 ** (g / 20))
    seg = a[int(off * SR): int(end * SR) if end else None][: len(out) - int(t0 * SR)]
    L = len(seg); env = np.ones(L, np.float32)
    if fi: k = int(fi * SR); env[:k] = np.sin(np.linspace(0, np.pi / 2, k))
    if fo: k = min(int(fo * SR), L); env[-k:] = np.minimum(env[-k:], np.cos(np.linspace(0, np.pi / 2, k)))
    out[int(t0 * SR): int(t0 * SR) + L] += seg * env[:, None]
    print(f'mixkit_{n}: film {t0:.1f}–{t0 + L / SR:.1f} (src {off:.1f}–{off + L / SR:.1f})')
a0, a1, g = SWELL; t = np.arange(len(out)) / SR
sw = np.clip(np.minimum((t - a0) / 1.5, (a1 - t) / 1.5), 0, 1); out *= (1 + (10 ** (g / 20) - 1) * sw)[:, None].astype(np.float32)
k = int(3 * SR); out[-k:] *= np.linspace(1, 0, k)[:, None]
dst = os.path.join(EP, 'music_full.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', dst], input=out.tobytes(), check=True)
m = out.mean(1); r = [20 * np.log10(np.sqrt(np.mean(m[i:i + 5 * SR] ** 2)) + 1e-9) for i in range(0, len(m) - 5 * SR, 5 * SR)]
print('5 s RMS:', ' '.join('%.0f' % x for x in r)); print('->', dst, len(out) / SR, 's')
