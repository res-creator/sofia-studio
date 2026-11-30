"""Mix for one hg chapter window: narration (hired_grandchild/vo_clone/vo.mp3) + continuous music bed (hired_grandchild/music_full.wav,
ducked under the voice) + SFX, loudness −14 LUFS. Checks the owner's rule: SFX bus ≥ 18 dB below the voice (prints both levels and
lowers the SFX automatically if needed).   python3 tools/hg/mix_hg.py <sfx.wav> <film_from_s> <dur_s> <out.wav>"""
import os, re, subprocess, sys
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'hired_grandchild'))
sfx, t0, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
VO, MUS = os.path.join(EP, 'vo_clone', 'vo.mp3'), os.path.join(EP, 'music_full.wav')
def lufs(args):
    r = subprocess.run(['ffmpeg', '-hide_banner', *args, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r); return float(m[-1]) if m else -70.0
v = lufs(['-ss', str(t0), '-t', str(dur), '-i', VO]); s = lufs(['-i', sfx])
sg = 1.0 if s < v - 20 else 10 ** ((v - 20 - s) / 20)        # keep ≥ 20 dB margin before the mix (≥ 18 dB after ducking/limiting)
print(f'voice {v:.1f} LUFS, sfx {s:.1f} LUFS -> sfx gain {20 * __import__("math").log10(sg):.1f} dB')
fade = 0.6
fc = ('[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit=2[v][vs];'
      '[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.9[m];'
      '[m][vs]sidechaincompress=threshold=0.025:ratio=6:attack=20:release=500:makeup=1[md];'
      f'[2:a]aresample=48000,aformat=channel_layouts=stereo,volume={sg:.4f}[s];'
      f'[v][md][s]amix=inputs=3:duration=first:normalize=0,atrim=0:{dur},afade=t=out:st={dur - fade}:d={fade},'
      'loudnorm=I=-14:TP=-1.5:LRA=9')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t0), '-t', str(dur + 0.5), '-i', VO, '-ss', str(t0), '-t', str(dur + 0.5), '-i', MUS, '-i', sfx,
                '-filter_complex', fc, '-ar', '48000', '-ac', '2', '-t', str(dur), out], check=True)
print('mix ->', out, f'{lufs(["-i", out]):.1f} LUFS')
