"""Sound design for the 33 s film, synthesised in numpy/scipy (no samples, no music files):
warm workshop bed (room tone + soft low drone), the turntable's soft hum, a paper whoosh as the cylinder lowers, a rising
glass tone while the print races to the poles, paper crackle for the unroll, an air swish for the sheet tipping down,
clay taps as slabs grow, a low rising groan for the distortion relief, lift / flight / landing, a wire cut, 14 counted
mallet notes, a warm chord for ×14, a calm tail.  → out/sound.wav.  usage: python3 -I tools/sound.py <folder>"""
import os, sys
import numpy as np
from scipy import signal
from scipy.io import wavfile
D = sys.argv[1]; SR = 48000; T = 33.0; N = int(SR * T)
rng = np.random.default_rng(3)
L = np.zeros(N); R = np.zeros(N); t = np.arange(N) / SR
def put(x, at, pan=0.0, g=1.0):
    i = int(at * SR); n = min(len(x), N - i)
    if n <= 0: return
    L[i:i + n] += x[:n] * g * np.sqrt(.5 * (1 - pan)); R[i:i + n] += x[:n] * g * np.sqrt(.5 * (1 + pan))
def env(n, a, d):
    k = np.arange(n) / SR; return np.minimum(1, k / max(a, 1e-4)) * np.exp(-k / d)
