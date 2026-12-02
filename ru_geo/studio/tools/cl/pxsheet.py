"""Pixabay video search -> contact sheet (key from env PIXABAY_API_KEY, never printed; sends a User-Agent).
Usage: python3 tools/hg/pxsheet.py <outdir> <tag> "q1" ["q2" ...]   -> <outdir>/px_<tag>.jpg, hits appended to <outdir>/pixabay_db.json"""
import json, os, subprocess, sys, urllib.parse, urllib.request
from PIL import Image, ImageDraw
out, tag, qs = sys.argv[1], sys.argv[2], sys.argv[3:]
os.makedirs(out, exist_ok=True); F = f'{out}/pixabay_db.json'; DB = json.load(open(F)) if os.path.exists(F) else {}
UA = {"User-Agent": "studio-footage-search/1.0"}
ids = []
for q in qs:
    u = "https://pixabay.com/api/videos/?" + urllib.parse.urlencode({"key": os.environ["PIXABAY_API_KEY"], "q": q, "per_page": 12, "safesearch": "true"})
    try: d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30))
    except Exception as e: print('ERR', q, type(e).__name__); continue
    for h in d.get("hits", [])[:10]:
        if h.get("isAiGenerated") or 'ai generated' in h["tags"].lower(): continue  # cl: AI clips never reach the sheet
        v = h["videos"]; big = v["large"] if v.get("large", {}).get("url") else v["medium"]
        k = str(h["id"])
        DB[k] = dict(id=h["id"], q=q, dur=h["duration"], w=big["width"], h=big["height"], tags=h["tags"], page=h["pageURL"], author=h.get("user"),
                     mp4=big["url"], thumb=big.get("thumbnail") or v["medium"].get("thumbnail"))
        if k not in ids: ids.append(k)
json.dump(DB, open(F, 'w'), indent=0)
cols = 5; img = Image.new('RGB', (cols * 320, max(1, (len(ids) + cols - 1) // cols) * 200), (18, 18, 22)); dr = ImageDraw.Draw(img)
for i, k in enumerate(ids):
    r = DB[k]; tp = f'{out}/th_{k}.jpg'
    if not os.path.exists(tp) and r.get('thumb'): subprocess.run(['curl', '-sS', '-L', '-A', UA["User-Agent"], '--max-time', '30', '-o', tp, r['thumb']])
    try: im = Image.open(tp).convert('RGB'); im.thumbnail((316, 178))
    except Exception: im = Image.new('RGB', (316, 178), (90, 0, 0))
    x, y = (i % cols) * 320, (i // cols) * 200; img.paste(im, (x + 2, y + 2))
    dr.text((x + 3, y + 182), f"{k} {r['dur']}s {r['w']} {r['tags'][:26]}", fill=(255, 255, 0))
img.save(f'{out}/px_{tag}.jpg', quality=80); print(f'{out}/px_{tag}.jpg', len(ids))
