"""SFX cue sheet for bt chapter 2 «КУРЬЕР ПЛАТИТ БОЛЬШЕ» (soft, low-passed; level set by mix_audio.py ≥ 18 dB under the voice).
Usage: sfx_bt_c2.py <dur_s> <out.wav>. Миша's breathing follows his puffs (fast uphill, silent while holding, one big release)."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("bt_c2"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def breath_swell(dur=1.6, fc=700):
    n = int(SR * dur); t = np.linspace(0, 1, n); y = lp(lp(rng.standard_normal(n), fc), fc)
    return y / (np.abs(y).max() + 1e-9) * np.sin(np.pi * np.minimum(1, t * 1.3)) ** 2
add(0.0, bed(1.1, 450, 0.5), 0.4)
m = st("misha"); add(m, bed(6.1, 450, 0.5), 0.35)
for k in range(7): add(m + 0.1 + k * 0.9, breath_swell(0.6, 750), 0.14)
for k in range(30): add(m + k * 0.2, tick(700, 0.02), 0.04)                                          # chain
add(m + 25 / 30, pop(700, 0.1), 0.15)
add(st("office"), bed(3.1, 400, 0.3), 0.3); add(st("office") + 1.0, whoosh(0.5, 300, 900, 0.5), 0.06)  # paper rustle
s = st("stack"); add(s, bed(4.4, 300, 0.4), 0.3)
for k in range(8): add(s + k * 0.12, tick(1400, 0.02), 0.07)                                         # pages pile up
add(s + 57 / 30, pop(650, 0.12), 0.2)
add(st("why"), bed(3.5, 600, 0.5), 0.4); add(st("why") + 10 / 30, thump(90, 0.2), 0.12)
c = st("cells"); add(c, bed(3.6, 200, 0.6), 0.35); add(c + 78 / 30, bed(1.4, 140, 0.9), 0.3)          # the warm «stove» hum
l = st("lungs"); add(l, breath_swell(1.2, 700), 0.3); add(l + 1.2, breath_swell(1.1, 700), 0.3)
add(st("pedal"), bed(2.2, 600, 0.5), 0.4)
u = st("uphill"); add(u, bed(8.0, 450, 0.5), 0.35)
t = 0.0; per = 0.45
while t < 5.8: add(u + t, breath_swell(0.38, 850), 0.18); t += per; per *= 0.97                      # panting uphill
add(u + 5.85, thump(110, 0.12), 0.08)                                                               # holds the breath: silence
w = st("waiting"); add(w, bed(5.3, 300, 0.3), 0.25)
for k in range(26): add(w + 0.1 + k * 0.2, tick(2300, 0.015), 0.08)                                  # watch ticking
b = st("burst"); add(b + 0.25, breath_swell(2.2, 600), 0.45)
for k in range(8): add(b + 1.0 + k * 0.38, breath_swell(0.36, 800), 0.16)
sb = st("subscribe"); add(sb, bed(6.7, 250, 0.7), 0.4)                                               # under water
for k in range(6): add(sb + 0.4 + k * 0.9, pop(400 + 50 * k, 0.07), 0.06)                            # bubbles
add(sb + 75 / 30, tick(1800, 0.03), 0.15); add(sb + 168 / 30, thump(80, 0.25), 0.25)                 # click, 0 ₽ stamp
sl = st("sleep"); add(sl, bed(4.2, 250, 0.3), 0.25)
for k in range(2): add(sl + 0.3 + k * 3.0, breath_swell(2.2, 450), 0.18)
n = st("night"); add(n, breath_swell(2.4, 450), 0.18); add(n + 37 / 30, pop(600, 0.12), 0.18)
ba = st("balance"); add(ba + 25 / 30, pop(700, 0.1), 0.15); add(ba + 80 / 30, thump(100, 0.2), 0.15)
mr = st("marathon"); add(mr, bed(2.7, 700, 0.7), 0.45); add(mr + 54 / 30, pop(620, 0.12), 0.18)
sd = st("stadium"); add(sd, bed(7.3, 650, 0.9), 0.55); add(sd + 130 / 30, pop(600, 0.12), 0.2)
add(sd + 5.9, bed(1.5, 900, 1.0), 0.45)                                                              # «Гол!» crowd swell (low-passed hush)
ln = st("liner"); add(ln, bed(6.0, 160, 0.9), 0.5); add(ln + 152 / 30, pop(550, 0.12), 0.2)
add(st("fromOil"), bed(4.9, 180, 0.8), 0.45)
at_ = st("athletes"); add(at_, bed(4.5, 500, 0.4), 0.3)
for k in range(9): add(at_ + 0.2 + k * 0.5, breath_swell(0.4, 800), 0.12)
add(st("sofa"), bed(2.4, 300, 0.3), 0.25)
r = st("rubles"); add(r + 34 / 30, tick(2200, 0.03), 0.12); add(r + 52 / 30, pop(800, 0.08), 0.15)  # coin lands
add(r + 116 / 30 - 0.8, riser(1.6), 0.12); add(r + 116 / 30 - 0.03, hit(0.9), 0.22)                  # flash into ch.3 card
write(sys.argv[2])
