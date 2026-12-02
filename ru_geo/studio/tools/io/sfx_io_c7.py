"""SFX cue sheet for io_c7 «22:00 · ЦЕНА ОДНИХ СУТОК» (builder B). Usage: sfx_io_c7.py <dur_s> <out.wav>. A thump under each big number,
chips on tags, a soft whoosh when the 150 млрд block slides to «завтра», snaps on the lost things. Riser/hit under the П2 flash at the end."""
import sys
from sfx_common import *  # noqa
FROM = 15066 / 30; F = lambda t: t - FROM
S = shots("io_c7"); sh = lambda n: S[[k for k, v in S.items() if v[2] == n][0]]; st = lambda n: sh(n)[0]; ln = lambda n: sh(n)[1] - sh(n)[0]
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
def snap(): return twang(1100, 0.35)
add(st("dusk"), bed(ln("dusk"), 350, 0.5), 0.22)
add(st("estimate"), bed(ln("estimate"), 500, 0.4), 0.18); add(F(505.6), whoosh(0.4, 400, 1600, 0.5), 0.05); add(F(509.7), chip(640), 0.05)
add(F(514.6), num(), 0.12); add(F(514.6), pop(500, 0.1), 0.05); add(F(516.45), chip(560), 0.05)
add(st("old"), bed(ln("old"), 260, 0.5), 0.2); add(F(522.6), chip(700), 0.05)
add(F(527.6), chip(520), 0.05); add(F(528.1), tick(1800, 0.02), 0.04); add(F(529.8), thump(70, 0.3), 0.08)
add(st("gdp"), bed(ln("gdp"), 300, 0.6), 0.25); add(F(536.2), num(), 0.12)
add(st("city"), bed(ln("city"), 350, 0.6), 0.25); add(F(543.6), num(), 0.12)
add(F(548.85), num(), 0.1); add(F(552.8), pop(1100, 0.06), 0.05); add(F(555.4), chip(640), 0.05); add(F(556.5), whoosh(0.6, 400, 1400, 0.5), 0.06)
add(st("cash"), bed(ln("cash"), 600, 0.4), 0.18); add(F(559.8), num(), 0.12); add(F(561.6), chip(720), 0.05)
for t in (566.85, 567.7, 568.6): add(F(t) + 4 / 30, snap(), 0.06)
add(st("courier"), bed(ln("courier"), 700, 0.5), 0.22); add(F(572.2), chip(600), 0.05); add(F(574.05), chip(760), 0.05)
add(F(577.3), snap(), 0.07); add(F(577.3), thump(55, 0.4), 0.06)
e = sh("shift")[1]; add(e - 0.8, riser(1.6), 0.10); add(e - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
