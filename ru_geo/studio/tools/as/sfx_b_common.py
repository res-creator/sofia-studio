"""Builder B (as_c5..c7) shared episode sounds, copied from sfx_as_c0.py: chime, fill, coin. Soft; level set by mix_audio.py (≥ 18 dB under voice)."""
import numpy as np
from sfx_common import *  # noqa
def chime(f=1320, dur=0.7):
    n = int(SR * dur); t = np.arange(n) / SR; h = n // 3
    y = np.sin(2 * np.pi * f * t) * env(n, 0.005, 0.25, 3.0); y[h:] += 0.8 * np.sin(2 * np.pi * f * 1.5 * t[:n - h]) * env(n - h, 0.005, 0.3, 3.0)
    return y
def fill(dur=1.4, f0=500, f1=1400):
    n = int(SR * dur); t = np.linspace(0, 1, n); g = f0 + (f1 - f0) * t ** 1.5
    return (np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.35 * np.sin(4 * np.pi * np.cumsum(g) / SR)) * np.sin(np.pi * np.minimum(t * 1.1, 1)) ** 2
def coin(f=2400, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
