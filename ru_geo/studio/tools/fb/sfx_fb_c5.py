"""SFX cue sheet for fb chapter 5 «САМОПРОВЕРКА» (Builder B; synthesized, soft, low-passed; level vs voice set in tools/fb/mix_audio.py,
≥ 18 dB under it). Usage: sfx_fb_c5.py <dur_s> <out.wav>. Same palette as sfx_fb_c0.py: thread (forms), snap (breaks), ticks, beds."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("fb_c5"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def thread(f=880, dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; g = f * (1 + 0.25 * np.minimum(1, t / 0.12))
    y = np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(g) / SR)
    return y * env(n, 0.02, dur * 0.5, 3.0)
def snap(f=180, dur=0.4):
    n = int(SR * dur); t = np.arange(n) / SR
    return lp(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.07) + 0.4 * rng.standard_normal(n) * np.exp(-t / 0.01), 1500)
F = lambda n, fr: st(n) + fr / 30
add(st("card") + 0.02, hit(0.9), 0.10)
i = st("intro"); add(i, bed(5.6, 400, 0.4), 0.30)
for k in range(4): add(F("intro", 80 + 6 * k), tick(1300, 0.02), 0.10)                 # card rows
add(F("intro", 50), whoosh(0.25, 500, 1500), 0.06)
p = st("pause"); add(p, bed(7.6, 300, 0.5), 0.30); add(F("pause", 52), pop(600, 0.12), 0.14)
add(F("pause", 192), pop(1100, 0.08), 0.16)                                            # tick lands
q = st("q1"); add(q, bed(5.2, 220, 0.4), 0.25); add(F("q1", 106), pop(650, 0.12), 0.14); add(F("q1", 133), pop(1100, 0.08), 0.16)
add(st("photos"), bed(4.6, 700, 0.3), 0.30)
fy = st("firstYear"); add(fy, bed(6.3, 220, 0.4), 0.25); add(F("firstYear", 160), snap(160, 0.5), 0.18)
q2 = st("q2"); add(q2, bed(8.1, 500, 0.6), 0.35); add(F("q2", 84), thread(900, 0.5), 0.08); add(F("q2", 92), thread(1000, 0.5), 0.08)
b = st("q2b"); add(b, bed(5.8, 220, 0.4), 0.25); add(F("q2b", 132), pop(1000, 0.10), 0.14); add(F("q2b", 153), pop(1100, 0.08), 0.16)
add(st("noCheck"), bed(5.9, 600, 0.5), 0.35); add(F("noCheck", 4), thump(90, 0.3), 0.10)
q3 = st("q3"); add(q3, bed(8.8, 220, 0.4), 0.25)
for k in range(20): add(F("q3", 60 + k * 7.5), tick(1700, 0.015), 0.035)
add(F("q3", 242), pop(1100, 0.08), 0.16)
l = st("likes"); add(l, bed(5.3, 300, 0.4), 0.25)
for fr in [2, 42, 86]: add(F("likes", fr), pop(900, 0.1), 0.12)
for fr in [18, 58, 130]: add(F("likes", fr), whoosh(0.25, 500, 1500), 0.06)
q4 = st("q4"); add(q4, bed(7.7, 260, 0.4), 0.25); add(F("q4", 36), thread(700, 0.6), 0.10); add(F("q4", 148), pop(650, 0.12), 0.12)
add(F("q4", 202), pop(1100, 0.08), 0.16)
add(st("scale"), bed(4.4, 400, 0.4), 0.30); add(F("scale", 42), thump(90, 0.3), 0.10)
add(st("band01"), bed(5.5, 220, 0.4), 0.25); add(F("band01", 4), pop(700, 0.1), 0.12)
for k in range(5): add(F("band01", 64 + 5 * k), thread(800 + 60 * k, 0.4), 0.06)
# film ≈ 509–516: the music bed nearly drops out → a soft warm pad carries the gap (band 2 → band 3–4)
w = st("write"); add(w - 0.5, lp(hum(8.5, 110), 600), 0.30); add(w - 0.5, lp(hum(8.5, 165), 600), 0.18)
add(F("write", 2), pop(700, 0.1), 0.12)
for k in range(6): add(st("write") + 0.3 + k * 0.35, tick(2400, 0.012), 0.04)          # typing
b34 = st("band34"); add(b34, bed(11.1, 220, 0.4), 0.25); add(F("band34", 3), pop(700, 0.1), 0.12); add(F("band34", 84), whoosh(0.25, 500, 1500), 0.06)
add(st("band34") + 334 / 30 - 0.8, riser(1.6), 0.12); add(st("band34") + 334 / 30 - 0.03, hit(0.9), 0.22)   # flash into ch.6
write(sys.argv[2])

