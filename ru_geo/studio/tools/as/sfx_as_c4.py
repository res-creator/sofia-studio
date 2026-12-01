"""SFX for as_c4 «НА ЧТО ИХ ТРАТЯТ». Usage: sfx_as_c4.py <dur_s> <out.wav>. Soft palette of sfx_as_c0.py."""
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

S = shots("as_c4"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("card"), hit(0.9), 0.10)
s = st("search"); add(s, bed(3.6, 800, 0.4), 0.3); add(s + 72 / 30, pop(900, 0.1), 0.07)
c = st("code"); add(c, bed(1.0, 900, 0.3), 0.25)
for k in range(4): add(c + k * 0.2, tick(2800, 0.012), 0.05)
t = st("table"); add(t, hum(4.2, 110), 0.12); add(t + 56 / 30, pop(900, 0.1), 0.07); add(t + 74 / 30, chime(1320, 0.5), 0.08)
b = st("book"); add(b, bed(6.9, 300, 0.4), 0.3); add(b + 96 / 30, chime(1180, 0.5), 0.07); add(b + 166 / 30, chime(1320, 0.5), 0.07)
h = st("hefei"); add(h, bed(6.7, 250, 0.5), 0.35); rolls(h + 146 / 30, 8, 1600)
d = st("dots"); add(d, bed(8.7, 600, 0.5), 0.3); add(d + 38 / 30, pop(800, 0.1), 0.08); add(d + 130 / 30, fill(0.6, 400, 600), 0.07); add(d + 216 / 30, pop(1000, 0.1), 0.08)
l = st("lunch")
for k in range(10): add(l + k * 0.08, pop(700 + 30 * k, 0.05), 0.03)
add(l + 88 / 30, fill(0.6, 900, 400), 0.07)
e = st("everyone"); add(e, bed(3.3, 600, 0.5), 0.3)
m = st("midnight"); rolls(m + 12 / 30, 5, 2000, 3, 0.06); add(m + 22 / 30, crackle(1.8, 160), 0.10)
bj = st("beijing"); add(bj, bed(5.5, 250, 0.5), 0.35); add(bj + 124 / 30, thump(90, 0.3), 0.14)
lk = st("lock"); add(lk + 100 / 30, clank(0.5), 0.05); add(lk + 130 / 30, whoosh(0.5, 300, 900, 0.5), 0.07); add(lk + 150 / 30, whoosh(0.5, 300, 900, 0.5), 0.06)
sm = st("stamp"); add(sm, bed(6.4, 800, 0.4), 0.3); add(sm + 46 / 30, thump(90, 0.3), 0.14); add(sm + 108 / 30, whoosh(0.3, 500, 1500, 0.5), 0.05); add(sm + 166 / 30, thump(90, 0.3), 0.14)
em = st("empty"); add(em, hum(3.6, 96), 0.2)
co = st("contest"); add(co, bed(7.6, 700, 0.5), 0.3); rolls(co + 94 / 30, 6, 1700); add(co + 150 / 30, crackle(1.9, 220), 0.10)
ta = st("task"); add(ta + 4 / 30, crackle(1.9, 200), 0.09)
g = st("glow"); add(g, hum(5.6, 96), 0.15)
add(g + 167 / 30 - 0.8, riser(1.6), 0.10); add(g + 167 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
