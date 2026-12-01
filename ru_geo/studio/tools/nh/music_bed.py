"""ONE continuous music bed for «Наследников нет. Кому достанутся квартира и кот?» (nh, film 606.19 s).
Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree: commercial use incl. YouTube OK, no attribution required),
instrumental, mood: calm, warm, slightly melancholic piano / ambient, NOT funereal. None of these were used in earlier episodes.
Sources in ru_geo/no_heirs/music_src/ (gitignored), from https://assets.mixkit.co/music/<id>/<id>.mp3:
  592 «Miss You»   Eugenio Mininni, Film Score (238 s)  film   0.0 → 181.7  (ХОЛОДНЫЙ СТАРТ, РЕКОРД КАЗНЫ, КТО ВАМ РОДНЯ)
  584 «Rest Now»   Eugenio Mininni, Ambient    (300 s)  film 176.7 → 340.6  (КОГДА НИКТО НЕ ПОЗВОНИЛ, ДОРОГА В КАЗНУ; src from 10 s, its silent intro skipped)
  551 «Home»       Eugenio Mininni, Dream Pop  (146 s)  film 335.6 → 482.9  (КОТ И МОГИЛА, ЯПОНСКИЙ ОТВЕТ; warmer, builds slowly)
  615 «Tapis»      Eugenio Mininni, Film Score (163 s)  film 470.0 → end    (А КАК В РОССИИ, ФИНАЛ; its natural ending, src ~140 s, pinned to the film end)
Changes sit just before the chapter cards at 181.69, 340.57 and 482.93 (5 s equal-power crossfades). Sources loudness-matched to −22.5 LUFS;
tools/nh/mix_audio.py ducks the bed under the voice. The two MUSIC PAUSES (no voice: 230.31–236.86 after the kodokushi block, 549.7–554.7 at the
start of ФИНАЛ) get a gentle +2.5 dB swell so the music carries those seconds (the sidechain un-ducks there anyway).
Usage: python3 tools/nh/music_bed.py  ->  ru_geo/no_heirs/music_full.wav (48 kHz stereo, gitignored)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'no_heirs'))
SR, END = 48000, 606.19; TOTAL = END + 1.0
def load(n, lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
# (track, film_start, src_offset, src_end or None, fade_in, fade_out, gain_db)
PLAN = [(592, 0.0, 0.0, 181.7, 0.3, 5.0, 0.0), (584, 176.7, 10.0, 10.0 + 163.9, 5.0, 5.0, 0.0), (551, 335.6, 0.0, 147.3, 4.0, 5.0, 0.0),
        (615, 470.0, 140.0 - (END - 470.0), None, 5.0, 0.0, 0.0)]  # editor pass Dec 1 2026: was 477.9; «Home» dies out at ~474.6 (bed −45…−70 dBFS 474–478 under the voice), so «Tapis» now fades in 470–475
out = np.zeros((int(TOTAL * SR), 2), np.float32)
for n, t0, off, end, fi, fo, g in PLAN:
    a = load(n) * (10 ** (g / 20))
    seg = a[int(off * SR): int(end * SR) if end else None][: len(out) - int(t0 * SR)]
    L = len(seg); env = np.ones(L, np.float32)
    if fi: k = int(fi * SR); env[:k] = np.sin(np.linspace(0, np.pi / 2, k))
    if fo: k = min(int(fo * SR), L); env[-k:] = np.minimum(env[-k:], np.cos(np.linspace(0, np.pi / 2, k)))
    out[int(t0 * SR): int(t0 * SR) + L] += seg * env[:, None]
    print(f'mixkit_{n}: film {t0:.1f}–{t0 + L / SR:.1f} (src {off:.1f}–{off + L / SR:.1f})')
for a, b in [(230.31, 236.86), (549.7, 554.7)]:   # music pauses: gentle swell, 1.2 s ramps
    t = np.arange(len(out)) / SR; w = np.clip(np.minimum((t - a + 0.6) / 1.2, (b + 0.6 - t) / 1.2), 0, 1)
    out *= (1 + (10 ** (2.5 / 20) - 1) * w)[:, None]
k = int(3 * SR); out[-k:] *= np.linspace(1, 0, k)[:, None]
dst = os.path.join(EP, 'music_full.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', dst], input=out.tobytes(), check=True)
m = out.mean(1); r = [20 * np.log10(np.sqrt(np.mean(m[i:i + 5 * SR] ** 2)) + 1e-9) for i in range(0, len(m) - 5 * SR, 5 * SR)]
print('5 s RMS:', ' '.join('%.0f' % x for x in r)); print('->', dst, len(out) / SR, 's')
