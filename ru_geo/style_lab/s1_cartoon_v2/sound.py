# Sound design synthesised with numpy (no samples, no music files).
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; T = 31.0; N = int(SR * T); out = np.zeros((N, 2)); rng = np.random.default_rng(11)
t_all = np.arange(N) / SR
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def add(sig, t0, g=1.0, pan=0.0):
    i = int(t0 * SR); sig = sig[:max(0, N - i)]; l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    out[i:i + len(sig), 0] += sig * g * l; out[i:i + len(sig), 1] += sig * g * r
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def swell(n, peak=.5): t = np.linspace(0, 1, n); return np.sin(np.pi * t) ** 2 * np.exp(-((t - peak) ** 2) * 2)
def pop(f=520, dur=.18):
    n = int(dur * SR); t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(f * (1 + .5 * np.exp(-t / .02))) / SR; return np.sin(ph) * env(n, .002, .045)
def tock(f=300):   # wooden piece landing
    n = int(.25 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) * .6 + np.sin(2 * np.pi * f * 2.7 * t) * .25) * env(n, .001, .03) + bp(rng.standard_normal(n), 800, 3000) * env(n, .001, .008) * .5
def pluck(f, dur=.6): n = int(dur * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * env(n, .003, dur / 4)
def whoosh(dur, lo=200, hi=2500, peak=.5): n = int(dur * SR); return bp(rng.standard_normal(n), lo, hi) * swell(n, peak) * 2.5
def glide(f0, f1, dur, g=1):
    n = int(dur * SR); t = np.linspace(0, 1, n); f = f0 * (f1 / f0) ** t; ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) + .3 * np.sin(2 * ph)) * np.sin(np.pi * t) ** 1.5 * g
def thump(): n = int(.7 * SR); t = np.arange(n) / SR; f = 50 + 70 * np.exp(-t / .03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .16)
def rumble(dur): n = int(dur * SR); return lp(rng.standard_normal(n), 120) * swell(n, .3) * 6
# ambient pad (Dm9 -> F), very quiet, swelling
pad = np.zeros(N)
for f, a in [(73.42, .5), (146.83, .4), (220, .3), (261.63, .22), (329.63, .18)]:
    pad += a * np.sin(2 * np.pi * f * t_all + f) * (0.7 + 0.3 * np.sin(2 * np.pi * t_all / (5 + f / 100)))
pad *= np.minimum(1, t_all / 2) * np.minimum(1, (T - t_all) / 2.5)
out[:, 0] += pad * .03; out[:, 1] += pad * .03
# room + sea through the porthole (shot 1), fades as we leave the room
sea = lp(rng.standard_normal(N), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * t_all / 3.2)) * np.clip(1 - (t_all - 4.5) / 1.2, 0, 1)
out[:, 0] += sea * .10; out[:, 1] += np.roll(sea, 900) * .10
for tt in [0.8, 2.3, 3.9]: add(bp(rng.standard_normal(int(.5 * SR)), 150, 600) * env(int(.5 * SR), .05, .12), tt, .15, -.3)  # wood creaks
add(whoosh(1.6, 150, 1200, .7), 4.4, .35)
# shot 2
add(whoosh(.9, 1500, 6000, .6), 6.4, .18, -.3); add(whoosh(.9, 1500, 6000, .6), 6.6, .18, .3)   # cutting the seams
for k in range(9): add(bp(rng.standard_normal(int(.3 * SR)), 900, 4000) * env(int(.3 * SR), .01, .06), 7.0 + k * .25, .12, (-1) ** k * .5)  # peel tear
add(glide(110, 220, 2.4, 1), 7.0, .10)
add(glide(220, 660, 2.2, 1), 9.5, .09)          # stretching
for k, f in enumerate([523, 659, 784, 1046]): add(pop(f), 10.2 + k * .3, .18, .5)
add(pop(640), 11.5, .2, -.2); add(pop(560), 11.65, .2, .2)
# shot 3
add(whoosh(2.0, 120, 1500, .55), 12.3, .4)
add(rumble(1.8), 13.2, .5); add(pluck(98, 2.5), 13.4, .2); add(bp(rng.standard_normal(int(.6 * SR)), 2000, 7000) * env(int(.6 * SR), .001, .1), 13.35, .12)
add(pop(700), 14.2, .2, -.3); add(pop(620), 14.4, .2, .3)
add(whoosh(1.5, 200, 2000, .45), 16.5, .3)
add(glide(660, 220, 1.5, 1), 17.5, .08); add(whoosh(1.4, 300, 3000, .5), 17.6, .25)
# shot 4
add(pop(480, .25), 19.0, .25)
add(glide(330, 165, 3.2, 1), 19.8, .09); add(whoosh(3.0, 200, 1800, .45), 19.9, .25)
add(thump(), 22.95, .7); add(pluck(392, 1.2), 22.98, .12)
# shot 5
add(whoosh(1.8, 150, 1500, .5), 24.2, .35)
scale = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99, 880, 987.77, 1174.66, 1318.5, 1479.98]
for i in range(13): add(tock(scale[i] * .5), 26.2 + i * .16 + .38, .35, -.6 + i / 11)
for f in [293.66, 440, 587.33, 739.99, 880]: add(pluck(f, 3.0), 28.5, .10)
add(pop(700), 28.8, .18, -.4); add(pop(780), 29.0, .18, .4)
out = np.tanh(out * 1.3); out /= np.max(np.abs(out)) / 0.7
w = wave.open('raw/sound.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close(); print('ok', N / SR)
