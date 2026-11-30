"""Mix narration + music bed (ducked under the voice) + SFX for one chapter window of the fb film, normalise to −14 LUFS.
Usage: python3 tools/fb/mix_audio.py <sfx.wav> <film_from_s> <dur_s> <out.wav>
Narration: ../friend_breakup/vo_clone/vo.mp3 (film-aligned). Music: ../friend_breakup/music_full.wav (one continuous bed, tools/fb/music_bed.py).
SFX bus is gain-matched so its integrated loudness is ≥ 18 dB BELOW the voice in the same window (owner rule), then low-passed."""
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EP = os.path.join(ROOT, '..', 'friend_breakup')
sfx, t0, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
def lufs(args):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', *args, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r); return float(m[-1]) if m else -70.0
vo = os.path.join(EP, 'vo_clone', 'vo.mp3')
lv = lufs(['-ss', str(t0), '-t', str(dur), '-i', vo]); ls = lufs(['-i', sfx])
g_db = min(0.0, (lv - 18.0) - ls) if ls > -69 else 0.0
print(f'voice {lv:.1f} LUFS, sfx {ls:.1f} LUFS -> sfx gain {g_db:+.1f} dB (bus at {ls + g_db:.1f})')
fade = 0.6
fc = ('[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit=2[v][vs];'
      '[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.80[m];'
      '[m][vs]sidechaincompress=threshold=0.025:ratio=6:attack=20:release=500:makeup=1[md];'
      f'[2:a]aresample=48000,aformat=channel_layouts=stereo,volume={g_db}dB,lowpass=f=4000[s];'
      f'[v][md][s]amix=inputs=3:duration=first:normalize=0,atrim=0:{dur},afade=t=out:st={dur - fade}:d={fade},'
      'loudnorm=I=-14:TP=-1.5:LRA=9')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t0), '-t', str(dur + 0.5), '-i', vo,
                '-ss', str(t0), '-t', str(dur + 0.5), '-i', os.path.join(EP, 'music_full.wav'), '-i', sfx,
                '-filter_complex', fc, '-ar', '48000', '-ac', '2', '-t', str(dur), out], check=True)
print('mix ->', out, 'final', lufs(['-i', out]), 'LUFS')
