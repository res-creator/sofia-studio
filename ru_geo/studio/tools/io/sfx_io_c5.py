"""SFX cue sheet for io_c5 «14:00 · ОБЛАКО УПАЛО» (builder B). Usage: sfx_io_c5.py <dur_s> <out.wav>. Soft and sparse (mix_audio.py keeps the bus
≥ 18 dB under the voice). Sounds as sfx_io_c0.py: chip (tag lands), snap (a line breaks / ✕), ok (green ✓), num (under a big number), hum, bed.
Short MUSIC PAUSE 402.21–405.36 (5.12): only a bed. The riser/hit sits under the П2 flash at the end."""
import sys
from sfx_common import *  # noqa
FROM = 10482 / 30; F = lambda t: t - FROM
S = shots("io_c5"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
def snap(): return twang(1100, 0.35)
def ok(): return pop(1300, 0.06)
add(st("mail"), bed(ln("mail"), 400, 0.4), 0.2)
for t, fq in [(350.3, 620), (351.1, 700), (352.05, 780)]: add(F(t), chip(fq), 0.06)
add(F(352.85), whoosh(0.4, 2200, 300, 0.5), 0.05)
add(st("dc"), hum(ln("dc"), 90), 0.25); add(F(356.25), chip(560), 0.07)
c = st("cloud")
for i in range(8): add(c + i * 0.4, tick(2400, 0.015), 0.02)
add(F(360.1), snap(), 0.08); add(F(360.1), thump(55, 0.4), 0.07)
b = st("bedlink"); add(b, hum(ln("bedlink"), 90), 0.1)
for t in (364.05, 366.65): add(F(t), chip(600), 0.06)
add(F(368.1), snap(), 0.09); add(F(368.9), chip(480), 0.06)
add(st("hours"), bed(ln("hours"), 300, 0.5), 0.25); add(F(371.9), num(), 0.12)
for t in (373.98, 374.9, 375.7): add(F(t), chip(720), 0.06); add(F(t) + 10 / 30, snap(), 0.05)
add(st("bed"), bed(ln("bed"), 250, 0.5), 0.22)
for t in (378.25, 379.95, 381.9): add(F(t), chip(560), 0.05)
add(F(385.7), ok(), 0.07); add(F(386.7), snap(), 0.07); add(F(389.0), whoosh(0.9, 300, 900, 0.5), 0.06); add(F(389.95), clank(0.5), 0.05)
add(st("chalk"), bed(ln("chalk"), 500, 0.4), 0.2); add(F(393.8), chip(760), 0.06); add(F(394.6), ok(), 0.06)
for t in (396.8, 397.9): add(F(t), snap(), 0.06)
add(st("tower"), bed(ln("tower"), 600, 0.4), 0.22); add(F(399.1), chip(820), 0.05)
r = st("radiohold"); add(r, bed(ln("radiohold"), 260, 0.5), 0.25)
e = S[[k for k, v in S.items() if v[2] == "radiohold"][0]][1]; add(e - 0.8, riser(1.6), 0.10); add(e - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
