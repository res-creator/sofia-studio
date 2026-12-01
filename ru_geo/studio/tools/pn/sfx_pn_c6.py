"""SFX cue sheet for pn_c6 «ДЕСЯТЬ НАД ВСЕМИ» (builder B): orbit beds (low airy), cabin hum on the armrest joke, soft chips and thumps."""
import sys
from sfx_common import *  # noqa
FROM = 13013 / 30; F = lambda t: t - FROM
S = shots("pn_c6"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
for n in ["iss", "russians", "commander", "orbit", "sunrise", "terminator"]: add(st(n), bed(ln(n), 220, 0.7), 0.3)
add(st("armrest"), hum(ln("armrest"), 110), 0.25)
add(F(437.0), num(), 0.12); add(F(438.45), chip(820), 0.07); add(F(441.3), chip(700), 0.07)
for i in range(12): add(F(445.5) + i * 0.05, tick(3000 + 60 * i, 0.01), 0.02)
add(F(445.5), num(), 0.11); add(F(449.7), chip(640), 0.06)
add(F(452.4), num(), 0.11)
for t in [453.95, 455.05, 456.25, 457.9, 462.7, 466.4]: add(F(t), chip(760), 0.07)
for i in range(12): add(F(463.6) + i * 0.2, tick(2200, 0.02), 0.03)
add(F(465.4), num(), 0.1); add(F(470.6), num(), 0.11); add(F(473.65), num(), 0.1)
for i in range(16): add(F(473.7) + i * 1.6 / 30, tick(1800 + 40 * i, 0.02), 0.03)
add(F(477.7), chip(600), 0.06); add(st("line"), whoosh(0.6, 2000, 300, 0.5), 0.07); add(st("line"), bed(ln("line"), 260, 0.6), 0.25)
add(F(480.35), chip(820), 0.07); add(F(483.2), chip(520), 0.07); add(F(485.6), chip(600), 0.06)
add(S["6.10"][1] - 0.8, riser(1.6), 0.10); add(S["6.10"][1] - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
