"""SFX cue sheet for bt chapter 6 «ЗА ЧТО ПЛАТИТЬ» (Builder B, finale; soft, low-passed; mix_audio.py keeps it ≥ 18 dB under the voice).
No hit at the end: the film closes on the music's natural ending."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("bt_c6"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
F0 = 14569 / 30
def w(film): return film - F0
def breath_swell(dur=1.6, fc=700):
    n = int(SR * dur); t = np.linspace(0, 1, n); y = lp(lp(rng.standard_normal(n), fc), fc)
    return y / (np.abs(y).max() + 1e-9) * np.sin(np.pi * np.minimum(1, t * 1.3)) ** 2
add(0.0, bed(1.2, 300, 0.5), 0.35)
e = st("earthTotal"); add(e, bed(8.0, 220, 0.5), 0.35)
for k in range(6): add(e + 0.3 + k * 1.2, breath_swell(1.4, 500), 0.12)
add(w(492.2), pop(600, 0.14), 0.2)
add(st("russia"), bed(4.4, 400, 0.5), 0.35); add(w(496.5), pop(560, 0.14), 0.2)
add(st("paradox"), bed(2.4, 180, 0.8), 0.4); add(w(499.9), thump(90, 0.25), 0.16)
add(st("jetTons"), bed(5.2, 160, 0.9), 0.5); add(w(504.6), thump(100, 0.2), 0.14)
add(st("seat"), bed(4.6, 200, 0.6), 0.4); add(w(508.0), breath_swell(2.0, 400), 0.25)
r = st("receipts"); add(r, bed(8.5, 300, 0.3), 0.25)
for k in range(28): add(w(511.8) + k * 0.1, tick(1200, 0.02), 0.06)               # printer, Миша's long receipt
for k in range(26): add(w(516.1) + k * 0.1, tick(1300, 0.02), 0.06)
add(w(514.75), pop(600, 0.12), 0.18); add(w(518.9), pop(520, 0.12), 0.18)
mb = st("moveBurn"); add(mb, bed(6.0, 500, 0.5), 0.3); add(mb, hum(6.0, 70), 0.15)
for k in range(9): add(mb + 0.3 + k * 0.6, breath_swell(0.5, 800), 0.14)
add(st("family"), bed(7.0, 600, 0.4), 0.3)
for k in range(6): add(w(528.6) + k * 0.133, pop(800 + 30 * k, 0.06), 0.08)
add(st("sprout"), bed(5.4, 800, 0.5), 0.4)
rq = st("realQuestion"); add(rq, bed(6.5, 400, 0.6), 0.4)
for k in range(3): add(rq + 0.4 + k * 2.1, breath_swell(1.8, 550), 0.25)
add(st("elsewhere"), bed(2.7, 400, 0.3), 0.25); add(w(545.6), whoosh(0.3, 500, 1500), 0.08)
rb = st("realBill"); add(rb, hum(3.8, 60), 0.2)
for t0 in (547.28, 548.98, 550.10): add(w(t0) + 0.07, pop(520, 0.1), 0.12)
t = st("tear"); add(w(551.9), crackle(0.6, 260), 0.2); add(w(552.0), whoosh(0.7, 300, 1200), 0.08)   # paper tears
rd = st("ride"); add(rd, bed(4.6, 700, 0.5), 0.35)
for k in range(3): add(rd + 0.6 + k * 2.0, breath_swell(1.8, 600), 0.3)       # slow deep breaths
add(w(557.3), thump(110, 0.2), 0.18)
add(st("ask"), bed(5.8, 700, 0.5), 0.35); add(w(562.55), pop(700, 0.1), 0.14); add(w(563.45), pop(600, 0.1), 0.14)
add(w(564.75), pop(520, 0.1), 0.14)
write(sys.argv[2])
