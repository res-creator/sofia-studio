"""SFX cue sheet for io_c8 «24:00 · СЕТЬ ВЕРНУЛАСЬ» (builder B, film end). Usage: sfx_io_c8.py <dur_s> <out.wav>. The phone buzz is a soft
low hum + a run of ticks as the notifications pour in; THE RULE: three snaps; the green row: four oks; the finale: a warm thump under the
wallet glow, nothing after 630.8 s (the film ends at 631.37; mix_audio fades the last 0.6 s)."""
import sys
from sfx_common import *  # noqa
FROM = 17429 / 30; F = lambda t: t - FROM
S = shots("io_c8"); sh = lambda n: S[[k for k, v in S.items() if v[2] == n][0]]; st = lambda n: sh(n)[0]; ln = lambda n: sh(n)[1] - sh(n)[0]
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
def snap(): return twang(1100, 0.35)
def ok(): return pop(1300, 0.06)
add(F(582.85), chip(760), 0.05)
for i in range(16): add(F(583.3) + i * 0.15, tick(2200 + 40 * (i % 5), 0.015), 0.025)
add(F(583.9), hum(2.8, 140), 0.12); add(F(585.6), num(), 0.12)
add(st("first"), bed(ln("first"), 300, 0.5), 0.2)
for t in (589.55, 590.45): add(F(t), chip(720), 0.05); add(F(t) + 6 / 30, ok(), 0.06)
add(F(591.15), chip(600), 0.05)
for a, b in [(595.1, 596.45), (597.0, 598.35), (598.9, 600.15)]: add(F(a), chip(680), 0.05); add(F(b), snap(), 0.08)
add(st("justworks"), bed(ln("justworks"), 500, 0.4), 0.2); add(F(600.85), chip(640), 0.05)
for t in (604.0, 604.7, 605.65, 606.6): add(F(t), chip(760), 0.05); add(F(t) + 6 / 30, ok(), 0.06)
add(st("envelope"), bed(ln("envelope"), 500, 0.4), 0.18); add(F(609.9), chip(620), 0.05); add(F(612.6), chip(720), 0.05)
add(st("paper"), bed(ln("paper"), 600, 0.4), 0.18)
add(st("recall"), bed(ln("recall"), 400, 0.4), 0.18); add(F(618.95), chip(680), 0.05); add(F(620.85), chip(600), 0.05)
add(F(622.7), chip(640), 0.05); add(F(624.2), num(), 0.12); add(F(624.2), pop(500, 0.12), 0.05); add(F(625.95), chip(700), 0.05); add(F(627.8), chip(760), 0.05)
write(sys.argv[2])
