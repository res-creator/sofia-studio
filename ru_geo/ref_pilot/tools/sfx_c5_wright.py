"""Synthesized SFX for chapter 5 «Миля Райта» (agent B; numpy only, same synth kit as sfx_c0_cold_open.py, quiet ×0.4).
Times are LOCAL chapter seconds (shot starts from src/chapters/c5_wright/timeline.ts).
Usage: python3 tools/sfx_c5_wright.py [total_seconds] [out.wav]"""
import numpy as np, sys, os, wave
SR = 48000; T = float(sys.argv[1]) if len(sys.argv) > 1 else 31.0
rng = np.random.default_rng(7)
L = np.zeros(int(SR * T)); R = np.zeros(int(SR * T))

def env(n, a=0.005, d=0.2, curve=4.0):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-curve * np.maximum(0, t - a) / max(d, 1e-4)); return e
def lp(x, fc):  # one-pole low-pass
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y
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

fps = 30.0
import re
TL = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'chapters', 'c5_wright', 'timeline.ts')).read()
S = {m[0]: int(m[1]) / fps for m in re.findall(r'id: "([^"]+)", from: (\d+)', TL)}
def at(shot, fr): return S[shot] + fr / fps

add(0.0, hit(1.3), 0.55); add(0.0, whoosh(0.6, 3000, 400, 0.1), 0.3)
add(at("5.00", 6), pop(700, 0.12), 0.3); add(at("5.00", 10), clank(0.4), 0.05)
for k in range(5): add(at("5.00", 10 + k * 1.8), tick(2200, 0.025), 0.07)
# archive: soft projector-like noise bed under 1950s footage
for sh in ["5.01", "5.10", "5.12a", "5.12b", "5.13"]: add(S[sh], bed(2.0, 2500, 1.0), 0.035)
# 5.02 plaque
add(at("5.02", 2), whoosh(0.3, 800, 3000, .5), 0.18)
for k in range(8): add(at("5.02", 8 + k * 1.2), tick(3000, 0.02), 0.07)
# 5.03 card slides in, name typing, underline
add(at("5.03", 0), whoosh(0.35, 900, 300, .4), 0.18)
for k in range(8): add(at("5.03", 12 + k * 2.4), tick(2600, 0.02), 0.06)
# 5.04 needle rises (riser), bracket, number; cabins hum, atom pops, pill
add(at("5.04", 0), riser(1.3), 0.16); add(at("5.04", 34), tick(1500, 0.04), 0.14)
for k in range(6): add(at("5.04", 42 + 2.4 * k), tick(2800, 0.025), 0.1)
add(at("5.04", 72), whoosh(0.8, 300, 1500, .5), 0.12); add(at("5.04", 76), hum(3.0, 110), 0.07)
for k in range(3): add(at("5.04", 90 + k * 6), pop(1200 + 150 * k), 0.16)
add(at("5.04", 128), pop(1000), 0.2)
# 5.06 city wind
add(S["5.06"], bed(1.8, 600, 1.0), 0.1)
# 5.07 blueprint (paper swish), pull back, labels, bracket, sway creaks + arrows
add(at("5.07", 6), whoosh(0.6, 3000, 6000, .5), 0.08); add(at("5.07", 46), whoosh(0.9, 1500, 300, .4), 0.18)
for k in range(2): add(at("5.07", 62 + k * 8), pop(1300), 0.12)
add(at("5.07", 84), tick(1500, 0.04), 0.14)
for k in range(10): add(at("5.07", 90 + 2.4 * k), tick(2800, 0.025), 0.08)
add(at("5.07", 138), bed(2.0, 160, 1.0), 0.14)
for k in range(2): add(at("5.07", 150 + k * 10), whoosh(0.35, 800, 2000, .5), 0.1)
# 5.11 legs light up, pill
for k in range(3): add(at("5.11", 8 + k * 4), thump(110, 0.2), 0.2)
add(at("5.11", 24), pop(1000), 0.2)
# 5.14 rope runs up, snaps short (twang), dashed gap, bracket; pixel whoosh
add(at("5.14", 2), whoosh(0.7, 600, 2500, .8), 0.12); add(at("5.14", 24), twang(1200), 0.25); add(at("5.14", 24), crackle(0.4), 0.12)
add(at("5.14", 58), tick(1500, 0.04), 0.12)
add(S["5.15"] - 0.18, whoosh(0.4, 600, 5000, 0.5), 0.45)
# 5.15 roof wind, 5.16 wind up high, 5.17 space hum
add(S["5.15"], bed(2.4, 500, 1.0), 0.1); add(S["5.16"], bed(1.6, 700, 1.0), 0.12); add(S["5.17"], hum(2.0, 50), 0.1)
# 5.18 giant pull-back whoosh, dot, «?»
add(at("5.18", 2), whoosh(1.3, 200, 4000, .6), 0.4); add(at("5.18", 22), pop(1400), 0.14); add(at("5.18", 40), pop(800, 0.12), 0.25)
# 5.19 «Есть.» rope jerk: metallic hit
add(at("5.19", 0), clank(0.8), 0.3); add(at("5.19", 0), thump(60, 0.4), 0.4)
# 5.20 orbit hum; 5.21 thread grows (shimmer), riser into the П2 flash
add(S["5.20"], hum(2.5, 45), 0.12)
add(at("5.21", 6), whoosh(2.2, 2000, 6000, .9), 0.12); add(T - 1.3, riser(1.25), 0.3)
SFX_GAIN = float(os.environ.get("SFX_GAIN", "0.4"))
mix = np.stack([L, R], 1)
mix = np.stack([lp(mix[:, 0], 9000), lp(mix[:, 1], 9000)], 1) * SFX_GAIN  # soften highs: owner hates harsh SFX
mix = np.clip(mix, -1, 1)
OUT = sys.argv[2] if len(sys.argv) > 2 else "public/audio/sfx.wav"
os.makedirs(os.path.dirname(OUT) or ".", exist_ok=True)
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("sfx peak", float(np.abs(mix).max()))
