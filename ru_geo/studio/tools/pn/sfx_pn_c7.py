"""SFX cue sheet for pn_c7 «ВЫ В ЭТОМ КАДРЕ» (builder B). NO SFX in the music pause 547.27–559.81 (7.10 hands): only music there.
The stop clock starts ticking again on «устарел»; the freeze returns in the recap; the film ends on frame 17554 (no flash at the end)."""
import sys
from sfx_common import *  # noqa
FROM = 14684 / 30; F = lambda t: t - FROM
S = shots("pn_c7"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
add(st("cake"), bed(ln("cake"), 300, 0.5), 0.25); add(F(493.45), num(), 0.12)
add(F(497.9), num(), 0.1)
for i in range(int((503.8 - 501.3) / 0.5)): add(F(501.3) + i * 0.5, tick(1800, 0.02), 0.05)
add(F(501.2), chip(820), 0.07)
add(F(506.8), num(), 0.11); add(F(511.2), chip(700), 0.06)
for t, fq in [(515.45, 820), (516.85, 760), (517.55, 700), (519.75, 640)]: add(F(t), chip(fq), 0.07)
add(F(521.5), chip(600), 0.06); add(F(526.85), num(), 0.11); add(F(529.45), whoosh(0.4, 400, 1600, 0.5), 0.05); add(F(530.7), num(), 0.1)
add(st("lux"), bed(ln("lux"), 350, 0.5), 0.25); add(F(534.1), chip(700), 0.06)
add(F(539.3), chip(760), 0.05); add(F(541.55), chip(640), 0.05)
# 7.10 hands + music pause: silence on the SFX bus
r = st("recap"); add(r + 0.1, bed(1.5, 250, 0.5), 0.25); add(r + 1.5, bed(1.5, 220, 0.6), 0.25)
add(r + 91 / 30, whoosh(0.35, 2500, 300, 0.5), 0.08); add(r + 97 / 30, thump(60, 0.5), 0.12)
y = st("you"); add(y, hum(ln("you"), 90), 0.18); add(F(568.55), chip(700), 0.06)
for t, fq in [(575.0, 600), (576.7, 520), (577.45, 760), (578.35, 640), (579.45, 820), (580.7, 880), (582.1, 700)]: add(F(t), chip(fq), 0.07)
write(sys.argv[2])
