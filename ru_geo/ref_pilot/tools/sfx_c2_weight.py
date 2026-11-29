"""Synthesized SFX for chapter 2 «Что держит вес» (agent B; numpy only, same synth kit as sfx_c0_cold_open.py, quiet ×0.4).
Times are LOCAL chapter seconds (shot starts from src/chapters/c2_weight/timeline.ts).
Usage: python3 tools/sfx_c2_weight.py [total_seconds] [out.wav]"""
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
TL = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'chapters', 'c2_weight', 'timeline.ts')).read()
S = {m[0]: int(m[1]) / fps for m in re.findall(r'id: "([^"]+)", from: (\d+)', TL)}
def at(shot, fr): return S[shot] + fr / fps

# chapter card: riser was in ch1 tail; hit + whoosh on the flash, icon pop, letter ticks
add(0.0, hit(1.3), 0.55); add(0.0, whoosh(0.6, 3000, 400, 0.1), 0.3)
add(at("2.00", 6), pop(700, 0.12), 0.3)
for k in range(6): add(at("2.00", 10 + k * 1.4), tick(2200, 0.025), 0.07)
# 2.01 slabs land: thumps, a creak growing
for i in range(1, 6): add(at("2.01", 4 + i * 11), thump(95 - i * 6, 0.3), 0.38); add(at("2.01", 4 + i * 11), clank(0.4), 0.06)
add(at("2.01", 64), whoosh(0.4, 400, 1500, .5), 0.12)
# 2.02 drill rumble
add(S["2.02"], hum(1.6, 42), 0.16)
# 2.03 dive under ground + piles extending (ticks), number, bracket
add(at("2.03", 2), whoosh(0.8, 1200, 200, 0.4), 0.3)
for k in range(12): add(at("2.03", 9 + k * 3), tick(1400 + 80 * k, 0.03), 0.07)
add(at("2.03", 74), tick(1500, 0.04), 0.14)
for k in range(4): add(at("2.03", 82 + 2.4 * k), tick(2800, 0.025), 0.1)
# 2.04/2.05 construction ambience
add(S["2.04"], bed(2.1, 700, 1.0), 0.08); add(S["2.05"], hum(1.7, 60), 0.12)
# 2.06 load flows down the pile, pill
add(at("2.06", 2), whoosh(0.7, 2500, 300, 0.7), 0.16); add(at("2.06", 18), pop(1100), 0.2); add(at("2.06", 30), whoosh(0.5, 300, 900, 0.3), 0.12)
# 2.07 wind at the top
add(S["2.07"], bed(2.9, 500, 1.0), 0.12)
# 2.08 plan: wings slide and lock (clunks), core pulse, arrows, tower grows
for k in range(3): add(at("2.08", 6 + k * 9), whoosh(0.3, 600, 2400, .7), 0.12); add(at("2.08", 14 + k * 9), thump(120, 0.22), 0.3); add(at("2.08", 14 + k * 9), clank(0.5), 0.06)
add(at("2.08", 44), pop(600, 0.12), 0.2)
for k in range(3): add(at("2.08", 84 + k * 7), whoosh(0.3, 1500, 3000, .5), 0.08)
for k in range(3): add(at("2.08", 126 + k * 5), pop(1300 + 120 * k), 0.14)
add(at("2.08", 128), riser(2.2), 0.12)
# 2.11 column sways (creak), pill
add(at("2.11", 6), bed(2.4, 160, 1.0), 0.14); add(at("2.11", 30), pop(1100), 0.18)
# 2.13 pump truck
add(S["2.13"], hum(3.2, 55), 0.14)
# 2.14 plaque: whoosh open + counter rattle
add(at("2.14", 3), whoosh(0.3, 800, 3000, .5), 0.18)
for k in range(10): add(at("2.14", 9 + k * 1.6), tick(3000, 0.02), 0.08)
# 2.15 concrete pumped up (low pulses), bracket + typing, splash ring
for k in range(8): add(at("2.15", k * 7.5), thump(70, 0.2), 0.12)
add(at("2.15", 40), tick(1500, 0.04), 0.14)
for k in range(5): add(at("2.15", 44 + 2.4 * k), tick(2800, 0.025), 0.1)
add(at("2.15", 60), pop(900, 0.14), 0.25)
# 2.16 words land
add(at("2.16", 1), thump(65, 0.4), 0.45); add(at("2.16", 1), whoosh(0.35, 500, 3000, .3), 0.18)
# 2.17 heat hum, 2.18 ice clinks
add(S["2.17"], bed(1.4, 300, 1.0), 0.1)
for k in range(4): add(at("2.18", 4 + k * 9), tick(4200 - 300 * k, 0.06), 0.1)
# 2.19 concrete creaks and cracks; pixel transition whoosh
add(at("2.19", 2), pop(800, 0.1), 0.12)
add(at("2.19", 44), crackle(1.0, 120), 0.25)
add(S["2.20"] - 0.18, whoosh(0.4, 600, 5000, 0.5), 0.45)
# 2.20 cranes wind, 2.21 objects pop + beam slides back
add(S["2.20"], bed(2.4, 600, 1.0), 0.1)
for k in range(3): add(at("2.21", k * 4), pop(900 + 200 * k), 0.2)
add(at("2.21", 18), whoosh(0.5, 1200, 300, .4), 0.15)
# 2.23 arrows
for i in range(6): add(at("2.23", 4 + i * 9), whoosh(0.25, 2000, 600, .5), 0.07)
add(at("2.23", 66), pop(1100), 0.18)
# 2.25 ghost rises (soft riser), line, label, arrow
add(at("2.25", 34), riser(1.1), 0.14); add(at("2.25", 70), tick(1800, 0.04), 0.12); add(at("2.25", 86), whoosh(0.4, 600, 2500, .5), 0.1)
# 2.26 piles flash pulses, pencil sways
for k in range(3): add(at("2.26a", 4 + k * 10), pop(500, 0.1), 0.12)
add(S["2.26b"], bed(1.2, 200, 1.0), 0.14)
# 2.27 welding crackle, 2.28 metal tap
add(S["2.27"], crackle(1.2, 260), 0.22); add(at("2.28", 10), clank(0.5), 0.12)
# 2.29 wind high up, 2.30 low rumble (floor trembles), 2.31 wind gust
add(S["2.29"], bed(2.6, 500, 1.0), 0.12); add(S["2.30"], hum(2.0, 38), 0.2); add(S["2.31"], whoosh(1.0, 300, 1200, .5), 0.25)
# 2.32 cup clinks + pill pop + click
add(at("2.32", 4), tick(3600, 0.05), 0.1); add(at("2.32", 8), pop(1000, 0.12), 0.3); add(at("2.32", 32), tick(2600, 0.03), 0.18)
# 2.33 thunder rumble; riser into the П2 flash at the end (chapter 3 starts with its own hit)
add(at("2.33", 10), bed(1.4, 120, 1.0), 0.35); add(T - 1.3, riser(1.25), 0.3)
SFX_GAIN = float(os.environ.get("SFX_GAIN", "0.4"))
mix = np.stack([L, R], 1)
mix = np.stack([lp(mix[:, 0], 9000), lp(mix[:, 1], 9000)], 1) * SFX_GAIN  # soften highs: owner hates harsh SFX
mix = np.clip(mix, -1, 1)
OUT = sys.argv[2] if len(sys.argv) > 2 else "public/audio/sfx.wav"
os.makedirs(os.path.dirname(OUT) or ".", exist_ok=True)
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("sfx peak", float(np.abs(mix).max()))
