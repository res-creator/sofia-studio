import json,math,datetime as dt
from zoneinfo import ZoneInfo
rows=json.load(open('rows.json'))
geo={}
for l in open('dl/cities15000.txt',encoding='utf-8'):
    f=l.rstrip('\n').split('\t')
    if f[8]!='RU' and f[8]!='UA': continue
    names=set([f[1],f[2]]+f[3].split(','))
    for n in names:
        if n not in geo or int(f[14])>geo[n][3]:
            geo[n]=(float(f[4]),float(f[5]),f[17],int(f[14]),f[8])
def sunrise_utc(lat,lon,date,zen=90.833):
    # NOAA algorithm, returns minutes UTC
    N=date.timetuple().tm_yday
    for it in range(3):
        g=2*math.pi/365*(N-1+(12-0)/24)
    def calc(tmin):
        g=2*math.pi/365*(N-1+(tmin/60-12)/24)
        eqt=229.18*(0.000075+0.001868*math.cos(g)-0.032077*math.sin(g)-0.014615*math.cos(2*g)-0.040849*math.sin(2*g))
        dec=0.006918-0.399912*math.cos(g)+0.070257*math.sin(g)-0.006758*math.cos(2*g)+0.000907*math.sin(2*g)-0.002697*math.cos(3*g)+0.00148*math.sin(3*g)
        c=(math.cos(math.radians(zen))/(math.cos(math.radians(lat))*math.cos(dec))-math.tan(math.radians(lat))*math.tan(dec))
        if c>1: return None,eqt
        ha=math.degrees(math.acos(c))
        return 720-4*(lon+ha)-eqt, eqt
    t=360.0
    for _ in range(3):
        r,eqt=calc(t)
        if r is None: return None,eqt
        t=r
    return t,eqt
def noon_utc(lon,date):
    _,eqt=sunrise_utc(0,lon,date)
    return 720-4*lon-eqt
D=dt.date(2026,12,21)
out=[];miss=[]
for title,name,pop in rows:
    key=name.split(' (')[0]
    g=geo.get(key) or geo.get(title.split(' (')[0])
    if not g: miss.append(name);continue
    lat,lon,tz,_,cc=g
    z=ZoneInfo(tz)
    off_now=z.utcoffset(dt.datetime(2026,12,21,12))/dt.timedelta(hours=1)
    off_12=z.utcoffset(dt.datetime(2012,12,21,12))/dt.timedelta(hours=1)
    sr,_=sunrise_utc(lat,lon,D)
    nn=noon_utc(lon,D)
    out.append(dict(city=name,pop=pop,lat=lat,lon=lon,tz=tz,off_now=off_now,off_12=off_12,
        sr_now=None if sr is None else sr/60+off_now, sr_12=None if sr is None else sr/60+off_12,
        noon_now=nn/60+off_now, noon_12=nn/60+off_12))
json.dump(out,open('sun.json','w'),ensure_ascii=False,indent=0)
print('missing',miss)
