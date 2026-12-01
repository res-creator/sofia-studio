"""SFX cue sheet for nd_c7 «ЦЕНА ОДНОЙ СТРОЧКИ» (finale; builder B; palette of sfx_nd_c0.py). No flash at the end: a soft tail. Usage: sfx_nd_c7.py <dur_s> <out.wav>."""
import sys, numpy as np
from sfx_common import *  # noqa
def chip(f=700): return pop(f, 0.08)
def keyclick():
    a, b = tick(2400, 0.015), 0.5 * pop(300, 0.05); y = np.zeros(max(len(a), len(b))); y[:len(a)] += a; y[:len(b)] += b; return y
def coin(f=2200, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
def paper(dur=0.35): return whoosh(dur, 1200, 3000, 0.4)
def shimmer(t0, n=12):
    for i in range(n): add(t0 + i * 0.06, tick(3000 + 100 * i, 0.01), 0.02)
S = shots("nd_c7"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
l = st("laptop"); add(l, bed(3.4, 400, 0.5), 0.3)
for i in range(8): add(l + 0.3 + i * 0.3 + rng.uniform(0, 0.08), keyclick(), 0.05)
r = st("recap"); shimmer(r); add(r + 77 / 30, thump(90, 0.3), 0.10)
for i in range(3): add(r + (79 + 4 * i) / 30, coin(1900 + 150 * i, 0.22), 0.05)
add(r + 264 / 30, chip(900), 0.10); add(r + 288 / 30, thump(80, 0.3), 0.12)
k = st("key"); add(k, bed(1.9, 400, 0.4), 0.25); add(k + 50 / 30, keyclick(), 0.10)
e = st("erase")
for fr in [8, 15, 22]: add(e + fr / 30, keyclick(), 0.10)
for i in range(12): add(e + (10 + 1.3 * i) / 30, tick(1900, 0.012), 0.05)
add(e + 45 / 30, chip(450), 0.08); add(e + 148 / 30, thump(70, 0.3), 0.06)
add(st("hands"), bed(3.9, 500, 0.5), 0.3)
b = st("bars"); add(b + 48 / 30, whoosh(0.5, 300, 1500, 0.5), 0.06); add(b + 82 / 30, chip(700), 0.06)
add(st("stairs"), bed(2.5, 400, 0.5), 0.3); add(st("sunrise"), bed(2.4, 300, 0.6), 0.3)
a = st("ask"); add(a, bed(8.0, 250, 0.4), 0.25); add(a + 64 / 30, chip(700), 0.09); add(a + 105 / 30, chip(560), 0.09); add(a + 120 / 30, paper(0.3), 0.06)
write(sys.argv[2])
