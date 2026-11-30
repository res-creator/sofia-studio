"""SFX cue sheet for bt chapter 3 «НАШ РАСЧЁТ» (soft, low-passed; level set by mix_audio.py ≥ 18 dB under the voice).
Usage: sfx_bt_c3.py <dur_s> <out.wav>. Fossil shots = low rumble; every number = one soft pop; coins = ticks."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("bt_c3"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def breath_swell(dur=1.6, fc=700):
    n = int(SR * dur); t = np.linspace(0, 1, n); y = lp(lp(rng.standard_normal(n), fc), fc)
    return y / (np.abs(y).max() + 1e-9) * np.sin(np.pi * np.minimum(1, t * 1.3)) ** 2
add(0.0, bed(1.2, 200, 0.6), 0.35)
for n in ("price", "plants", "permits"): add(st(n), bed(S[[k for k, v in S.items() if v[2] == n][0]][1] - st(n), 160, 0.9), 0.45)   # plant rumble
add(st("permits") + 13 / 30, whoosh(0.5, 300, 900, 0.5), 0.07)
c = st("cube"); add(c, bed(6.6, 400, 0.4), 0.3); add(c, whoosh(0.8, 200, 600, 0.5), 0.06)
add(c + 143 / 30, pop(650, 0.12), 0.2); add(c + 147 / 30, tick(1600, 0.03), 0.1)                     # tag drops and swings
a = st("average"); add(a, bed(6.3, 800, 0.4), 0.35); add(a + 112 / 30, pop(620, 0.12), 0.2)
cv = st("convert"); add(cv, bed(6.4, 500, 0.3), 0.25)
for k in range(10): add(cv + 0.2 + k * 0.55, tick(2400, 0.02), 0.06)                                  # coins
add(cv + 44 / 30, pop(650, 0.12), 0.18); add(cv + 135 / 30, whoosh(0.5, 300, 900, 0.5), 0.07); add(cv + 137 / 30, pop(600, 0.12), 0.2)
ti = st("twoInvoices"); add(ti, bed(7.4, 300, 0.4), 0.3); add(ti + 66 / 30, thump(110, 0.15), 0.15); add(ti + 176 / 30, thump(110, 0.15), 0.15)
add(st("pedalsMore"), bed(3.5, 600, 0.5), 0.4); add(st("pedalsMore") + 80 / 30, pop(700, 0.1), 0.14)
cc = st("coinClock")
for k in range(16): add(cc + 0.9 + k * 0.125, tick(2000, 0.015), 0.07)                               # clock sweeps 4 hours
add(cc + 84 / 30, pop(650, 0.12), 0.18)
kp = st("kopecks"); add(kp, bed(3.9, 300, 0.3), 0.25); add(kp + 77 / 30, tick(2600, 0.03), 0.12); add(kp + 80 / 30, pop(800, 0.08), 0.14)
ru = st("russia"); add(ru, bed(3.8, 500, 0.6), 0.4); add(ru + 62 / 30, pop(600, 0.12), 0.2)
sh = st("share"); add(sh + 26 / 30, pop(700, 0.12), 0.18)
add(st("canCount"), bed(6.4, 900, 0.3), 0.25)
for k in range(10): add(st("canCount") + 0.5 + k * 0.5, tick(1700, 0.015), 0.04)                      # pen scratches
add(st("caveat"), bed(4.9, 300, 0.3), 0.25); add(st("caveat") + 20 / 30, thump(100, 0.2), 0.1)
e = st("earthNot"); add(e, bed(3.5, 220, 0.5), 0.35)
for k in range(3): add(e + 0.2 + k * 1.1, breath_swell(1.3, 500), 0.12)
w = st("why"); add(w, bed(3.0, 900, 0.5), 0.35); add(w + 2 / 30, thump(90, 0.25), 0.15)
add(w + 91 / 30 - 0.8, riser(1.6), 0.12); add(w + 91 / 30 - 0.03, hit(0.9), 0.22)                    # flash into ch.4 card
write(sys.argv[2])
