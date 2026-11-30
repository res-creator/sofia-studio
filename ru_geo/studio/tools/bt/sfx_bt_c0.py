"""SFX cue sheet for the bt cold open (synthesized, soft, low-passed; level vs voice set in tools/bt/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_bt_c0.py <dur_s> <out.wav>. Air world: soft breath swells (low-passed noise), city hush; paper world: paper slides,
a stamp thump; data: quiet pops/ticks. No loud whooshes; the only hit is under the flash into the chapter card."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("bt_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def breath_swell(dur=1.6, fc=700):                       # an exhale: band-limited noise, slow attack, long release
    n = int(SR * dur); t = np.linspace(0, 1, n); y = lp(lp(rng.standard_normal(n), fc), fc)
    return y / (np.abs(y).max() + 1e-9) * np.sin(np.pi * np.minimum(1, t * 1.3)) ** 2
add(0.0, bed(2.7, 500, 0.5), 0.6); add(0.6, breath_swell(1.8), 0.35)                  # outdoor hush + her exhale
i = st("invoice"); add(i, bed(6.7, 300, 0.4), 0.35)                                   # room tone under the desk
add(i + 0.05, whoosh(0.9, 300, 900, 0.5), 0.10)                                       # paper slides out of the envelope
for k in range(4): add(i + (8 + 13 * k) / 30, tick(1600, 0.025), 0.12)                  # rows "printed"
add(i + 154 / 30, thump(120, 0.18), 0.22); add(i + 156 / 30, pop(700, 0.12), 0.2)      # total lands, number pops
add(st("reading") + 30 / 30, pop(900, 0.08), 0.18)                                     # ×2
add(st("shopPlane") + 22 / 30, whoosh(0.3, 500, 1500), 0.10); add(st("shopPlane") + (46 + 18) / 30, whoosh(0.3, 500, 1500), 0.10)   # marker strikes
add(st("justBreath"), breath_swell(1.7, 600), 0.4)
s = st("stamp"); add(s + 20 / 30, whoosh(0.4, 200, 700), 0.08); add(s + 32 / 30, thump(75, 0.4), 0.5); add(s + 32.5 / 30, tick(900, 0.04), 0.2)   # stamp
add(st("tonsReal"), bed(1.9, 600, 0.6), 0.45)                                          # crowd hush
add(st("bath"), bed(3.6, 350, 0.7), 0.45)                                              # baths: water/steam hush
e = st("earthBreath"); add(e, bed(7.2, 220, 0.5), 0.35)
for k in range(5): add(e + 0.3 + k * 1.1, breath_swell(1.4, 500), 0.12)                # the planet breathing
add(e + 190 / 30, pop(600, 0.14), 0.22)                                                # > 2 млрд т
add(st("crowdCo2"), bed(2.1, 600, 0.6), 0.45)
a = st("aviation"); add(a, bed(3.4, 180, 0.9), 0.5)                                    # distant jet rumble (low-passed)
add(a + 6 / 30, pop(500, 0.12), 0.15); add(a + 14 / 30, pop(420, 0.12), 0.15)          # bars rise
w = st("wheatHook"); add(w, bed(6.0, 900, 0.5), 0.4)                                   # wind in the wheat
add(w + 132 / 30, thump(90, 0.25), 0.18)                                               # ПОЧЕМУ?
m = st("meter"); add(m + 72 / 30, pop(800, 0.1), 0.15); add(m + 102 / 30, pop(520, 0.12), 0.15)
for k in range(3): add(m + 0.2 + k * 1.3, breath_swell(1.1, 600), 0.14)
c = st("courier"); add(c, bed(5.6, 450, 0.5), 0.35)
for k in range(8): add(c + 0.25 + k * 0.6, breath_swell(0.5, 800), 0.18)               # hard breathing on the bike
for k in range(28): add(c + k * 0.2, tick(700, 0.02), 0.05)                             # chain ticking
add(c + 150 / 30, pop(700, 0.12), 0.18)
add(st("jet"), bed(2.3, 160, 0.8), 0.45)
add(st("title") - 0.8, riser(1.6), 0.12); add(st("title") + 61 / 30 - 0.03, hit(0.9), 0.22)   # flash into the card
write(sys.argv[2])
