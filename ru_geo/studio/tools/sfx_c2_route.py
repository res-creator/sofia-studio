"""SFX cue sheet for chapter 2 «ТРАССА» (synthesized, ×0.4 via SFX_GAIN, low-passed). Usage: sfx_c2_route.py <dur_s> <out.wav>
Map shots: soft data hum + whoosh on every camera move, gate pops; acid/micro: underwater bed (warmer), soft pops; sieve: gentle
sand hiss; stopwatch: real ticking that stops on «запомните»; dice: felt rolls and two settles; finish: crowd bed + warm swell."""
import sys, numpy as np
from sfx_c_common import *  # noqa
S = shots("c2_route"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
en = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][1]
dur = lambda n: en(n) - st(n)
F0 = 3648 / 30
ft = lambda t: t - F0
add(0.0, hit(1.0), 0.5); add(0.05, whoosh(0.5, 2500, 300, 0.2), 0.4)
for n in ["mapStart", "mapSieve", "mapFork", "mapCounts", "mapUnknown"]:
    add(st(n), hum(dur(n), 82) * 0.4 + bed(dur(n), 900, 0.4), 0.35); add(st(n), whoosh(min(1.4, dur(n)), 200, 1400, 0.5), 0.45)
add(st("mapStart") + 0.5, pop(800), 0.45)
add(st("phStrip"), bed(dur("phStrip"), 300, 0.5), 0.8); add(st("phStrip") + 0.1, whoosh(0.4, 1200, 300, 0.4), 0.4)
for k in range(4): add(st("phStrip") + 0.5 + k * 0.17, pop(500 + 80 * k, 0.12), 0.3)
add(ft(126.3), thump(65, 0.4), 0.45)
add(st("acid"), bed(dur("acid"), 200, 0.7), 1.0)
for k in range(9): add(st("acid") + 0.4 + k * 0.28, pop(320 + 30 * (k % 3), 0.16), 0.25)
add(st("mapSieve") + 0.7, pop(1000), 0.4)
add(st("sift"), lp(hp(rng.standard_normal(int(SR * dur("sift"))), 1500), 6000) * 0.25 * np.sin(np.linspace(0, np.pi, int(SR * dur("sift")))), 1.0)
add(st("mucus"), bed(dur("mucus"), 180, 0.75), 1.0); add(st("mucus"), whoosh(1.0, 200, 900), 0.35)
add(ft(134.6), pop(500, 0.14), 0.45); add(ft(137.2), pop(1200), 0.5); add(ft(137.3), whoosh(0.5, 400, 2600), 0.3)
add(ft(142.0), pop(900), 0.4); add(ft(142.2), pop(1100), 0.4)
add(st("hairpin"), bed(dur("hairpin"), 700, 0.35), 1.0)
for k in range(4): add(st("hairpin") + 0.35 + k * 0.27, pop(1300, 0.06), 0.3)
add(ft(148.0), pop(900), 0.45); add(ft(152.8), pop(1100), 0.45)
t0 = st("sources")
for k in range(9): add(t0 + k * 0.066, tick(1500 + 400 * (k % 3), 0.02), 0.2, pan=0.5 * np.sin(k))   # editor r2: LEDs settle at 0.3/0.6 s
add(t0 + 0.33, pop(900, 0.08), 0.3); add(t0 + 0.6, pop(1100, 0.08), 0.3)
add(st("tent"), bed(dur("tent") + 0.5, 500, 0.3), 1.0)
add(st("shelter"), bed(dur("shelter"), 200, 0.55), 1.0); add(ft(160.9), pop(800), 0.4)
# stopwatch: ticks until the freeze
sw0 = st("stopwatch"); frz = ft(167.4)
t = sw0 + 0.1
while t < frz: add(t, tick(3400, 0.015), 0.4); t += 0.125 if t < ft(166.2) else 0.06
add(ft(166.2), whoosh(0.9, 300, 2400, 0.5), 0.45); add(frz, clank(0.8), 0.45); add(frz, thump(70, 0.3), 0.4)
add(sw0, hum(dur("stopwatch"), 60) * 0.3, 0.6)
add(st("goshaTube"), bed(dur("goshaTube"), 200, 0.65), 1.0); add(ft(172.0), pop(950), 0.5)
for k in range(3): add(ft(175.6) + k * 0.7, pop(1100 + 150 * k), 0.4)
# dice
add(st("dice"), bed(dur("dice"), 900, 0.2), 1.0)   # editor r2: the dice shot became a drone view of the race: distant crowd only
add(ft(178.3), pop(900, 0.08), 0.3); add(ft(179.9), pop(1150, 0.08), 0.3)
add(st("mapUnknown") + 3.4, whoosh(1.0, 1500, 200, 0.3), 0.3)
add(st("finish"), bed(dur("finish"), 1400, 0.25), 1.0)
add(ft(187.4), pop(900), 0.45); add(ft(189.3), riser(1.6) * 0.5 + hum(1.6, 220) * 0.3, 0.45)
add(en("finish") - 1.4, riser(1.3), 0.35)
write(sys.argv[2])
