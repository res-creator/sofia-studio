import json,datetime as dt,importlib.util
spec=importlib.util.spec_from_file_location('s','sun.py')
import math
exec(open('sun.py').read().split('D=dt.date')[0])
o=json.load(open('sun.json'))
D=dt.date(2026,12,21)
def fix(name,lat,lon,tz,pop):
    from zoneinfo import ZoneInfo
    z=ZoneInfo(tz);on=z.utcoffset(dt.datetime(2026,12,21,12))/dt.timedelta(hours=1);o12=z.utcoffset(dt.datetime(2012,12,21,12))/dt.timedelta(hours=1)
    sr,_=sunrise_utc(lat,lon,D);nn=noon_utc(lon,D)
    return dict(city=name,pop=pop,lat=lat,lon=lon,tz=tz,off_now=on,off_12=o12,sr_now=None if sr is None else sr/60+on,sr_12=None if sr is None else sr/60+o12,noon_now=nn/60+on,noon_12=nn/60+o12)
o=[x for x in o if x['city']!='Ставрополь']+[fix('Ставрополь',45.04,41.97,'Europe/Moscow',563),fix('Мурино',60.05,30.44,'Europe/Moscow',116)]
json.dump(o,open('sun_final.json','w'),ensure_ascii=False,indent=0)
tot=sum(x['pop'] for x in o)
def cnt(f): return sum(x['pop'] for x in o if f(x))
polar=cnt(lambda x:x['sr_now'] is None)
print('total k',tot,'polar',polar,[x['city'] for x in o if x['sr_now'] is None])
for th in (9,9.5,10,10.5,11):
    a=cnt(lambda x:x['sr_now'] is not None and x['sr_now']>=th)
    b=cnt(lambda x:x['sr_now'] is not None and x['sr_now']+1>=th)
    print(f'sunrise>= {th}: now {a} ({a/tot:.0%})  +1h {b} ({b/tot:.0%})')
def hm(h):
    m=round(h*60);return f'{m//60}:{m%60:02d}'
print('latest sunrise now:',[(x['city'],hm(x['sr_now'])) for x in sorted([x for x in o if x['sr_now']],key=lambda x:-x['sr_now'])[:8]])
print('earliest:',[(x['city'],hm(x['sr_now'])) for x in sorted([x for x in o if x['sr_now']],key=lambda x:x['sr_now'])[:5]])
print('latest solar noon:',[(x['city'],hm(x['noon_now'])) for x in sorted(o,key=lambda x:-x['noon_now'])[:8]])
print('earliest solar noon:',[(x['city'],hm(x['noon_now'])) for x in sorted(o,key=lambda x:x['noon_now'])[:5]])
# population-weighted mean sunrise
w=[x for x in o if x['sr_now']]; m=sum(x['sr_now']*x['pop'] for x in w)/sum(x['pop'] for x in w); print('mean sunrise',hm(m))
# daylength for SPb
for c in ('Санкт-Петербург','Москва','Новосибирск','Архангельск','Петрозаводск','Северодвинск','Калининград','Псков'):
    x=[y for y in o if y['city']==c][0]
    print(c,'sr',hm(x['sr_now']),'+1',hm(x['sr_now']+1),'noon',hm(x['noon_now']),'set',hm(2*x['noon_now']-x['sr_now']),'set+1',hm(2*x['noon_now']-x['sr_now']+1))