def bp(x, lo, hi, o=2):
    b, a = signal.butter(o, [lo / (SR / 2), hi / (SR / 2)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, o=2):
    b, a = signal.butter(o, f / (SR / 2)); return signal.lfilter(b, a, x)
def swish(dur, f0, f1, shape):
    n = int(SR * dur); x = rng.standard_normal(n + 4096); out = np.zeros(n); blk = 1024
    fs = np.geomspace(f0, f1, n // blk + 2)
    for j in range(0, n, blk):
        y = bp(x[j:j + blk + 4096], fs[j // blk] * .6, fs[j // blk] * 1.5); out[j:j + blk] = y[-4096 - blk:-4096][:len(out[j:j + blk])] if len(y) > 4096 + blk else 0
    return out * shape(np.linspace(0, 1, n))
def tap(f=420, d=.05):
    n = int(SR * .25); k = np.arange(n) / SR
    return bp(rng.standard_normal(n), f * .7, f * 1.6) * env(n, .0015, d) + np.sin(2 * np.pi * f * .45 * k) * env(n, .002, d * 1.6) * .6
def mallet(f, d=1.4):
    n = int(SR * d * 3); k = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * k) + .25 * np.sin(2 * np.pi * f * 2.01 * k) + .08 * np.sin(2 * np.pi * f * 3.98 * k)) * env(n, .004, d)
def tick():
    n = int(SR * .06); return bp(rng.standard_normal(n), 2500, 6000) * env(n, .0005, .008)
def thud(f=62, d=.22):
    n = int(SR * .9); k = np.arange(n) / SR; fr = f * (1 + .6 * np.exp(-k / .03)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, .002, d)
fade = np.clip(t / 1.5, 0, 1) * np.clip((T - t) / 2.0, 0, 1)
# bed: room air + a soft drone that swells with the story
drone = np.sin(2 * np.pi * 110 * t) * .5 + np.sin(2 * np.pi * 164.8 * t) * .3 + np.sin(2 * np.pi * 220.4 * t) * .1
drone *= .45 + .55 * np.clip((t - 4) / 10, 0, 1) * (1 - .5 * np.clip((t - 29) / 3, 0, 1))
put((drone * .04 + lp(rng.standard_normal(N), 800) * .05) * fade, 0)
# turntable hum (0–6.2 s, slows down) and again at the end
spin = np.where(t < 6.2, (1 - t / 6.2) ** 2, 0) + np.where(t > 27, np.clip((t - 27) / 3, 0, 1) * .5, 0)
put(lp(rng.standard_normal(N), 300) * .08 * spin + np.sin(2 * np.pi * 55 * t) * .02 * spin, 0)
# shot 2: cylinder lowers (whoosh down), print sweeps (rising glass tone), unroll (paper crackle), sheet tips (air)
put(swish(1.9, 1600, 350, lambda k: np.sin(np.pi * k) ** 1.5), 4.4, .1, .3)
n = int(SR * 2.9); k = np.arange(n) / SR; f = 330 * 2 ** (np.linspace(0, 1, n) ** 2 * 1.6)
put(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * np.linspace(0, 1, n)) ** 2 * .5 + np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * np.sin(np.pi * np.linspace(0, 1, n)) ** 3 * .2, 6.6, 0, .08)
cr = rng.standard_normal(int(SR * 1.7)) * (rng.random(int(SR * 1.7)) < .004) * 3
put(bp(cr + rng.standard_normal(len(cr)) * .15, 1500, 7000) * np.sin(np.pi * np.linspace(0, 1, len(cr))), 9.6, -.2, .25)
put(swish(1.7, 500, 1500, lambda k: np.sin(np.pi * k) ** 2), 11.4, .2, .3)
# slabs grow out of the board
for a in sorted(rng.uniform(13.1, 13.9, 9)): put(tap(rng.uniform(330, 560)), a, rng.uniform(-.6, .6), rng.uniform(.12, .2))
# relief: a low rising groan + taps as the pillars reach their height
n = int(SR * 1.8); f = 70 * 2 ** np.linspace(0, 1, n)
put(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .5, 1.2) * .7 + bp(rng.standard_normal(n), 200, 900) * env(n, .4, .8) * .3, 14.3, 0, .35)
for a in sorted(rng.uniform(15.0, 15.8, 7)): put(tap(rng.uniform(250, 420)), a, rng.uniform(-.7, .7), .14)
put(swish(1.0, 900, 300, lambda k: np.sin(np.pi * k) ** 2), 17.4, 0, .2)
# tags
for a, p in ((1.5, -.4), (14.8, -.3), (15.0, .3), (18.3, -.3), (18.5, .3), (25.9, -.3), (28.7, .3)): put(tick(), a, p, .22)
put(mallet(392.0), 18.0, -.3, .12); put(mallet(523.3), 18.2, .3, .1)
# lift / flight / landing
put(swish(1.2, 300, 1400, lambda k: np.sin(np.pi * k) ** 1.5), 18.9, -.2, .3)
fl = swish(3.7, 900, 380, lambda k: np.sin(np.pi * k) ** 2); n = len(fl); pan = np.linspace(-.5, .5, n); i0 = int(19.5 * SR)
L[i0:i0 + n] += fl * .28 * np.sqrt(.5 * (1 - pan)); R[i0:i0 + n] += fl * .28 * np.sqrt(.5 * (1 + pan))
put(thud(), 23.4, .1, .55); put(tap(300, .07), 23.4, .1, .3)
# step aside (hop) and the cut
put(swish(1.1, 600, 1200, lambda k: np.sin(np.pi * k) ** 2), 24.8, -.4, .18); put(tap(340, .05), 25.85, -.4, .2)
put(swish(.6, 3000, 5000, lambda k: np.sin(np.pi * k)), 26.0, 0, .22)
# the count: 14 mallet notes climbing a pentatonic scale
scale = [261.6, 293.7, 329.6, 392.0, 440.0]
for i in range(14):
    f = scale[i % 5] * 2 ** (i // 5); put(mallet(f, .7), 26.7 + i * (1.9 / 14), -.5 + i / 13, .09); put(tap(380, .03), 26.7 + i * (1.9 / 14), 0, .08)
# ×14: warm chord, then a calm tail
put(sum(mallet(f, 2.6) * w for f, w in ((130.8, .5), (261.6, .5), (329.6, .4), (392.0, .35), (523.3, .25))), 28.6, 0, .17)
st = np.stack([L, R], 1); st = np.tanh(st * 1.3) / 1.3
st *= 10 ** (-3 / 20) / np.abs(st).max()
os.makedirs(os.path.join(D, 'out'), exist_ok=True)
wavfile.write(os.path.join(D, 'out/sound.wav'), SR, (st * 32767).astype(np.int16))
print('sound ok', T, 's')
