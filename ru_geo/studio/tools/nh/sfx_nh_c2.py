"""SFX for nh ch.2 «КТО ВАМ РОДНЯ» (soft, sparse). Usage: sfx_nh_c2.py <dur_s> <out.wav>"""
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
S = shots("nh_c2"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
add(st("card"), hit(0.9), 0.12)
i = st("ink"); add(i, bed(ln("ink"), 500, 0.3), 0.2); add(i + 0.3, paper(0.8), 0.04)
a = st("tree1")
for fr in [5, 96, 157, 236]: add(a + fr / 30, chip(560 + fr), 0.08)
for fr in [125, 189]: add(a + fr / 30, breath(0.6), 0.08)
add(st("branch"), bed(ln("branch"), 600, 0.4), 0.25)
b = st("tree2"); add(b + 50 / 30, breath(0.6), 0.08); add(b + 86 / 30, chip(640), 0.08); add(b + 184 / 30, paper(0.5), 0.08)
c = st("cousins"); add(c, bed(ln("cousins"), 700, 0.4), 0.25); add(c + 89 / 30, thump(110, 0.25), 0.08)
w = st("will"); add(w, bed(ln("will"), 500, 0.3), 0.18); add(w + 1.0, paper(0.6), 0.05)
s = st("sub"); add(s + 33 / 30, chip(900), 0.08); add(s + 136 / 30, pop(1100, 0.09), 0.07); add(s + 178 / 30, chip(1000), 0.09); add(s + 181 / 30, coin(2000, 0.2), 0.05)
add(st("walker"), bed(ln("walker"), 600, 0.5), 0.3)
m = st("map1"); add(m, hum(ln("map1"), 72), 0.06)
add(st("windows"), bed(ln("windows"), 260, 0.5), 0.25)
q = st("map2")
for k in range(10): add(q + (67 + k * 3) / 30, tick(1300 + 40 * k, 0.02), 0.04)
for k in range(10): add(q + (105 + k * 5) / 30, tick(1500 + 30 * k, 0.02), 0.04)
e = st("empty"); add(e, bed(ln("empty"), 260, 0.5), 0.25)
for k in range(5): add(e + (94 + 5 * k) / 30, breath(0.5), 0.05)
add(st("phone"), bed(ln("phone"), 300, 0.4), 0.2); add(st("phone") + ln("phone") - 0.8, riser(1.6), 0.07)
write(sys.argv[2])
