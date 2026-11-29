"""Coverr search -> contact sheet (key injected by the proxy). Usage: python3 tools/b1/cvsheet.py <outdir> <tag> "q1" ["q2" ...]
Writes <outdir>/cv_<tag>.jpg and appends hits to <outdir>/coverr_db.json (id, title, dur, mp4, page)."""
import json, os, subprocess, sys, urllib.parse
from PIL import Image, ImageDraw
out, tag, qs = sys.argv[1], sys.argv[2], sys.argv[3:]
os.makedirs(out, exist_ok=True); F = f'{out}/coverr_db.json'; DB = json.load(open(F)) if os.path.exists(F) else {}
get = lambda u: subprocess.run(['curl', '-sS', '-L', '--max-time', '60', u], capture_output=True, text=True).stdout
ids = []
for q in qs:
    d = json.loads(get('https://api.coverr.co/videos?' + urllib.parse.urlencode(dict(query=q, page_size=20, urls='true'))) or '{}')
    for h in d.get('hits', [])[:12]:
        if h.get('is_vertical') or h.get('is_ai_generated'): continue
        u = h.get('urls') or {}
        DB[h['id']] = dict(id=h['id'], title=h['title'], dur=h.get('duration'), w=h.get('max_width'), thumb=h.get('thumbnail'),
                           mp4=u.get('mp4_download') or u.get('mp4'), page=f"https://coverr.co/videos/{h.get('slug')}")
        if h['id'] not in ids: ids.append(h['id'])
json.dump(DB, open(F, 'w'), indent=0)
cols = 4; img = Image.new('RGB', (cols * 320, ((len(ids) + cols - 1) // cols) * 200), (18, 18, 22)); dr = ImageDraw.Draw(img)
for i, k in enumerate(ids):
    r = DB[k]; tp = f'{out}/th_{k}.jpg'
    if not os.path.exists(tp): subprocess.run(['curl', '-sS', '-L', '-o', tp, r['thumb']])
    try: im = Image.open(tp).convert('RGB'); im.thumbnail((316, 178))
    except Exception: im = Image.new('RGB', (316, 178), (90, 0, 0))
    x, y = (i % cols) * 320, (i // cols) * 200; img.paste(im, (x + 2, y + 2))
    dr.text((x + 3, y + 182), f"{k[:10]} {r['dur']}s {r['title'][:30]}", fill=(255, 255, 0))
img.save(f'{out}/cv_{tag}.jpg', quality=80); print(f'{out}/cv_{tag}.jpg', len(ids))
