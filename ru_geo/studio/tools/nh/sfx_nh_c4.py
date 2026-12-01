"""SFX for nh ch.4 «ДОРОГА В КАЗНУ» (soft, sparse). Usage: sfx_nh_c4.py <dur_s> <out.wav>"""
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
S = shots("nh_c4"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
L = lambda t: (round(t * 30) - 7275) / 30  # chapter-local seconds of a film time
add(st("card"), hit(0.9), 0.12)
add(0, hum(98.0, 70), 0.04)
for t in [247.8, 260.0, 263.35, 271.2, 302.55]: add(L(t), chip(520 + 30 * (t > 300) * 10), 0.08)
for k in range(6): add(L(267.2) + k * 40 / 30 / 6, tick(1400, 0.02), 0.05)
add(st("akiya"), bed(ln("akiya"), 600, 0.4), 0.25)
c = st("cases")
for k in range(8): add(c + (69 + 3 * k) / 30, tick(1500, 0.02), 0.04)
add(L(264.3), paper(0.4), 0.07)
b = st("bills"); add(b, bed(ln("bills"), 500, 0.3), 0.18)
for t in [271.2, 272.0, 273.3]: add(L(t), pop(900, 0.08), 0.06)
add(st("warm"), bed(ln("warm") + ln("carer") + ln("near"), 400, 0.35), 0.18)
add(L(286.6), chip(760), 0.07)
add(L(289.25), whoosh(0.6, 300, 1200, 0.4), 0.06); add(L(292.4), chip(680), 0.06)
add(L(296.9), pop(1000, 0.08), 0.07); add(st("months") + 0.4, paper(0.5), 0.04)
add(L(303.4) + 0.5, coin(2100, 0.22), 0.06); add(L(305.2), chip(500), 0.07)
add(st("village"), bed(ln("village") + ln("houses"), 500, 0.5), 0.22)
add(L(311.45), breath(0.5), 0.07); add(L(312.9), pop(1000, 0.08), 0.06)
add(st("akiya2"), bed(ln("akiya2") + ln("land"), 600, 0.5), 0.25)
dm = st("demolish"); add(dm, crackle(ln("demolish"), 120), 0.05); add(dm + 0.6, thump(70, 0.4), 0.06)
add(st("pay"), bed(ln("pay"), 300, 0.5), 0.22)
g = st("tag"); add(g, bed(ln("tag"), 280, 0.6), 0.3); add(L(333.95), pop(900, 0.08), 0.07); add(L(337.0), paper(0.4), 0.07)
for k in range(6): add(L(337.0) + (2 + 3 * k) / 30, tick(1700, 0.02), 0.04)
add(st("tag") + ln("tag") - 0.8, riser(1.6), 0.08)
write(sys.argv[2])
