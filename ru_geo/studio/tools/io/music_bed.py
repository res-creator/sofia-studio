"""ONE continuous music bed for «Интернет выключили на сутки» (io, internet_off, film 631.37 s).
Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree: commercial use incl. YouTube OK, no attribution required),
instrumental, owner approved. Mood: calm curiosity; night → busy day → quiet evening → midnight, the city hums again at the end.
None used in earlier episodes (checked against all ru_geo/*/music_src and tools/*/music_bed.py). Sources in ru_geo/internet_off/music_src/
(gitignored, downloaded by the director), from https://assets.mixkit.co/music/<id>/<id>.mp3:
  570 «Sonor #2»    Eugenio Mininni, Ambient (262 s)     film   0.0 → 112.3 (ХОЛОДНЫЙ СТАРТ, 00:00 ТИШИНА; src 0–112)
  623 «Deep Urban»  Eugenio Mininni, House (289 s)       film 107.3 → 264.2 (07:00 КАК ДОБРАТЬСЯ, 09:00 КАРТА НЕ ПРОХОДИТ; src 0–157)
  770 «Autofahren»  Mauro Urbina, Deep House (284 s)     film 259.2 → 405.4 (11:00 АЭРОПОРТ И БОЛЬНИЦА, 14:00 ОБЛАКО УПАЛО; src 0–146, −2 dB, dense)
  570 «Sonor #2»    again, a later part                  film 400.4 → 507.2 (18:00 ЧТО РАБОТАЕТ, the quiet part; src 118–225)
  623 «Deep Urban»  again, its ending                    film 497.2 → end (22:00 ЦЕНА ОДНИХ СУТОК, 24:00 СЕТЬ ВЕРНУЛАСЬ; src 142–277: its natural
                                                         long fade-out (src 240 → 289) pinned so src 276 lands on the film end, the fade starts at 595)
Changes sit just before the chapter cards at 112.33, 264.24, 405.36 and 502.21 (5 s equal-power crossfades). Sources loudness-matched to
−22.5 LUFS; tools/io/mix_audio.py (and the editor mix) duck the bed under the voice. FOUR music pauses (wordless, the bed is NOT ducked
there): 105.18–112.33, 342.26–349.41, 402.21–405.36, 426.97–432.53 get a gentle +3 dB swell (1.5 s ramps, 1.0 s in the short one).
Dead/thin spots: every 1 s window more than 7 dB under the bed's median (−23.1 dBFS; outside the last 10 s) is lifted by lift_hole()
(as in tools/pn, toward median − 5 dB, ≤ 6 dB): found 77–81 («Sonor #2» dip), 493–496, 602–621 (start of the «Deep Urban» fade, so it
thins later, under the last sentence); plus the «Deep Urban» breakdown 180–208 (src 73–101, ~8 dB under its groove) by ≤ 5 dB.
Usage: python3 tools/io/music_bed.py  ->  ru_geo/internet_off/music_full.wav (48 kHz stereo, gitignored)"""
import os, subprocess, numpy as np
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'internet_off'))
SR, END = 48000, 631.37; TOTAL = END + 1.0
def load(n, lufs=-22.5):
    p = os.path.join(EP, 'music_src', f'mixkit_{n}.mp3')
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'loudnorm=I={lufs}:TP=-3:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
PIN = 276.0  # src second of «Deep Urban» that lands on the film end (its fade-out is at ≈ −52 dB there; the last 3 s get a linear fade)
# (track, film_start, src_offset, src_end or None, fade_in, fade_out, gain_db)
PLAN = [(570, 0.0, 0.0, 112.33, 0.3, 5.0, 0.0), (623, 107.33, 0.0, 156.91, 5.0, 5.0, 0.0), (770, 259.24, 0.0, 146.12, 5.0, 5.0, -2.0),
        (570, 400.36, 118.0, 118.0 + 106.85, 5.0, 5.0, 0.0), (623, 497.21, PIN - (END - 497.21), None, 5.0, 0.0, 0.0)]
