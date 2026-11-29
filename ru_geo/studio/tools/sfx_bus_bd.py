"""Editor round 2 (becoming_dad): build the film's SFX bus from the chapter cue sheets and keep it well under the narration.
  python3 tools/sfx_bus_bd.py <sfx_dir> <vo.mp3> <out.wav> [duck_db=8]
Sums <sfx_dir>/<chapter>.wav at the chapter frame offsets, then ducks the bus by `duck_db` wherever the voice is speaking
(20 ms RMS envelope, 40 ms attack / 300 ms release), so texture never sits on top of speech; accents in the pauses stay.
Prints the short-term loudness check (3 s windows, K-weighted): SFX bus vs voice."""
import subprocess, sys, wave, numpy as np
C = [("c0_cold_open", 0), ("c1_start", 1519), ("c2_route", 3648), ("c3_meeting", 5783), ("c4_window", 6922), ("c5_month", 9068), ("c6_past", 12324), ("c7_result", 15577)]
SR = 48000; D = 17677 / 30; N = int(D * SR)
def load_vo(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.float32).astype(np.float64); out = np.zeros(N); out[:min(N, len(v))] = v[:N]; return out
def build(sfx_dir):
    out = np.zeros((N + SR, 2))
    for c, f in C:
        w = wave.open(f"{sfx_dir}/{c}.wav"); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float64) / 32767
        i = round(f / 30 * SR); n = min(len(a), len(out) - i); out[i:i + n] += a[:n]
    return out[:N]
def duck(sfx, vo, db):
    hop = int(0.02 * SR); m = len(vo) // hop
    rms = np.sqrt(np.mean(vo[:m * hop].reshape(m, hop) ** 2, 1) + 1e-12); lev = 20 * np.log10(rms)
    act = (lev > -42).astype(float)
    sm = np.zeros(m); a_up, a_dn = np.exp(-0.02 / 0.04), np.exp(-0.02 / 0.30)
    for i in range(1, m): sm[i] = act[i] + (sm[i - 1] - act[i]) * (a_up if act[i] > sm[i - 1] else a_dn)
    g = 1 - (1 - 10 ** (-db / 20)) * sm
    gs = np.interp(np.arange(len(sfx)) / hop, np.arange(m), g)
    return sfx * gs[:, None]
def st_loud(x, win=3.0, step=0.5):
    import pyloudnorm as pyln
    meter = pyln.Meter(SR, block_size=0.4); L = int(win * SR); res = []
    xx = x if x.ndim == 2 else x[:, None]
    for i in range(0, len(xx) - L, int(step * SR)):
        seg = xx[i:i + L]
        res.append(meter.integrated_loudness(seg) if np.abs(seg).max() > 1e-5 else -120.0)
    return np.array(res)
def report(sfx, vo, tag):
    import pyloudnorm as pyln
    meter = pyln.Meter(SR)
    vi = meter.integrated_loudness(vo[:, None]); si = meter.integrated_loudness(sfx)
    vs, ss = st_loud(vo), st_loud(sfx)
    act = vs > -50
    d = vs[act] - ss[act]
    print(f"[{tag}] voice integrated {vi:.1f} LUFS | SFX integrated {si:.1f} LUFS (−{vi - si:.1f} dB) | SFX short-term max {ss.max():.1f} "
          f"(= voice integrated −{vi - ss.max():.1f} dB) | under speech: voice−SFX short-term min {d.min():.1f} dB, 5th pct {np.percentile(d, 5):.1f} dB, median {np.median(d):.1f} dB", flush=True)
    return vi, si, ss.max()
if __name__ == "__main__":
    sfx_dir, vo_p, out = sys.argv[1:4]; db = float(sys.argv[4]) if len(sys.argv) > 4 else 8.0
    vo = load_vo(vo_p); s = duck(build(sfx_dir), vo, db)
    if "--measure" in sys.argv: report(s, vo, "after")
    w = wave.open(out, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(s, -1, 1) * 32767).astype(np.int16).tobytes())
