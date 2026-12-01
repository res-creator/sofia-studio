"""SFX for as_c2 «СТО МИЛЛИОНОВ ЭТО СКОЛЬКО». Usage: sfx_as_c2.py <dur_s> <out.wav>. Soft palette of sfx_as_c0.py."""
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

S = shots("as_c2"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("card"), hit(0.9), 0.10)
b = st("books"); add(b, bed(5.3, 400, 0.4), 0.3); rolls(b + 44 / 30, 9, 1500); add(b + 98 / 30, thump(90, 0.3), 0.14)
l = st("lamps"); add(l, bed(6.4, 300, 0.4), 0.3)
for k in range(27): add(l + (90 + 2 * k) / 30, tick(2200, 0.02), 0.04)
q = st("quote"); add(q, bed(6.7, 500, 0.4), 0.3); add(q + 16 / 30, whoosh(0.4, 300, 800, 0.5), 0.06)
for k in range(12): add(q + (96 + 5 * k) / 30, tick(3000, 0.012), 0.03)
pg = st("pages"); add(pg, bed(5.7, 700, 0.4), 0.3); add(pg + 42 / 30, pop(800, 0.1), 0.07); rolls(pg + 108 / 30, 8, 1600)
n = st("newchat"); add(n, hum(9.5, 110), 0.12)
for k in range(16): add(n + (24 + 9 * k) / 30, pop(900 + 20 * k, 0.06), 0.04)
add(n + 210 / 30, pop(1000, 0.1), 0.08)
sb = st("subscribe"); add(sb, bed(5.9, 800, 0.3), 0.25); add(sb + 24 / 30, pop(900, 0.1), 0.08); add(sb + 62 / 30, chime(1320, 0.6), 0.12); add(sb + 70 / 30, coin(2400), 0.05); swing(sb + 120 / 30)
o = st("onechat"); add(o, hum(7.7, 110), 0.12)
for k in range(14): add(o + (2 + 9 * k) / 30, pop(800 + 30 * k, 0.06), 0.04)
add(o + 16 / 30, crackle(3.2, 140), 0.07); add(o + 92 / 30, pop(1000, 0.1), 0.08)
sa = st("sand"); add(sa, bed(2.9, 1200, 0.5), 0.25)
pr = st("price"); add(pr, hum(6.2, 110), 0.12); swing(pr + 98 / 30)
add(pr + 185 / 30 - 0.8, riser(1.6), 0.10); add(pr + 185 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
