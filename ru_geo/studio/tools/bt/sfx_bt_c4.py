"""SFX cue sheet for bt chapter 4 «ДОЛГ, КОТОРЫЙ ВОЗВРАЩАЕТСЯ» (Builder B; soft, low-passed; level set by mix_audio.py, ≥ 18 dB under
the voice). Field world = wind in wheat; the loop = soft rising/falling breath; fossil = low rumble; one soft hit under the flash."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("bt_c4"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
F0 = 9169 / 30
def w(film): return film - F0                                   # film seconds → chapter seconds
def breath_swell(dur=1.6, fc=700):
    n = int(SR * dur); t = np.linspace(0, 1, n); y = lp(lp(rng.standard_normal(n), fc), fc)
    return y / (np.abs(y).max() + 1e-9) * np.sin(np.pi * np.minimum(1, t * 1.3)) ** 2
add(0.0, bed(1.2, 600, 0.5), 0.4)                                              # card: wind
add(st("bun"), bed(1.9, 400, 0.4), 0.3)                                        # kitchen hush
add(st("wheatSky"), bed(7.0, 900, 0.6), 0.45)                                  # wind in the wheat (sky + ears)
for k in range(5): add(w(312.4) + k * 0.2, pop(900 + 80 * k, 0.07), 0.08)        # dots caught by the ears
add(w(314.9), pop(700, 0.1), 0.14); add(w(316.3), pop(650, 0.1), 0.14)         # → ЗЕРНО, → МУКА
add(st("mill"), bed(1.5, 250, 0.6), 0.35)                                      # stone mill rumble
l = st("loop"); add(l, bed(6.5, 700, 0.5), 0.3)
add(w(317.6), breath_swell(1.6, 650), 0.4)                                      # Миша exhales
add(w(319.8), whoosh(1.2, 200, 700), 0.08); add(w(321.8), pop(600, 0.12), 0.18)  # air takes it back; ДОЛГ ВОЗВРАЩЁН
for t0, f0 in ((324.1, 520), (324.8, 480), (325.6, 440)): add(w(t0), pop(f0, 0.1), 0.14)   # НЕФТЬ / ГАЗ / УГОЛЬ
add(st("fuels"), hum(3.4, 60), 0.18); add(st("coal"), bed(3.3, 160, 0.9), 0.45)  # machinery rumble
fo = st("fossil"); add(fo, bed(5.1, 180, 0.8), 0.4)
for k in range(14): add(w(330.5) + k * 0.33, tick(900, 0.02), 0.06)               # orange dots climbing
add(w(334.0), thump(80, 0.3), 0.18)                                            # НЕ ВОЗВРАЩАЕТСЯ
add(st("chimney"), bed(3.4, 200, 0.9), 0.45); add(w(335.8), riser(1.2), 0.05)    # thermometer rises
add(st("scientists"), bed(4.6, 500, 0.3), 0.25); add(w(340.6), whoosh(0.5, 300, 900), 0.06)
add(st("notAdvise"), bed(3.2, 700, 0.5), 0.35); add(w(344.9), whoosh(0.3, 500, 1500), 0.08); add(w(346.1), whoosh(0.3, 500, 1500), 0.08)
add(st("forest"), bed(5.9, 800, 0.5), 0.4)
add(st("twoSides"), bed(3.2, 400, 0.4), 0.3)
add(st("freeBreath"), bed(2.4, 500, 0.6), 0.35); add(w(355.8), breath_swell(1.6, 600), 0.4); add(w(357.1), thump(110, 0.2), 0.2)
add(st("bunRoad"), bed(2.4, 400, 0.4), 0.3)
m = st("foodMontage"); add(m, hum(5.2, 70), 0.22)
for t0 in (360.45, 361.42, 362.38, 362.96, 364.06): add(w(t0) + 0.07, pop(520, 0.08), 0.1)
add(st("times89"), bed(8.8, 300, 0.6), 0.35); add(w(368.1), pop(500, 0.12), 0.14); add(w(371.3), thump(100, 0.25), 0.2)
add(st("cattle"), bed(4.2, 500, 0.6), 0.4); add(w(375.2), breath_swell(1.4, 450), 0.4); add(w(377.3), breath_swell(1.4, 450), 0.35)
add(st("methaneCow"), bed(5.6, 600, 0.5), 0.4); add(w(383.6), breath_swell(1.2, 300), 0.4)
add(st("methane"), bed(4.5, 250, 0.5), 0.3); add(w(385.9), pop(700, 0.12), 0.2)
add(st("oneCountry"), bed(5.9, 600, 0.5), 0.4)
add(w(394.74) - 0.9, riser(1.6), 0.12); add(w(394.74) - 0.04, hit(0.9), 0.22)    # flash into the ch.5 card
write(sys.argv[2])
