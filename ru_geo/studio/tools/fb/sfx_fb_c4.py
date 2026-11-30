"""SFX cue sheet for fb chapter 4 «КУДА УХОДЯТ ДРУЗЬЯ» (Builder B; synthesized, soft, low-passed; level vs voice set in tools/fb/mix_audio.py,
≥ 18 dB under it). Usage: sfx_fb_c4.py <dur_s> <out.wav>. Same palette as sfx_fb_c0.py: thread (forms), snap (breaks), ticks, beds."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("fb_c4"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def thread(f=880, dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; g = f * (1 + 0.25 * np.minimum(1, t / 0.12))
    y = np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(g) / SR)
    return y * env(n, 0.02, dur * 0.5, 3.0)
def snap(f=180, dur=0.4):
    n = int(SR * dur); t = np.arange(n) / SR
    return lp(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.07) + 0.4 * rng.standard_normal(n) * np.exp(-t / 0.01), 1500)
F = lambda n, fr: st(n) + fr / 30
add(st("card") + 0.02, hit(0.9), 0.10)                                               # soft landing of the card
r = st("rings"); add(r, bed(10.3, 600, 0.5), 0.40)                                     # water
for k, fr in enumerate([158, 216, 245, 273]):
    for j in range(4 + k * 2): add(F("rings", fr) + j * 0.05, tick(1300 + 90 * k, 0.02), 0.05)   # ring fills with dots
    add(F("rings", fr), thread(600 + 120 * k, 0.6), 0.12)
fm = st("family"); add(fm, bed(7.3, 500, 0.5), 0.35)
add(F("family", 188), thread(700, 0.5), 0.10)
add(st("dutch"), bed(4.9, 700, 0.5), 0.40); add(F("dutch", 84), pop(700, 0.12), 0.16)
add(st("bikes"), bed(3.2, 500, 0.4), 0.30); add(F("bikes", 22), whoosh(0.8, 300, 900, 0.5), 0.06); add(F("bikes", 72), pop(650, 0.12), 0.16)
rw = st("row"); add(rw, bed(4.7, 350, 0.6), 0.40)
for k in range(8): add(F("row", 62 + k * 2), snap(170 + 10 * (k % 4), 0.35), 0.13)
add(F("row", 62), pop(700, 0.12), 0.14)
sw = st("swap"); add(sw, bed(11.7, 250, 0.4), 0.28)
for fr in [88, 94, 100, 140, 160, 180, 200, 220, 240, 260]:
    add(F("swap", fr), snap(180, 0.3), 0.10); add(F("swap", fr + 8), thread(950, 0.35), 0.08)
add(F("swap", 236), pop(700, 0.12), 0.14)
add(st("dusk"), bed(2.5, 600, 0.5), 0.40)
hg = st("hourglass"); add(hg, bed(4.7, 1800, 0.25), 0.25)                              # trickling sand (hiss)
h = st("hours"); add(h, bed(9.6, 220, 0.4), 0.25)
for k in range(40): add(F("hours", 20 + k * 5.7), tick(1700, 0.015), 0.035)              # hours ticking up
for fr in [104, 182, 248]: add(F("hours", fr), thread(800 + fr, 0.6), 0.14)
add(st("office"), bed(3.8, 400, 0.6), 0.40)
add(st("desks"), bed(7.0, 500, 0.5), 0.30)
for k in range(14): add(st("desks") + 0.2 + k * 0.45 + 0.07 * (k % 3), tick(2400, 0.012), 0.04)  # keyboard
sl = st("sil"); add(sl, bed(9.9, 260, 0.4), 0.25)
for k in range(30): add(F("sil", 60 + k * 3), tick(1600, 0.015), 0.035)
add(F("sil", 142), pop(700, 0.12), 0.14); add(F("sil", 190), pop(1000, 0.10), 0.16)       # bubble
add(F("sil", 252), snap(150, 0.4), 0.12)
add(st("window"), bed(2.0, 300, 0.6), 0.40)
add(st("nightCity"), bed(5.5, 280, 0.6), 0.40)
o6 = st("oneInSix"); add(o6, bed(5.0, 280, 0.6), 0.35); add(F("oneInSix", 98), snap(140, 0.5), 0.15); add(F("oneInSix", 96), pop(600, 0.12), 0.12)
add(st("health"), bed(2.5, 300, 0.6), 0.40)
ns = st("netSnap"); add(ns, bed(7.3, 220, 0.4), 0.28); add(F("netSnap", 30), snap(160, 0.5), 0.18)
for k in range(10): add(F("netSnap", 118 + k * 8), snap(170 + 15 * (k % 3), 0.3), 0.07)
c = st("count"); add(c, bed(6.3, 600, 0.4), 0.30); add(F("count", 50), pop(800, 0.1), 0.10)
add(st("count") + 190 / 30 - 0.8, riser(1.6), 0.12); add(st("count") + 190 / 30 - 0.03, hit(0.9), 0.22)   # flash into ch.5
write(sys.argv[2])
