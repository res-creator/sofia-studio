"""Builder B (nh_c5…c8) episode sounds, same recipes as sfx_nh_c0.py: chip (soft wooden tick), jingle (faint keys), coin, paper, breath, beds.
Imported by sfx_nh_c5.py … sfx_nh_c8.py. Level vs voice: tools/nh/mix_audio.py (SFX bus ≥ 18 dB under the voice, low-passed)."""
import numpy as np
from sfx_common import *  # noqa
def chip(f=700): return pop(f, 0.08)
def jingle(dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; y = np.zeros(n)
    for k in range(6):
        i = int(rng.uniform(0, 0.25) * SR); f0 = rng.uniform(2600, 4200); m = n - i
        y[i:] += np.sin(2 * np.pi * f0 * t[:m]) * np.exp(-t[:m] / 0.06) * rng.uniform(.4, 1)
    return y * 0.5
def coin(f=2200, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
def paper(dur=0.35): return whoosh(dur, 1200, 3000, 0.4)
def breath(dur=0.6): return whoosh(dur, 200, 700, 0.5)
def st_of(S, n): return S[[k for k, v in S.items() if v[2] == n][0]][0]
def dur_of(S, n): v = S[[k for k, v in S.items() if v[2] == n][0]]; return v[1] - v[0]
def flash_hit(S, last):  # one soft low hit under the П2 flash at the end of the chapter
    e = S[[k for k, v in S.items() if v[2] == last][0]][1]; add(e - 0.8, riser(1.6), 0.10); add(e - 0.03, hit(0.9), 0.2)
