"""SFX for as_c3 «СКОЛЬКО ЭТО В РУБЛЯХ». Usage: sfx_as_c3.py <dur_s> <out.wav>. Soft palette of sfx_as_c0.py."""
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

S = shots("as_c3"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("card"), hit(0.9), 0.10)
c = st("calc"); add(c, bed(5.9, 700, 0.4), 0.3)
for k in range(12): add(c + 0.3 + k * 0.42, tick(2800, 0.012), 0.05)
s = st("split"); add(s + 18 / 30, fill(0.8, 500, 1100), 0.08); add(s + 32 / 30, pop(1000, 0.08), 0.06)
ni = st("night"); add(ni, bed(8.0, 250, 0.6), 0.4); swing(ni + 126 / 30)
d = st("day"); add(d, bed(1.7, 500, 0.6), 0.35); add(d + 2 / 30, thump(90, 0.3), 0.14)
f = st("flagship"); swing(f + 95 / 30); add(f + 107 / 30, thump(70, 0.4), 0.14); add(f + 212 / 30, pop(800, 0.1), 0.08)
bu = st("bus"); add(bu, bed(2.4, 400, 0.7), 0.4)
he = st("heli"); add(he, bed(1.8, 180, 0.8), 0.4)
hf = st("hefei"); add(hf, bed(3.7, 250, 0.5), 0.35); add(hf + 66 / 30, pop(900, 0.1), 0.07)
cq = st("chongqing"); add(cq, bed(4.8, 250, 0.6), 0.4)
r = st("receipt"); add(r, whoosh(0.5, 200, 700, 0.5), 0.05); add(r + 100 / 30, coin(2200), 0.07); add(r + 186 / 30, thump(110, 0.25), 0.1)
co = st("coin"); add(co, bed(5.8, 600, 0.4), 0.3); add(co + 62 / 30, coin(2000, 0.3), 0.08)
sp = st("stipend"); add(sp, bed(8.8, 500, 0.6), 0.35); swing(sp + 164 / 30)
fl = st("fill"); add(fl + 14 / 30, fill(4.2, 400, 1300), 0.09)
for k in range(14): add(fl + (30 + 9 * k) / 30, coin(2000 + 50 * k, 0.15), 0.04)
add(fl + 226 / 30, fill(0.8, 1200, 500), 0.07)
sl = st("sliver"); add(sl, bed(3.8, 700, 0.4), 0.3); add(sl + 72 / 30, pop(700, 0.1), 0.07)
ri = st("rich"); add(ri, bed(2.8, 250, 0.6), 0.35)
for k in range(8): add(ri + 0.2 + k * 0.3, coin(2400 + 100 * (k % 3), 0.15), 0.035)
wh = st("what"); add(wh, bed(5.0, 600, 0.5), 0.3)
add(wh + 151 / 30 - 0.8, riser(1.6), 0.10); add(wh + 151 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
