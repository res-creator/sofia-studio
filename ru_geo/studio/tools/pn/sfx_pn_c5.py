"""SFX cue sheet for pn_c5 «САМЫЕ ТИХИЕ ЦИФРЫ» (builder B): very quiet — hospital hum beds, soft chips, low thumps; flash riser/hit at the end."""
import sys
from sfx_common import *  # noqa
FROM = 11940 / 30; F = lambda t: t - FROM
S = shots("pn_c5"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
add(st("corridor"), hum(ln("corridor"), 100), 0.22); add(st("drip"), hum(ln("drip"), 120), 0.2); add(st("calc"), bed(ln("calc"), 300, 0.5), 0.3)
add(st("split"), hum(ln("split"), 100), 0.2)
add(F(400.8), chip(600), 0.06); add(F(404.0), chip(700), 0.06); add(F(405.35), num(), 0.12)
add(F(410.7), chip(720), 0.07); add(F(412.0), chip(780), 0.07)
add(F(417.2), chip(640), 0.06); add(F(419.2), num(), 0.11); add(F(422.2), pop(420, 0.08), 0.07)
add(F(424.15), chip(520), 0.07); add(F(428.1), whoosh(0.4, 400, 1600, 0.5), 0.06); add(F(428.45), chip(760), 0.07)
add(S["5.05"][1] - 0.8, riser(1.6), 0.10); add(S["5.05"][1] - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
