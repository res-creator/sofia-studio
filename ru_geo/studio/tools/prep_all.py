"""Rebuild public/footage/*.mp4 from footage.json (downloads Pixabay originals into raw/ if missing; Pixabay CDN
works without a key). Uses tools/prep_footage.sh for normal clips. Run: python3 tools/prep_all.py [--only name]"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
man = json.load(open(os.path.join(ROOT, 'footage.json')))
RAW = os.path.join(ROOT, 'raw'); os.makedirs(RAW, exist_ok=True)
only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None
for c in man['clips']:
    if only and c['name'] != only: continue
    src = os.path.join(ROOT, c['local']) if c.get('local') else os.path.join(RAW, c['name'] + '_src.mp4')
    if not os.path.exists(src):
        subprocess.run(['curl', '-s', '-L', '-o', src, c['download']], check=True)
    out = os.path.join(ROOT, 'public', 'footage', c['name'] + '.mp4')
    if c.get('special') == 'doors_reverse_key':
        bg = os.path.join(ROOT, c['bg_local'])
        fc = ("[0:v]reverse,crop=2160:1215:0:420,scale=1920:1080,fps=30,chromakey=0x14FF78:0.18:0.06,despill=type=green[d];"
              "[1:v]scale=2100:-2,crop=1920:1080,gblur=sigma=9,eq=brightness=-0.05:saturation=1.1,fps=30[bg];"
              "[bg][d]overlay=0:0:shortest=1,eq=contrast=1.06:saturation=1.05")
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['ss']), '-t', str(c['dur'] + 0.1), '-i', src, '-loop', '1', '-t', str(c['dur'] + 0.1), '-i', bg,
                        '-filter_complex', fc, '-an', '-c:v', 'libx264', '-crf', '15', '-g', '10', '-pix_fmt', 'yuv420p', '-t', str(c['dur']), out], check=True)
    else:
        subprocess.run([os.path.join(ROOT, 'tools', 'prep_footage.sh'), c['name'], src, str(c['ss']), str(c['dur']), str(c.get('speed', 1)), c.get('vf', '')], check=True)
    print('ok', c['name'])
