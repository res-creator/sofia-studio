"""SFX cue sheet for pn_c4 «РАБОЧИЙ ПОЛДЕНЬ» (builder B). Same palette as sfx_pn_c0.py: soft chips, low thumps under big numbers, beds;
level vs voice set by mix_audio.py (≥ 18 dB under it). Cue times are FILM seconds (words.json) → chapter-local via F()."""
import sys
from sfx_common import *  # noqa
FROM = 9176 / 30; F = lambda t: t - FROM
S = shots("pn_c4"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
for n, fc in [("works", 600), ("lagos", 500), ("moscow", 450), ("shanghai", 400), ("farmer", 500), ("vendor", 700), ("build", 500), ("field", 500), ("class", 600),
              ("india", 700), ("lessons", 500), ("bell", 650), ("outschool", 350), ("growth", 700), ("sahara", 350)]:
    add(st(n), bed(ln(n), fc, 0.5), 0.3)
add(st("works") + 22 / 30, whoosh(0.25, 500, 1500, 0.4), 0.04); add(st("works") + 45 / 30, whoosh(0.25, 500, 1500, 0.4), 0.04)
for t in [309.0, 312.0]: add(F(t), whoosh(0.5, 300, 1400, 0.5), 0.06)
add(F(312.5), num(), 0.12); add(F(313.62), chip(760), 0.07); add(F(314.8), chip(820), 0.07); add(F(316.7), chip(700), 0.06)
for t, fq in [(319.55, 700), (323.0, 640), (325.1, 760), (329.6, 520), (331.5, 600), (337.4, 700)]: add(F(t), chip(fq), 0.07)
add(F(339.95), num(), 0.12)
for t in [343.95, 344.85, 345.75]: add(F(t), chip(780), 0.07); add(F(t + 0.55), tick(1400, 0.03), 0.05)
add(F(358.75), num(), 0.12); add(F(355.6), whoosh(0.4, 400, 1600, 0.5), 0.05); add(F(361.8), chip(700), 0.07)
add(F(368.8), num(), 0.11); add(F(371.0), tick(1600, 0.03), 0.05); add(F(372.4), num(), 0.11)
add(F(374.6), num(), 0.11); add(F(376.6), whoosh(0.5, 300, 1800, 0.5), 0.06)
add(F(380.95), num(), 0.12)
for i in range(7): add(F(386.0) + i * 5 / 30, pop(500 + 50 * i, 0.06), 0.05)
add(F(388.3), chip(820), 0.07)
add(S["4.21"][1] - 0.8, riser(1.6), 0.10); add(S["4.21"][1] - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
