"""SFX for as_c1 «ЗАРПЛАТА В ТОКЕНАХ» (soft synth; level vs voice enforced by mix_audio.py, SFX ≥ 18 dB under the voice).
Usage: sfx_as_c1.py <dur_s> <out.wav>. Same palette as sfx_as_c0.py: chime (our notice), fill (meter), coin (token lands), ticks, soft whooshes."""
import sys, numpy as np
from sfx_common import *  # noqa
def chime(f=1320, dur=0.7):
    n = int(SR * dur); t = np.arange(n) / SR; h = n // 3
    y = np.sin(2 * np.pi * f * t) * env(n, 0.005, 0.25, 3.0); y[h:] += 0.8 * np.sin(2 * np.pi * f * 1.5 * t[:n - h]) * env(n - h, 0.005, 0.3, 3.0)
    return y
def fill(dur=1.4, f0=500, f1=1400):
    n = int(SR * dur); t = np.linspace(0, 1, n); g = f0 + (f1 - f0) * t ** 1.5
    return (np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.35 * np.sin(4 * np.pi * np.cumsum(g) / SR)) * np.sin(np.pi * np.minimum(t * 1.1, 1)) ** 2
def coin(f=2400, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
def rolls(t, n, f=1800, step=3, g=0.05):
    for k in range(n): add(t + k * step / 30, tick(f + 40 * k, 0.02), g)
def swing(t): add(t, whoosh(0.4, 300, 900, 0.5), 0.07)

S = shots("as_c1"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("card"), hit(0.9), 0.10)
b = st("bund"); add(b, bed(3.5, 250, 0.6), 0.4)
p = st("phone"); add(p, bed(4.9, 500, 0.4), 0.3); add(p + 88 / 30, chime(1320, 0.7), 0.14)
s = st("shelves"); add(s, bed(4.8, 400, 0.4), 0.3)
for k in range(12): add(s + (40 + 3 * k) / 30, coin(2000 + 60 * k, 0.18), 0.05)
v = st("servers"); add(v, hum(5.6, 96), 0.25); add(v + 112 / 30, pop(800, 0.1), 0.1)
r = st("racks"); add(r, hum(3.9, 120), 0.22)
for k in range(6): add(r + max(0, (-10 + k * 6 + (50 if k >= 3 else 0))) / 30, thump(110, 0.2), 0.08)
w = st("walk"); add(w, bed(3.5, 600, 0.5), 0.3)
for k in range(10): add(w + (8 + 7 * k) / 30, coin(2600, 0.12), 0.03)
d = st("desk"); add(d, bed(2.7, 700, 0.4), 0.25)
sp = st("split"); add(sp, bed(10.3, 900, 0.3), 0.22)
for k in range(3): add(sp + (38 + 5 * k) / 30, pop(700 + 150 * k, 0.1), 0.1)
add(sp + 203 / 30, pop(1000, 0.1), 0.08)
m = st("map"); add(m, whoosh(0.5, 200, 700, 0.5), 0.05); add(m + 2 / 30, coin(2200), 0.07); add(m + 57 / 30, coin(2400), 0.07)
vo = st("voucher"); add(vo, bed(4.5, 250, 0.5), 0.35); swing(vo + 6 / 30); add(vo + 80 / 30, pop(900, 0.1), 0.08)
t = st("tongji"); add(t + 6 / 30, coin(2300), 0.07); add(t + 54 / 30, fill(1.0, 500, 1300), 0.1); rolls(t + 54 / 30, 9)
h = st("hefei"); add(h, bed(8.1, 250, 0.5), 0.35); add(h + 180 / 30, fill(0.9, 600, 1600), 0.11); rolls(h + 180 / 30, 8); add(h + 220 / 30, thump(90, 0.3), 0.14)
m8 = st("map8")
for k, fr in enumerate([14, 26, 38, 50]): add(m8 + fr / 30, coin(2100 + 120 * k), 0.08)
add(m8 + 66 / 30, pop(900, 0.1), 0.08)
pa = st("palms"); add(pa, bed(1.1, 900, 0.5), 0.3)
ta = st("tallinn"); add(ta, bed(3.5, 500, 0.6), 0.35)
c = st("crowd"); add(c, bed(5.0, 600, 0.5), 0.3)
for k in range(12): add(c + (6 + 6 * k) / 30, chime(1500 + 30 * (k % 4), 0.35), 0.03)
hm = st("howmuch"); add(hm, hum(4.9, 110), 0.15); add(hm + 50 / 30, pop(600, 0.12), 0.08)
add(hm + 146 / 30 - 0.8, riser(1.6), 0.10); add(hm + 146 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
