"""as copy (from tools/fb) of tools/bt/sfx_common.py (soft synth SFX, bus low-passed at 3.5 kHz). Level vs voice is enforced in tools/as/mix_audio.py (SFX ≥ 18 dB under the voice)."""
"""Shared synth + cue helpers for agent C chapter SFX (copied from tools/sfx_c0_cold_open.py, low-pass vectorised).
Imported by tools/sfx_c3_wind.py and tools/sfx_c4_jeddah.py. Shot starts are read from the chapter's timeline.ts."""
import numpy as np, sys, os, wave
SR = 48000; T = float(sys.argv[1]) if len(sys.argv) > 1 else 90.0
rng = np.random.default_rng(7)
L = np.zeros(int(SR * T)); R = np.zeros(int(SR * T))

def env(n, a=0.005, d=0.2, curve=4.0):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-curve * np.maximum(0, t - a) / max(d, 1e-4)); return e
from scipy.signal import lfilter
def lp(x, fc):  # one-pole low-pass (vectorised)
    a = np.exp(-2 * np.pi * fc / SR); return lfilter([1 - a], [1, -a], x)
def hp(x, fc): return x - lp(x, fc)
def add(t, sig, gain=1.0, pan=0.0):
    i = int(t * SR); n = min(len(sig), len(L) - i)
    if n <= 0: return
    L[i:i + n] += sig[:n] * gain * np.sqrt(0.5 * (1 - pan)); R[i:i + n] += sig[:n] * gain * np.sqrt(0.5 * (1 + pan))

def whoosh(dur=0.5, f0=300, f1=2500, peak=0.6):
    n = int(SR * dur); noise = rng.standard_normal(n)
    # sweep a band by mixing two low-passes
    t = np.linspace(0, 1, n); fc = f0 + (f1 - f0) * np.sin(np.pi * np.minimum(t / peak, 1) / 2)
    y = np.zeros(n); s1 = 0.0; s2 = 0.0
    for i in range(n):
        a = np.exp(-2 * np.pi * fc[i] / SR); s1 = (1 - a) * noise[i] + a * s1; s2 = (1 - a) * s1 + a * s2; y[i] = s1 - s2 * 0.6
    shape = np.sin(np.pi * t) ** 1.5
    return y * shape / (np.abs(y).max() + 1e-9)
def pop(f=900, dur=0.09):
    n = int(SR * dur); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (f * t + 300 * t * np.exp(-t * 60))) * env(n, 0.002, dur * 0.35)
    return s
def tick(f=2600, dur=0.03):
    n = int(SR * dur); return (np.sin(2 * np.pi * f * np.arange(n) / SR) + 0.3 * rng.standard_normal(n)) * env(n, 0.001, 0.008)
def thump(f=70, dur=0.35):
    n = int(SR * dur); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f * t + 40 * t * np.exp(-t * 25))) * env(n, 0.003, 0.12) + 0.15 * lp(rng.standard_normal(n), 400) * env(n, 0.001, 0.05)
def clank(dur=0.9):  # metallic hit: inharmonic partials
    n = int(SR * dur); t = np.arange(n) / SR; y = np.zeros(n)
    for f, a, d in [(420, 1, .5), (1133, .6, .35), (1870, .4, .25), (2650, .25, .18), (3790, .15, .12)]: y += a * np.sin(2 * np.pi * f * t) * np.exp(-t / d)
    return lp(y * env(n, 0.001, 0.6, 2.0), 5000) * 0.6 + thump(90, 0.3)[:n].copy().resize(n, refcheck=False) if False else lp(y * env(n, 0.001, 0.6, 2.0), 5000) * 0.6
def twang(f=1500, dur=0.45):  # snapping steel wire: bright ping + noise crack
    n = int(SR * dur); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t * (1 - 0.15 * t)) * np.exp(-t / 0.12) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.05)
    crack = hp(rng.standard_normal(n), 2000) * env(n, 0.0005, 0.02)
    return 0.6 * s + 0.8 * crack
def crackle(dur=0.6, density=180):
    n = int(SR * dur); y = np.zeros(n)
    for k in rng.integers(0, n - 200, int(density * dur)): y[k:k + 120] += rng.standard_normal(120) * np.exp(-np.arange(120) / 20) * rng.uniform(.2, 1)
    return hp(y, 2500) * np.linspace(1, 0.2, n)
