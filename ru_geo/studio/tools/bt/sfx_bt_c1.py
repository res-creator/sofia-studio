"""SFX cue sheet for bt chapter 1 «ВЫДОХ ЧЕЛОВЕЧЕСТВА» (copy of sfx_bt_c0.py's approach; soft, low-passed; level set by mix_audio.py).
Usage: sfx_bt_c1.py <dur_s> <out.wav>. Breath swells on exhales, city hush on crowds, ticks/pops on numbers, one hit under the flash."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("bt_c1"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def breath_swell(dur=1.6, fc=700):
    n = int(SR * dur); t = np.linspace(0, 1, n); y = lp(lp(rng.standard_normal(n), fc), fc)
    return y / (np.abs(y).max() + 1e-9) * np.sin(np.pi * np.minimum(1, t * 1.3)) ** 2
add(0.0, bed(1.1, 500, 0.5), 0.4)
s = st("scale"); add(s, bed(7.9, 300, 0.4), 0.3); add(s + 0.0, breath_swell(1.6, 700), 0.35)        # the exhale drifts onto the pan
add(s + 93 / 30, pop(650, 0.12), 0.2)                                                                # ≈ 30–40 мг
add(s + 196 / 30, tick(2200, 0.02), 0.14); add(s + 208 / 30, tick(2000, 0.02), 0.14)                 # rice grains land
add(s + 218 / 30, tick(1300, 0.04), 0.1)                                                             # beam levels
c = st("count"); add(c, bed(3.8, 600, 0.6), 0.45)
for k in range(10): add(c + (43 + k * 4) / 30, tick(1800, 0.02), 0.06)                                # counter rolls
add(st("sleep"), breath_swell(1.3, 500), 0.35)
add(st("mankind"), bed(2.5, 650, 0.7), 0.5)
add(st("lab"), bed(3.0, 400, 0.3), 0.3); add(st("lab") + 1.2, tick(2400, 0.02), 0.08)
add(st("ages"), bed(2.2, 350, 0.3), 0.3)
w = st("water"); add(w, bed(5.8, 900, 0.4), 0.3); add(w + 1.0, bed(2.0, 1500, 0.6), 0.18)            # pouring water hush
for k in range(3): add(w + 2.3 + k * 0.15, pop(1100 + 150 * k, 0.06), 0.08)                          # tagged atoms appear
tr = st("tracer"); add(tr, bed(5.5, 250, 0.4), 0.3)
for k in range(6): add(tr + 0.6 + k * 0.8, pop(900 - 60 * k, 0.07), 0.07)
add(tr + 3.5, breath_swell(1.2, 700), 0.18)
d = st("difference"); add(d, bed(4.6, 300, 0.4), 0.3); add(d + 94 / 30, pop(600, 0.12), 0.18)
e = st("earth"); add(e, bed(7.4, 220, 0.5), 0.35)
for k in range(6): add(e + 0.3 + k * 1.15, breath_swell(1.4, 500), 0.1 + 0.02 * k)                    # the planet breathes, more each year
for k in range(8): add(e + (188 + k * 3) / 30, tick(1600, 0.02), 0.06)                               # year rolls 1985 → 2015
add(e + 137 / 30, pop(600, 0.12), 0.2)
tb = st("twoBillion"); add(tb, bed(3.6, 600, 0.6), 0.45); add(tb + 10 / 30, pop(650, 0.12), 0.2)
pp = st("perPerson"); add(pp + 74 / 30, pop(700, 0.1), 0.18)
mu = st("moreOfUs"); add(mu, bed(5.3, 400, 0.3), 0.3); add(mu + 18 / 30, pop(620, 0.12), 0.2)
co = st("country"); add(co, bed(4.3, 160, 0.8), 0.45)                                                # low rumble at the chimneys
r = st("rank"); add(r, bed(10.5, 250, 0.4), 0.25)
for k in range(4): add(r + max(0, (-16 + 8 * k)) / 30 + 0.1, pop(500 + 60 * k, 0.08), 0.1)
add(r + 180 / 30, whoosh(0.4, 300, 900), 0.08); add(r + 186 / 30, pop(700, 0.12), 0.2)                # breath row slides in, № 4
nd = st("notDegrees"); add(nd, bed(3.6, 650, 0.7), 0.45)
wp = st("whoPays"); add(wp, bed(4.8, 500, 0.6), 0.4); add(wp + 4 / 30, whoosh(0.6, 300, 900, 0.5), 0.08)
add(st("whoPays") + 144 / 30 - 0.8, riser(1.6), 0.12); add(st("whoPays") + 144 / 30 - 0.03, hit(0.9), 0.22)  # flash into ch.2 card
write(sys.argv[2])
