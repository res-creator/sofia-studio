"""SFX for nd ch.3 «ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ» (builder A; soft, sparse; level set by mix_audio.py). Usage: sfx_nd_c3.py <dur_s> <out.wav>"""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("nd_c3"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
T = lambda t: t - 6698 / 30
def chip(f=700): return pop(f, 0.08)
def paper(dur=0.35): return whoosh(dur, 1200, 3000, 0.4)
add(st("card"), hit(0.9), 0.12)
add(T(225.74), thump(90, 0.3), 0.10)
d = st("dice"); add(d, bed(ln("dice"), 300, 0.5), 0.25)
for i, tt in enumerate([0.15, 0.45, 0.7, 0.95, 1.2]): add(d + tt, tick(1200 - 80 * i, 0.03), 0.06)
add(T(229.84), whoosh(0.4, 300, 1000, 0.5), 0.05)
add(st("lens"), bed(ln("lens"), 300, 0.6), 0.3)
add(T(243.32), chip(560), 0.08); add(T(244.58), chip(660), 0.08)
add(st("pen"), bed(ln("pen"), 300, 0.5), 0.25); add(st("pen") + 0.3, paper(0.6), 0.05)
add(st("paper"), paper(0.4), 0.07); add(T(249.96), chip(600), 0.07); add(T(251.84), paper(0.25), 0.08); add(T(252.54), paper(0.4), 0.06); add(T(253.68), chip(700), 0.07)
add(T(255.78), thump(90, 0.3), 0.09); add(T(258.0) + 0.3, whoosh(0.5, 800, 300, 0.5), 0.05)
add(st("usa"), bed(ln("usa"), 400, 0.6), 0.3); add(T(260.58) + 0.15, thump(100, 0.25), 0.10)
add(T(268.62), chip(500), 0.06); add(T(271.46), chip(420), 0.07)
add(st("quote"), bed(ln("quote"), 350, 0.5), 0.3); add(T(273.42), paper(0.4), 0.07)
add(st("less"), bed(ln("less"), 350, 0.5), 0.25)
p = st("papers"); add(p, bed(ln("papers") + ln("tail"), 400, 0.5), 0.3); add(T(283.3), chip(500), 0.06)
t = st("tail"); add(t + ln("tail") - 0.8, riser(0.9), 0.08)
write(sys.argv[2])
