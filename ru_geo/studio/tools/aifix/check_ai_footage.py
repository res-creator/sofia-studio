import json,os,re,time,urllib.request
key=os.environ.get('PIXABAY_API_KEY')
if not key:
    for p in ['.env','ru_geo/.env','ru_geo/studio/.env']:
        if os.path.exists(p):
            for l in open(p):
                if l.startswith('PIXABAY_API_KEY='): key=l.split('=',1)[1].strip()
assert key, 'no key'
d=json.load(open('ru_geo/studio/footage.json'))
items=[]
for sec in ['clips','photos','images','images_b4','assets']:
    v=d.get(sec); 
    if not v: continue
    it=v.items() if isinstance(v,dict) else enumerate(v)
    for k,e in it:
        if not isinstance(e,dict): continue
        s=json.dumps(e)
        if 'pixabay' not in s.lower(): continue
        m=re.search(r'pixabay\.com/(videos|photos)/[^"]*?-(\d+)/?"',s) or re.search(r'id-(\d+)',s)
        if not m: continue
        typ='videos' if ('/videos/' in s or 'cdn.pixabay.com/video' in s) else 'photos'
        pid=m.groups()[-1]
        items.append((sec,e.get('name',k),e.get('local',''),typ,pid))
seen={}
ai=[]
for sec,name,loc,typ,pid in items:
    if (typ,pid) not in seen:
        url=f"https://pixabay.com/api/{'videos/' if typ=='videos' else ''}?key={key}&id={pid}"
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0"}),timeout=20)); h=r.get('hits',[])
            seen[(typ,pid)]= h[0].get('isAiGenerated') if h else 'missing'
        except Exception as ex: seen[(typ,pid)]='err:'+type(ex).__name__
        time.sleep(0.7)
    f=seen[(typ,pid)]
    if f is True or (isinstance(f,str)): ai.append((f,sec,name,loc,typ,pid))
print('checked',len(seen),'unique ids,',len(items),'entries')
for a in ai: print(a)
