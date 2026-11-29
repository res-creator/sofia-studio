"""Search Pixabay videos (key from env PIXABAY_API_KEY). Usage: python3 tools/pixabay_search.py "query" [n=8]
Prints id, duration, largest size, tags, page url and the large-file url (for footage.json `download`)."""
import json, os, sys, urllib.parse, urllib.request
q = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 8
u = "https://pixabay.com/api/videos/?" + urllib.parse.urlencode({"key": os.environ["PIXABAY_API_KEY"], "q": q, "per_page": max(3, n), "safesearch": "true"})
d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "curl/8.5.0"}), timeout=30))
for h in d["hits"][:n]:
    v = h["videos"]; big = v.get("large") if v.get("large", {}).get("url") else v["medium"]
    print(f'{h["id"]}\t{h["duration"]}s\t{big["width"]}x{big["height"]}\t{h["tags"]}\t{h["pageURL"]}\t{big["url"]}\t{v["tiny"]["url"]}')
