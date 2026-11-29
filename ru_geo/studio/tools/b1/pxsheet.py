"""Pixabay video search -> labeled thumbnail contact sheet (tiny thumbnails) + tsv. Skips AI-generated hits.
Usage: python3 tools/b1/pxsheet.py <outdir> "query" [n=12] [image]"""
import json, os, sys, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw
out, q = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 12
img = len(sys.argv) > 4 and sys.argv[4] == 'image'
os.makedirs(out, exist_ok=True)
H = {"User-Agent": "curl/8.5.0"}
base = "https://pixabay.com/api/" + ("" if img else "videos/")
p = {"key": os.environ["PIXABAY_API_KEY"], "q": q, "per_page": max(3, min(50, n + 6)), "safesearch": "true"}
if img: p["image_type"] = "photo"
d = json.load(urllib.request.urlopen(urllib.request.Request(base + "?" + urllib.parse.urlencode(p), headers=H), timeout=30))
hits = [h for h in d["hits"] if not h.get("isAiGenerated") and "ai generated" not in h["tags"] and "ai created" not in h["tags"]][:n]
W, Hh = 320, 180
sheet = Image.new("RGB", (W * 4, (Hh + 18) * ((len(hits) + 3) // 4)), "black"); dr = ImageDraw.Draw(sheet)
slug = q.replace(" ", "_")
with open(os.path.join(out, slug + ".tsv"), "w") as f:
    for i, h in enumerate(hits):
        if img:
            th = h["webformatURL"]; big = h.get("largeImageURL"); dims = f'{h["imageWidth"]}x{h["imageHeight"]}'; dur = ''
        else:
            v = h["videos"]; b = v["large"] if v.get("large", {}).get("url") else v["medium"]
            th = v["tiny"]["thumbnail"]; big = b["url"]; dims = f'{b["width"]}x{b["height"]}'; dur = f'{h["duration"]}s'
        f.write(f'{h["id"]}\t{dur}\t{dims}\t{h["user"]}\t{h["tags"]}\t{h["pageURL"]}\t{big}\n')
        try:
            im = Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(th, headers=H), timeout=30).read())).convert("RGB")
            im.thumbnail((W, Hh)); sheet.paste(im, ((i % 4) * W, (i // 4) * (Hh + 18)))
        except Exception as e: pass
        dr.text(((i % 4) * W + 4, (i // 4) * (Hh + 18) + Hh + 2), f'{h["id"]} {dur} {dims}', fill="yellow")
sheet.save(os.path.join(out, slug + ".jpg"), quality=80); print(os.path.join(out, slug + ".jpg"), len(hits))
