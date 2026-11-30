"""SFX cue sheet for fb chapter 6 «ПРОГНОЗ МОЖНО ИЗМЕНИТЬ» (Builder B; synthesized, soft, low-passed; level vs voice set in tools/fb/mix_audio.py,
≥ 18 dB under it). Usage: sfx_fb_c6.py <dur_s> <out.wav>. Same palette as sfx_fb_c0.py: thread (forms), snap (breaks), ticks, beds."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("fb_c6"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def thread(f=880, dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; g = f * (1 + 0.25 * np.minimum(1, t / 0.12))
    y = np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(g) / SR)
    return y * env(n, 0.02, dur * 0.5, 3.0)
def snap(f=180, dur=0.4):
    n = int(SR * dur); t = np.arange(n) / SR
    return lp(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.07) + 0.4 * rng.standard_normal(n) * np.exp(-t / 0.01), 1500)
F = lambda n, fr: st(n) + fr / 30
add(st("card") + 0.02, hit(0.9), 0.10)
g = st("ghosts"); add(g, bed(6.7, 400, 0.6), 0.35)
for k in range(2): add(F("ghosts", 28 + 12 * k), thread(750 + 80 * k, 0.4), 0.08)
add(F("ghosts", 146), thread(1050, 0.6), 0.15)
r = st("recip"); add(r, bed(7.7, 220, 0.4), 0.25)
for k in range(10): add(F("recip", 62 + 3 * k), tick(1500, 0.02), 0.05)
add(F("recip", 76), pop(700, 0.12), 0.12)
for k in range(5): add(F("recip", 186 + 4 * k), thread(900 + 50 * k, 0.4), 0.08)
add(F("recip", 186), pop(700, 0.12), 0.12)
w = st("weather"); add(w, bed(7.6, 500, 0.6), 0.35); add(F("weather", 200), thread(660, 1.0), 0.16)
c = st("call"); add(c, bed(4.5, 300, 0.4), 0.30); add(F("call", 44), thump(90, 0.3), 0.10)
i = st("invest"); add(i, bed(8.0, 600, 0.5), 0.35); add(F("invest", 14), whoosh(0.5, 300, 900, 0.5), 0.06); add(F("invest", 140), thread(600, 1.2), 0.12)
ci = st("circle"); add(ci, bed(7.4, 400, 0.6), 0.35)
for fr in [160, 168, 196]: add(F("circle", fr), snap(170, 0.3), 0.08); add(F("circle", fr + 8), thread(950, 0.4), 0.08)
z = st("zoom"); add(z, bed(7.7, 220, 0.4), 0.25); add(F("zoom", 40), thread(880, 0.8), 0.14)
add(F("zoom", 170), whoosh(0.5, 300, 900, 0.5), 0.06); add(F("zoom", 196), whoosh(0.3, 400, 1200), 0.05)
d = st("digits"); add(d, bed(7.2, 500, 0.5), 0.35)
for k in range(5): add(F("digits", 140 + 8 * k), pop(600 + 80 * k, 0.1), 0.10)
write(sys.argv[2])