def riser(dur=1.4):
    n = int(SR * dur); t = np.linspace(0, 1, n)
    tone = np.sin(2 * np.pi * np.cumsum(180 + 900 * t ** 2) / SR) * 0.4
    return (whoosh(dur, 200, 6000, 0.98) * 0.7 + tone) * t ** 2
def hit(dur=1.2):
    n = int(SR * dur); t = np.arange(n) / SR
    return thump(48, dur) * 1.2 + lp(rng.standard_normal(n), 3000) * np.exp(-t / 0.08) * 0.5
def bed(dur, fc=300, amp=1.0):  # wind / hum ambience
    n = int(SR * dur); y = lp(lp(rng.standard_normal(n), fc), fc)
    y /= np.abs(y).max() + 1e-9; fade = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.25 * SR))
    return y * fade * amp
def hum(dur, f=96):
    n = int(SR * dur); t = np.arange(n) / SR
    y = 0.6 * np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) + 0.3 * bed(dur, 180)
    fade = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.2 * SR)); return y * fade


# ---- editor round 2 (owner: background SFX too loud/harsh): soften every noise-based sound at the source ---------------------------
# whooshes / risers / scrapes / beds are low-passed (~4–5 kHz), shorter, with gentler attacks and much lower level; hits and clanks
# lose their bright noise layer. The whole bus is then −5 dB (SFX_GAIN 0.4 → 0.225) and ducked under the voice in the assembly.
_whoosh, _riser, _crackle, _hit, _clank, _twang, _bed, _hum, _tick, _pop = whoosh, riser, crackle, hit, clank, twang, bed, hum, tick, pop
def _soft_edges(y, a=0.04, r=0.12):
    n = len(y); i = np.arange(n) / SR; return y * np.minimum(1, i / a) * np.minimum(1, (n - np.arange(n)) / SR / r)
def whoosh(dur=0.5, f0=300, f1=2500, peak=0.6):
    y = _soft_edges(lp(lp(_whoosh(dur * 0.7, min(f0, 3000), min(f1, 3000), peak), 4500), 4500), 0.06, 0.15) * 0.4
    out = np.zeros(int(SR * dur)); out[:len(y)] = y[:len(out)]; return out  # same length as asked (shorter sound, silent tail)
def riser(dur=1.4):
    y = _soft_edges(lp(lp(_riser(dur * 0.8), 4000), 4000), 0.2, 0.1) * 0.35; out = np.zeros(int(SR * dur)); out[:len(y)] = y[:len(out)]; return out
def crackle(dur=0.6, density=180):
    y = lp(lp(_crackle(dur * 0.7, density), 4000), 4000) * 0.3; out = np.zeros(int(SR * dur)); out[:len(y)] = y[:len(out)]; return out
def hit(dur=1.2):
    y = _soft_edges(thump(48, dur * 0.8), 0.004, 0.25) * 0.6; out = np.zeros(int(SR * dur)); out[:len(y)] = y[:len(out)]; return out
def clank(dur=0.9):
    y = lp(_clank(dur * 0.7), 3500) * 0.6; out = np.zeros(int(SR * dur)); out[:len(y)] = y[:len(out)]; return out
def twang(f=1500, dur=0.45): return lp(_twang(f, dur), 3500) * 0.35
def bed(dur, fc=300, amp=1.0): return _bed(dur, min(fc, 900), amp) * 0.6
def hum(dur, f=96): return _hum(dur, f) * 0.7
def tick(f=2600, dur=0.03): return _soft_edges(lp(_tick(min(f, 2600), dur), 5000), 0.002, 0.01) * 0.7
def pop(f=900, dur=0.09): return _soft_edges(_pop(f, dur), 0.003, 0.03) * 0.8

import re
def shots(slug):
    t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'src', 'chapters', slug, 'timeline.ts')).read()
    return {m[0]: (int(m[1]) / 30.0, int(m[2]) / 30.0, m[3]) for m in re.findall(r'id: "([\d.]+)", from: (\d+), to: (\d+), name: "(\w+)"', t)}
def write(out):
    SFX_GAIN = float(os.environ.get("SFX_GAIN", str(0.4 * 10 ** (-5 / 20))))  # editor round 2: bus −5 dB on top of the per-sound cuts (accents ≈ −8 dB, noise ≈ −15…−20 dB)
    mix = np.stack([L, R], 1)
    mix = np.stack([lp(lp(mix[:, 0], 3500), 3500), lp(lp(mix[:, 1], 3500), 3500)], 1) * SFX_GAIN
    mix = np.clip(mix, -1, 1)
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
    print("sfx peak", float(np.abs(mix).max()), out)
