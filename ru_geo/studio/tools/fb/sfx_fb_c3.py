"""SFX cue sheet for fb chapter 3 «ЧЕГО ИССЛЕДОВАНИЕ НЕ ГОВОРИТ» (Builder A; palette of sfx_fb_c0.py). Usage: sfx_fb_c3.py <dur_s> <out.wav>"""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("fb_c3"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def thread(f=880, dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; g = f * (1 + 0.25 * np.minimum(1, t / 0.12))
    y = np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(g) / SR)
    return y * env(n, 0.02, dur * 0.5, 3.0)
def snap(f=180, dur=0.4):
    n = int(SR * dur); t = np.arange(n) / SR
    return lp(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.07) + 0.4 * rng.standard_normal(n) * np.exp(-t / 0.01), 1500)
add(0.0, hit(0.9), 0.18)
a = st("notOwn"); add(a, bed(3.0, 400, 0.4), 0.25)
for k in range(5): add(a + 0.2 + k * 0.45, tick(3000, 0.015), 0.04)
b = st("study"); add(b, bed(5.9, 500, 0.4), 0.3); add(b + 34 / 30, whoosh(0.5, 300, 900, 0.5), 0.10)
c = st("arrows"); add(c, bed(10.4, 220, 0.4), 0.28)
for k in range(24): add(c + (50 + 3 * k) / 30, tick(1400 + 40 * (k % 5), 0.02), 0.05)
for k in range(12): add(c + (206 + 3 * k) / 30, thread(900 + 40 * (k % 6), 0.3), 0.07)
add(c + 54 / 30, pop(700, 0.12), 0.16); add(c + 262 / 30, pop(760, 0.12), 0.16)
o = st("outside"); add(o, bed(2.3, 700, 0.6), 0.35)
for k in range(3): add(o + 0.1 + k * 0.15, thread(880 + 60 * k, 0.4), 0.08)
i = st("inside"); add(i, bed(5.1, 2200, 0.7), 0.35); add(i + 118 / 30, pop(520, 0.12), 0.12)
n = st("notCompared"); add(n, bed(6.5, 500, 0.6), 0.4)
t = st("triangles"); add(t, bed(11.8, 220, 0.4), 0.28)
add(t + 132 / 30, whoosh(0.3, 500, 1500), 0.08); add(t + 244 / 30, thread(1050, 0.5), 0.10)
for k in range(5): add(t + (300 + 9 * k) / 30, snap(150 + 10 * k, 0.25), 0.06)
r = st("remember"); add(r, bed(2.8, 400, 0.4), 0.25)
for k in range(5): add(r + 0.2 + k * 0.4, tick(3000, 0.015), 0.05)
d = st("odds"); add(d, bed(10.1, 220, 0.4), 0.28)
for k in range(14): add(d + (186 + 2 * k) / 30, tick(1800, 0.02), 0.05)
add(d + 226 / 30, whoosh(0.5, 300, 900, 0.5), 0.10); add(d + 244 / 30, whoosh(0.25, 500, 1500), 0.10)
for n_ in ("campus", "adults", "unknown"): add(st(n_), bed(5.0, 700, 0.5), 0.35)
end = S["3.13"][1]; add(end - 0.8, riser(1.6), 0.10)
write(sys.argv[2])
