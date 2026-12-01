"""SFX for nh ch.1 «РЕКОРД КАЗНЫ» (soft, sparse; level set by mix_audio.py ≥ 18 dB under the voice). Usage: sfx_nh_c1.py <dur_s> <out.wav>"""
import sys, numpy as np
from sfx_common import *  # noqa
def chip(f=700): return pop(f, 0.08)
def coin(f=2200, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
def paper(dur=0.35): return whoosh(dur, 1200, 3000, 0.4)
def breath(dur=0.6): return whoosh(dur, 200, 700, 0.5)
def jingle(dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; y = np.zeros(n)
    for k in range(6):
        i = int(rng.uniform(0, 0.25) * SR); f0 = rng.uniform(2600, 4200); m = n - i
        y[i:] += np.sin(2 * np.pi * f0 * t[:m]) * np.exp(-t[:m] / 0.06) * rng.uniform(.4, 1)
    return y * 0.5
S = shots("nh_c1"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
add(st("card"), hit(0.9), 0.12)
add(st("court"), bed(ln("court"), 260, 0.5), 0.3)
b = st("bars"); add(b + 79 / 30, chip(520), 0.09); add(b + 148 / 30, chip(560), 0.08); add(b + 180 / 30, thump(85, 0.3), 0.10); add(b + 186 / 30, chip(720), 0.08)
d = st("day"); add(d, bed(ln("day"), 240, 0.6), 0.35)
for i in range(8): add(d + (36 + i * 18) / 30, tick(1500, 0.02), 0.035)
add(d + 102 / 30, coin(1900, 0.22), 0.06)
g = st("budget"); add(g + 51 / 30, pop(1200, 0.08), 0.08); add(g + 85 / 30, chip(800), 0.06); add(g + 141 / 30, paper(0.3), 0.06)
add(st("why"), bed(ln("why"), 260, 0.6), 0.3)
for n in ["long", "kids", "single"]: add(st(n), bed(ln(n), 300, 0.5), 0.25); add(st(n) + 3 / 30, chip(600), 0.07)
add(st("elders"), bed(ln("elders"), 400, 0.4), 0.22)
r = st("refuse"); add(r, bed(ln("refuse"), 400, 0.4), 0.22); add(r + 23 / 30, thump(110, 0.25), 0.10)
p = st("papers"); add(p, bed(ln("papers"), 500, 0.4), 0.2); add(p + 0.5, paper(0.5), 0.05); add(p + 2.2, paper(0.4), 0.04)
t = st("branches"); add(t, bed(ln("branches"), 220, 0.6), 0.3)
for i in range(7): add(t + (125 + i * 5) / 30, tick(1100 + 60 * i, 0.02), 0.05)
add(t + ln("branches") - 0.8, riser(1.6), 0.08)
write(sys.argv[2])
