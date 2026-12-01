"""SFX for nh ch.3 «КОГДА НИКТО НЕ ПОЗВОНИЛ» — the quietest chapter: room tone / distant street / soft rain only, one clock tick line,
nothing during the voice-free music pause except rain/room tone. Usage: sfx_nh_c3.py <dur_s> <out.wav>"""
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
S = shots("nh_c3"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
add(st("card"), hit(0.9), 0.08)
add(st("block"), bed(ln("block") + ln("count"), 220, 0.6), 0.3)
add(st("word"), bed(ln("word"), 200, 0.5), 0.25)
d = st("doors")
for k in range(3): add(d + (29 + 5 * k) / 30, paper(0.25), 0.04)
add(st("feet"), bed(ln("feet"), 500, 0.4), 0.22)
p = st("phone"); add(p, bed(ln("phone") + ln("woman") + ln("book"), 350, 0.35), 0.18)
for k in range(int(ln("phone"))): add(p + 0.4 + k, tick(1200, 0.02), 0.03)
kk = st("keys"); add(kk + 87 / 30, jingle(0.4), 0.04)
add(st("incense"), bed(ln("incense") + ln("mum"), 180, 0.5), 0.2)
r = st("rainwin"); add(r, crackle(ln("rainwin") + ln("rainstreet") + ln("bench"), 260), 0.04); add(r, bed(6.6, 700, 0.4), 0.18)
add(st("door"), bed(ln("door"), 300, 0.4), 0.2); add(st("door") + 0.8, tick(900, 0.03), 0.06); add(st("door") + ln("door") - 0.8, riser(1.6), 0.06)
write(sys.argv[2])