PAUSES = [(105.18, 112.33), (342.26, 349.41), (402.21, 405.36), (426.97, 432.53)]; SWELL_DB = 3.0
out = np.zeros((int(TOTAL * SR), 2), np.float32); cache = {}
for n, t0, off, end, fi, fo, g in PLAN:
    a = cache.setdefault(n, load(n)) * (10 ** (g / 20))
    seg = a[int(off * SR): int(end * SR) if end else None][: len(out) - int(t0 * SR)]
    L = len(seg); env = np.ones(L, np.float32)
    if fi: k = int(fi * SR); env[:k] = np.sin(np.linspace(0, np.pi / 2, k))
    if fo: k = min(int(fo * SR), L); env[-k:] = np.minimum(env[-k:], np.cos(np.linspace(0, np.pi / 2, k)))
    out[int(t0 * SR): int(t0 * SR) + L] += seg * env[:, None]
    print(f'mixkit_{n}: film {t0:.2f}–{t0 + L / SR:.2f} (src {off:.2f}–{off + L / SR:.2f})')
def lift_hole(m, a, b, floor_db, max_db=9.0):
    """Lift a thin stretch of the bed toward `floor_db` (1 s RMS, smoothed over ~1.2 s, at most `max_db`), only inside [a, b] (tools/pn)."""
    hop = int(0.1 * SR); i0, i1 = int(a * SR), min(len(m), int(b * SR)); seg = m[i0:i1, 0] ** 2 + m[i0:i1, 1] ** 2
    nb = len(seg) // hop; e = np.sqrt(np.convolve(seg[:nb * hop].reshape(nb, hop).mean(1) / 2, np.ones(10) / 10, 'same'))
    g_db = np.clip(floor_db - 20 * np.log10(e + 1e-9), 0, max_db); g_db = np.convolve(g_db, np.hanning(13) / np.hanning(13).sum(), 'same')
    g_db[:6] *= np.linspace(0, 1, 6); g_db[-6:] *= np.linspace(1, 0, 6)
    g = 10 ** (np.interp(np.arange(i1 - i0) / hop, np.arange(nb), g_db) / 20); out = m.copy(); out[i0:i1] *= g[:, None].astype(np.float32)
    print('music hole %.1f–%.1f s: lift up to %.1f dB' % (a, b, g_db.max())); return out
def rms1(m): return np.array([20 * np.log10(np.sqrt(np.mean(m[i * SR:(i + 1) * SR] ** 2)) + 1e-9) for i in range(int(END))])
r = rms1(out); med = float(np.median(r)); thin = r < med - 7.0; thin[:1] = False; thin[int(END) - 10:] = False
holes, i = [], 0
while i < len(thin):
    if thin[i]:
        j = i
        while j + 1 < len(thin) and thin[j + 1]: j += 1
        holes.append((max(0.0, i - 1.0), min(END - 10, j + 2.0))); i = j + 1
    else: i += 1
print('bed median %.1f dBFS (1 s RMS); thin spots: %s' % (med, ' '.join('%.0f–%.0f' % h for h in holes) or 'none'))
for a, b in holes: out = lift_hole(out, a, b, med - 5.0, 6.0)
out = lift_hole(out, 180.0, 208.0, med - 4.0, 5.0)  # «Deep Urban» breakdown (src 73–101) sits ~8 dB under the groove, under speech
t = np.arange(len(out)) / SR; sw = np.zeros(len(out), np.float32)
for a0, a1 in PAUSES:
    ramp = min(1.5, (a1 - a0) / 3); sw = np.maximum(sw, np.clip(np.minimum((t - a0) / ramp, (a1 - t) / ramp), 0, 1))
out *= (1 + (10 ** (SWELL_DB / 20) - 1) * sw)[:, None].astype(np.float32)
k = int(3 * SR); out[-k:] *= np.linspace(1, 0, k)[:, None]
pk = np.abs(out).max()
if pk > 0.89: out *= 0.89 / pk
dst = os.path.join(EP, 'music_full.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', dst], input=out.tobytes(), check=True)
r2 = rms1(out); left = [s for s in range(1, int(END) - 10) if r2[s] < med - 9.0]
print('after lift: 1 s windows > 9 dB under the median:', left or 'none')
m = out.mean(1); r = [20 * np.log10(np.sqrt(np.mean(m[i:i + 5 * SR] ** 2)) + 1e-9) for i in range(0, len(m) - 5 * SR, 5 * SR)]
print('5 s RMS:', ' '.join('%.0f' % x for x in r)); print('->', dst, len(out) / SR, 's')
