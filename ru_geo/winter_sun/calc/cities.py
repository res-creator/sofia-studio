import re,json
s=open('dl/list.txt',encoding='utf-8').read()
rows=[]
for line in s.split('\n'):
    if 'align=left|' not in line: continue
    tail=line.split('align=left|',1)[1]
    m=re.search(r'\[\[([^\]|]+)(?:\|([^\]]+))?\]\]',tail)
    if not m: continue
    tail2=re.sub(r'\{\{efn[^}]*\}\}','',tail)
    cells=tail2.split('||')[1:]
    last=cells[-1] if cells else ''
    last=re.sub(r'\{\{small\|(\d+)\}\}',r'\1',last)
    last=last.split('|')[-1].strip()
    if not re.fullmatch(r'\d+',last): continue
    rows.append((m.group(1),m.group(2) or m.group(1),int(last)))
seen=set();out=[]
for r in rows:
    if r[0] in seen: continue
    seen.add(r[0]);out.append(r)
print(len(out), sum(r[2] for r in out))
json.dump(out,open('rows.json','w'),ensure_ascii=False)
