"""Agent C footage for chapters 3 «Ветер» and 4 «Джидда: километр»: rebuilds public/footage/c3_*.mp4, c4_*.mp4 from
the agent-C entries in footage.json (downloads originals into raw/c/ if missing). Special cases:
  c4_26_doors: green-screen lift doors (Pixabay 89277) keyed over a high city view (Pixabay 30450).
  c3_05_tacoma: 4:3 archive film, pillarboxed into 16:9 with grain (Р2), not stretched.
Usage: python3 tools/prep_c3_c4.py [--only name]"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
man = json.load(open(os.path.join(ROOT, 'footage.json')))
RAW = os.path.join(ROOT, 'raw', 'c'); os.makedirs(RAW, exist_ok=True)
only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None
def src_of(c, key='download', local='local', raw=None):
    if c.get(local): return os.path.join(ROOT, c[local])
    p = os.path.join(RAW, (raw or c['name']) + '_src' + os.path.splitext(c[key].split('?')[0])[1])
    if not os.path.exists(p): subprocess.run(['curl', '-s', '-L', '-A', 'studio-footage-client/1.0', '-o', p, c[key]], check=True)
    return p
for c in man['clips']:
    if c.get('agent') != 'C' or (only and c['name'] != only): continue
    out = os.path.join(ROOT, 'public', 'footage', c['name'] + '.mp4')
    src = src_of(c)
    sp = c.get('special')
    if sp == 'green_key_over':
        bg = src_of({'name': c['name'] + '_bg', 'download': c['bg_download']})
        fc = ("[0:v]scale=1920:1080,fps=30,chromakey=0x00FF00:0.22:0.08,despill=type=green[d];"
              f"[1:v]scale=2304:-2,crop=1920:1080,fps=30,eq=contrast=1.06:saturation=1.1[bg];[bg][d]overlay=0:0:shortest=1,eq=contrast=1.05:saturation=1.08")
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['ss']), '-t', str(c['dur'] + 0.1), '-i', src, '-ss', str(c['bg_ss']), '-t', str(c['dur'] + 0.1), '-i', bg,
                        '-filter_complex', fc, '-an', '-c:v', 'libx264', '-crf', '15', '-g', '10', '-pix_fmt', 'yuv420p', '-t', str(c['dur']), out], check=True)
    elif sp == 'archive_4x3':
        vf = ("fps=30,scale=-2:1080:flags=lanczos,format=gray,eq=contrast=1.12:brightness=-0.02,noise=alls=10:allf=t,"
              "pad=1920:1080:(ow-iw)/2:0:black,format=yuv420p")
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['ss']), '-t', str(c['dur'] + 0.1), '-i', src, '-an', '-vf', vf,
                        '-c:v', 'libx264', '-crf', '15', '-g', '10', '-t', str(c['dur']), out], check=True)
    else:
        subprocess.run([os.path.join(ROOT, 'tools', 'prep_footage.sh'), c['name'], src, str(c['ss']), str(c['dur'])], check=True)
    print('ok', c['name'])
