"""Editor pass (winter_sun): build ONE continuous SFX bus for the whole film from the chapter cue sheets.
  python3 tools/ws/sfx_bus_ws.py <sfx_dir> <vo.mp3> <out.wav> [duck_db=6]
<sfx_dir>/ws_cN.wav come from tools/ws/sfx_ws_cN.py <dur> (same as the chapter renders). Each chapter is gain-matched like
tools/ws/mix_audio.py did per window (SFX integrated loudness >= 18 dB BELOW the voice in that chapter, owner rule), then placed at
its frame offset, and the whole bus is ducked `duck_db` under speech (20 ms RMS envelope, 40 ms attack / 300 ms release), so
the accents stay in the pauses. Prints the loudness check: voice vs SFX bus (integrated and short-term)."""
import subprocess, sys, wave, numpy as np, pyloudnorm as pyln
C = [("ws_c0", 0, 1849), ("ws_c1", 1849, 1536), ("ws_c2", 3385, 2559), ("ws_c3", 5944, 1748), ("ws_c4", 7692, 3113),
     ("ws_c5", 10805, 1461), ("ws_c6", 12266, 1971), ("ws_c7", 14237, 2121)]
SR = 48000; D = 16358 / 30; N = int(D * SR)
meter = pyln.Meter(SR)
def load_vo(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.float32).astype(np.float64); out = np.zeros(N); out[:min(N, len(v))] = v[:N]; return out
def build(sfx_dir, vo):
    out = np.zeros((N + SR, 2))
    for c, f0, n in C:
        w = wave.open(f"{sfx_dir}/{c}.wav"); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float64) / 32767
        i = round(f0 / 30 * SR); L = round(n / 30 * SR); a = a[:L]
        lv = meter.integrated_loudness(vo[i:i + L, None]); ls = meter.integrated_loudness(a)
        g = min(0.0, (lv - 18.0) - ls) if ls > -69 else 0.0
        print(f"{c}: voice {lv:.1f} LUFS, sfx {ls:.1f} -> gain {g:+.1f} dB", flush=True)
        a = a * 10 ** (g / 20); k = min(len(a), len(out) - i); out[i:i + k] += a[:k]
    return out[:N]
def duck(sfx, vo, db):
    hop = int(0.02 * SR); m = len(vo) // hop
    lev = 20 * np.log10(np.sqrt(np.mean(vo[:m * hop].reshape(m, hop) ** 2, 1) + 1e-12)); act = (lev > -42).astype(float)
    sm = np.zeros(m); a_up, a_dn = np.exp(-0.02 / 0.04), np.exp(-0.02 / 0.30)
    for i in range(1, m): sm[i] = act[i] + (sm[i - 1] - act[i]) * (a_up if act[i] > sm[i - 1] else a_dn)
    g = 1 - (1 - 10 ** (-db / 20)) * sm
    return sfx * np.interp(np.arange(len(sfx)) / hop, np.arange(m), g)[:, None]
def st_loud(x, win=3.0, step=0.5):
    m = pyln.Meter(SR, block_size=0.4); L = int(win * SR); xx = x if x.ndim == 2 else x[:, None]
    return np.array([m.integrated_loudness(xx[i:i + L]) if np.abs(xx[i:i + L]).max() > 1e-5 else -120.0 for i in range(0, len(xx) - L, int(step * SR))])
if __name__ == "__main__":
    sfx_dir, vo_p, out = sys.argv[1:4]; db = float(sys.argv[4]) if len(sys.argv) > 4 else 6.0
    vo = load_vo(vo_p); s = duck(build(sfx_dir, vo), vo, db)
    vi, si = meter.integrated_loudness(vo[:, None]), meter.integrated_loudness(s)
    vs, ss = st_loud(vo), st_loud(s); act = vs > -50; d = vs[act] - ss[act]
    print(f"voice {vi:.1f} LUFS | SFX bus {si:.1f} LUFS (-{vi - si:.1f} dB) | SFX short-term max {ss.max():.1f} | under speech voice-SFX "
          f"short-term min {d.min():.1f} dB, 5th pct {np.percentile(d, 5):.1f}, median {np.median(d):.1f}", flush=True)
    w = wave.open(out, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(s, -1, 1) * 32767).astype(np.int16).tobytes())
