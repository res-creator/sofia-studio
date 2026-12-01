"""SFX cue sheet for nd_c5 «А В РОССИИ?» (builder B; palette of sfx_nd_c0.py). Usage: sfx_nd_c5.py <dur_s> <out.wav>."""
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
S = shots("nd_c5"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("moscow"), bed(4.0, 300, 0.6), 0.35); add(st("moscow") + 98 / 30, paper(0.3), 0.05)
add(st("msu"), bed(2.2, 300, 0.5), 0.3); add(st("msu") + 46 / 30, chip(700), 0.07)
add(st("factory"), hum(2.5, 96), 0.25); add(st("factory") + 18 / 30, chip(820), 0.07)
r = st("rosstat"); add(r, paper(0.4), 0.08); add(r + 60 / 30, chip(650), 0.07); add(r + 148 / 30, chip(500), 0.07); add(r + 236 / 30, whoosh(0.6, 300, 1500, 0.5), 0.07)
add(r + 254 / 30, thump(90, 0.3), 0.12)
k = st("kapel"); add(k, bed(3.0, 350, 0.5), 0.3); add(k + 22 / 30, chip(760), 0.07)
add(st("caps"), whoosh(1.2, 300, 1800, 0.5), 0.08)
s = st("steps"); add(s + 6 / 30, chip(650), 0.06); add(s + 121 / 30, chip(700), 0.06); add(s + 149 / 30, chip(560), 0.08); add(s + 163 / 30, chip(660), 0.08)
add(s + 238 / 30, thump(90, 0.3), 0.10)
c = st("clock"); add(c, paper(0.4), 0.07)
for i in range(9): add(c + i * 1.0, tick(1500, 0.02), 0.05)
add(c + 156 / 30, chip(700), 0.06)
for n in ["eng", "doc", "teach", "econ"]: add(st(n), chip(600 + 60 * ["eng", "doc", "teach", "econ"].index(n)), 0.07)
l = st("ladder")
for fr in [44, 178, 240]: add(l + fr / 30, coin(1600 + fr * 2, 0.25), 0.07); add(l + fr / 30, chip(600), 0.05)
add(st("train"), bed(2.2, 250, 0.7), 0.35); add(st("cities"), bed(3.3, 300, 0.6), 0.35)
d = st("drawer"); add(d, bed(6.3, 300, 0.4), 0.25); add(d, paper(0.5), 0.06)
h = st("hh"); shimmer(h); add(h + 86 / 30, chip(700), 0.06); add(h + 158 / 30, chip(900), 0.09); add(h + 160 / 30, thump(90, 0.3), 0.10)
end = S["5.17"][1]; add(end - 0.8, riser(1.6), 0.10); add(end - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
