"""SFX cue sheet for nd_c6 «ГДЕ ДИПЛОМ НЕ ОБОЙТИ» (builder B; palette of sfx_nd_c0.py). Usage: sfx_nd_c6.py <dur_s> <out.wav>."""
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
S = shots("nd_c6"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
l = st("law"); add(l, paper(0.4), 0.07)
for i in range(4): add(l + (60 + 16 * i) / 30, tick(1700, 0.012), 0.04)
add(l + 134 / 30, clank(0.7), 0.06); add(l + 136 / 30, thump(80, 0.3), 0.10)
d = st("doctor"); add(d, bed(7.0, 350, 0.4), 0.25); add(d + 91 / 30, chip(700), 0.07); add(d + 173 / 30, chip(820), 0.07)
g = st("gloves"); add(g, bed(6.6, 400, 0.35), 0.25); add(g + 44 / 30, thump(80, 0.3), 0.06)
c = st("crane"); add(c, bed(4.4, 300, 0.7), 0.35); add(c + 84 / 30, chip(700), 0.06)
k = st("check")
for fr in [39, 140, 197]: add(k + fr / 30, chip(650 + fr), 0.08)
u = st("usa"); add(u, bed(3.5, 300, 0.6), 0.35); add(u + 54 / 30, paper(0.4), 0.08); add(u + 74 / 30, thump(110, 0.25), 0.10)
s = st("lic"); add(s + 101 / 30, thump(90, 0.3), 0.12)
for i, fr in enumerate([170, 185, 218, 244]): add(s + fr / 30, chip(600 + 70 * i), 0.07)
add(st("electric"), hum(2.8, 100), 0.25)
w = st("wiring"); add(w, hum(5.0, 100), 0.2); add(w + 108 / 30, chip(820), 0.07)
add(st("bridge"), bed(5.4, 250, 0.7), 0.35)
t = st("two"); add(t + 44 / 30, chip(600), 0.09); add(t + 79 / 30, chip(820), 0.09)
end = S["6.11"][1]; add(end - 0.8, riser(1.6), 0.10); add(end - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
