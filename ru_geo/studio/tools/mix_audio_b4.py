"""(b4 copy of mix_audio.py: uses music_ext.wav = music.wav extended to the end of the voice, see music_extend_b4.py)
Mix narration + music (ducked under the voice) + SFX for one chapter window of the film, normalise to −14 LUFS.
Usage: python3 tools/mix_audio.py <sfx.wav> <film_from_s> <dur_s> <out.wav>
Narration: ../becoming_dad/vo_clone/vo.mp3 (film-aligned, starts at film 0). Music: ../becoming_dad/music.wav."""
import subprocess, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = os.path.join(ROOT, '..', 'becoming_dad')
sfx, t0, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
fade = 0.6
fc = ('[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit=2[v][vs];'
      '[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.85[m];'
      '[m][vs]sidechaincompress=threshold=0.025:ratio=7:attack=15:release=450:makeup=1[md];'
      '[2:a]aresample=48000,aformat=channel_layouts=stereo[s];'
      f'[v][md][s]amix=inputs=3:duration=first:normalize=0,atrim=0:{dur},afade=t=out:st={dur - fade}:d={fade},'
      'loudnorm=I=-14:TP=-1.5:LRA=9')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t0), '-t', str(dur + 0.5), '-i', os.path.join(EP, 'vo_clone', 'vo.mp3'),
                '-ss', str(t0), '-t', str(dur + 0.5), '-i', os.path.join(EP, os.environ.get('MUSIC', 'music_ext.wav')), '-i', sfx,
                '-filter_complex', fc, '-ar', '48000', '-ac', '2', '-t', str(dur), out], check=True)
print('mix ->', out)
