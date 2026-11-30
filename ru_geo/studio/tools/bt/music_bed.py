"""ONE continuous music bed for «Что если бы вы платили налог за то, что дышите?» (bt, film 568.4 s; copy of tools/ws/music_bed.py).
Mixkit Stock Music Free License (commercial use incl. YouTube OK, no attribution required), instrumental, no vocals. Sources in
ru_geo/breath_tax/music_src/ (gitignored), downloaded from https://assets.mixkit.co/music/<id>/<id>.mp3:
  634 «Your Breath»        Eugenio Mininni, Corporate (calm, steady pulse; 236 s)          film   0.0 → 137.8 (cold open, ВЫДОХ ЧЕЛОВЕЧЕСТВА)
  568 «Focus on Yourself»  Eugenio Mininni, Electronica (curious, slow build; 285 s)       film 132.8 → 394.8 (КУРЬЕР, НАШ РАСЧЁТ, ДОЛГ)
  594 «River Flow»         Eugenio Mininni, Electronica (documentary, flowing; 270 s)      film 389.7 → end   (ВОЗДУХ УЖЕ ОБЛАГАЛИ, ЗА ЧТО ПЛАТИТЬ;
                           its natural ending, audible to src ~246 s, is pinned to the film end 568.4)
Changes sit just before the chapter cards at 137.81 and 394.74 (5 s equal-power crossfades). (634 alone to 231 would leave a −40 dB
hole at film 210–225 where the track decays, so it hands over at the first card.) Sources loudness-matched to −22.5 LUFS;
tools/bt/mix_audio.py ducks the bed under the voice.
Usage: python3 tools/bt/music_bed.py  ->  ru_geo/breath_tax/music_full.wav (48 kHz stereo, gitignored)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'breath_tax'))
SR, TOTAL = 48000, 568.4 + 1.0
def load(n, lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
# (track, film_start, src_offset, src_end or None, fade_in, fade_out, gain_db)
PLAN = [(634, 0.0, 0.0, 137.8, 0.8, 5.0, 0.0), (568, 132.8, 0.0, 262.0, 5.0, 5.0, 0.0), (594, 389.7, 246.0 - (568.4 - 389.7), None, 5.0, 0.0, 0.0)]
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
print('->', dst, len(out) / SR, 's')
