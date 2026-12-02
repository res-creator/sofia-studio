"""Pixabay IMAGE search -> contact sheet (for 2.5D Depth25 photos). Key from env PIXABAY_API_KEY (never printed).
Usage: python3 tools/cl/pximg.py <outdir> <tag> "q1" ["q2" ...]  -> <outdir>/pi_<tag>.jpg, hits in <outdir>/pixabay_img_db.json
Download a pick: python3 tools/cl/pximg.py get <outdir> <id> <dst.jpg>   (largeImageURL, refuses AI-tagged images)"""
import json, os, subprocess, sys, urllib.parse, urllib.request
from PIL import Image, ImageDraw
UA = {"User-Agent": "studio-footage-search/1.0"}
api = lambda **q: json.load(urllib.request.urlopen(urllib.request.Request("https://pixabay.com/api/?" + urllib.parse.urlencode(dict(key=os.environ["PIXABAY_API_KEY"], **q)), headers=UA), timeout=30))
if sys.argv[1] == 'get':
    out, i, dst = sys.argv[2:5]; h = api(id=i)["hits"][0]
    if 'ai generated' in h['tags'].lower() or h.get('isAiGenerated'): sys.exit('AI image refused')
    subprocess.run(['curl', '-sS', '-L', '-A', UA["User-Agent"], '-o', dst, h['largeImageURL']], check=True)
    print(dst, h['pageURL'], h.get('user')); sys.exit()
out, tag, qs = sys.argv[1], sys.argv[2], sys.argv[3:]
os.makedirs(out, exist_ok=True); F = f'{out}/pixabay_img_db.json'; DB = json.load(open(F)) if os.path.exists(F) else {}
ids = []
for q in qs:
    try: d = api(q=q, image_type='photo', orientation='horizontal', per_page=15, safesearch='true', min_width=1920)
    except Exception as e: print('ERR', q, type(e).__name__); continue
    for h in d.get('hits', [])[:12]:
        if 'ai generated' in h['tags'].lower() or h.get('isAiGenerated'): continue
        k = str(h['id']); DB[k] = dict(id=h['id'], q=q, tags=h['tags'], page=h['pageURL'], author=h.get('user'), thumb=h['webformatURL'], w=h['imageWidth'])
        if k not in ids: ids.append(k)
json.dump(DB, open(F, 'w'), indent=0)
cols = 5; img = Image.new('RGB', (cols * 320, max(1, (len(ids) + cols - 1) // cols) * 200), (18, 18, 22)); dr = ImageDraw.Draw(img)
for i, k in enumerate(ids):
    r = DB[k]; tp = f'{out}/ti_{k}.jpg'
    if not os.path.exists(tp): subprocess.run(['curl', '-sS', '-L', '-A', UA["User-Agent"], '--max-time', '30', '-o', tp, r['thumb']])
    try: im = Image.open(tp).convert('RGB'); im.thumbnail((316, 178))
    except Exception: im = Image.new('RGB', (316, 178), (90, 0, 0))
    x, y = (i % cols) * 320, (i // cols) * 200; img.paste(im, (x + 2, y + 2)); dr.text((x + 3, y + 182), f"{k} {r['tags'][:34]}", fill=(255, 255, 0))
img.save(f'{out}/pi_{tag}.jpg', quality=80); print(f'{out}/pi_{tag}.jpg', len(ids))
