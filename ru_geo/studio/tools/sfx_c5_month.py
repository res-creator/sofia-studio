"""SFX cue sheet for chapter 5 «ЦЕНА МЕСЯЦА» (synthesized, quiet: ×0.4 via SFX_GAIN, low-passed). Usage: sfx_c5_month.py <dur_s> <out.wav>
Reels: ratchet clatter while spinning + a clunk and lamp tick on each lock; tape: blade rattle and two clicks; dice: felt thuds;
race: crowd bed; warm/sensitive part (embryo → six): pad only, no hits; microscope: soft riser into chapter 6."""
import sys, numpy as np
from sfx_c_common import *  # noqa
S = shots("c5_month"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]

def mix(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def clunk(): return mix(thump(85, 0.25) * 0.8, pop(620, 0.08) * 0.4)
def ratchet(t0, dur, rate=22, gain=0.18, pan=0.0):
    for k in range(int(dur * rate)): add(t0 + k / rate, tick(1500 + 400 * (k % 2), 0.018), gain * (0.8 + 0.2 * np.sin(k)), pan=pan)

# card flash + reels
add(0.0, whoosh(0.5, 2000, 300, 0.2), 0.35)
add(0.0, hum(16.3, 98) * 0.25, 0.5)
for i, L in enumerate([92, 125, 194, 262, 327, 379]):
    a = max(0.3, L / 30 - 2.4); ratchet(a, L / 30 - a, gain=0.12, pan=-0.5 + 0.2 * i)
    add(L / 30, clunk(), 0.7, pan=-0.5 + 0.2 * i); add(L / 30 + 0.05, tick(3200, 0.03), 0.4)
for t in [3.5, 4.0, 7.1, 9.0, 11.2]: add(t, whoosh(0.35, 400, 2600), 0.35)
add(386 / 30, whoosh(1.4, 1500, 200, 0.3), 0.4); add(442 / 30, pop(880, 0.12), 0.45)
# tape measure: blade pulled out, two clamps
t0 = st("tape"); add(t0 + 0.1, crackle(2.0, 260) * 0.5, 0.5); add(t0 + 2.3, tick(2400, 0.04), 0.5)
for t in [176, 201]: add(t0 + t / 30, pop(1100, 0.09), 0.55); add(t0 + t / 30 + 0.02, thump(140, 0.12), 0.4)
# reels spin again and miss
t0 = st("reelsNo"); ratchet(t0 + 0.2, 3.1, gain=0.14)
for i, t in enumerate([56, 64, 72, 82, 90, 98]): add(t0 + t / 30, clunk(), 0.55 if i < 3 else 0.35, pan=-0.4 + 0.16 * i)
add(t0 + 100 / 30, hit(0.8) * 0.5, 0.35)
# race world
t0 = st("runner"); add(t0, bed(3.9, 1300, 0.22), 1.0)
for k in range(10): add(t0 + 0.1 + k * 0.36, thump(95, 0.12), 0.3, pan=0.3 - 0.06 * k)
add(t0 + 0.6, pop(900), 0.35); add(t0 + 2.7, pop(1200), 0.4)
# dice: tumbles on felt (soft thuds), ring ping
t0 = st("dice")
for d0, land in [(2, 78), (112, 166)]:
    for u in [0.42, 0.68, 0.84, 0.94]: add(t0 + (d0 + u * (land - d0)) / 30, mix(thump(150, 0.1), tick(900, 0.02) * 0.3), 0.5 * (1.1 - u))
add(t0 + 168 / 30, pop(1300, 0.15), 0.45); add(t0 + 184 / 30, whoosh(2.0, 300, 1800, 0.5), 0.4)
for i in range(11): add(t0 + (214 + i * 2.7) / 30, tick(2600 + 80 * i, 0.03), 0.25)
# real dice: room tone only (the clip is silent): two soft knocks when they land
t0 = st("diceReal"); add(t0 + 0.35, thump(170, 0.1), 0.4); add(t0 + 0.6, thump(160, 0.1), 0.3)
for i in range(6): add(t0 + (128 + i * 5) / 30, tick(2200, 0.03), 0.25)
# age: paper world, a soft wire "draw" swish
t0 = st("age"); add(t0 + 2.3, whoosh(6.0, 300, 900, 0.5) * 0.4, 0.3); add(t0 + 8.7, whoosh(2.4, 300, 900, 0.5) * 0.4, 0.25)
# crowd: low city murmur
t0 = st("crowd"); add(t0, bed(5.8, 700, 0.3), 1.0); add(t0 + 76 / 30, pop(950), 0.4)
# warm, sensitive part: one quiet pad from the embryo to the end, no hits
t0 = st("embryo"); T1 = st("question")
add(t0, hum(T1 - t0, 110) * 0.3 + hum(T1 - t0, 165) * 0.18 + hum(T1 - t0, 220) * 0.08, 0.55)
# microscope: soft riser into chapter 6
t0 = st("question"); add(t0 + 2.4, riser(1.8), 0.35)
write(sys.argv[2])
