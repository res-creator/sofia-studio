import math
def sunrise_utc(lat,lon,date,zen=90.833):
    N=date.timetuple().tm_yday
    def calc(tmin,sign):
        g=2*math.pi/365*(N-1+(tmin/60-12)/24)
        eqt=229.18*(0.000075+0.001868*math.cos(g)-0.032077*math.sin(g)-0.014615*math.cos(2*g)-0.040849*math.sin(2*g))
        dec=0.006918-0.399912*math.cos(g)+0.070257*math.sin(g)-0.006758*math.cos(2*g)+0.000907*math.sin(2*g)-0.002697*math.cos(3*g)+0.00148*math.sin(3*g)
        c=(math.cos(math.radians(zen))/(math.cos(math.radians(lat))*math.cos(dec))-math.tan(math.radians(lat))*math.tan(dec))
        if c>1: return None
        ha=math.degrees(math.acos(c))
        return 720-4*(lon+sign*ha)-eqt
    out=[]
    for sign in (1,-1):
        t=720-sign*240
        for _ in range(3):
            r=calc(t,sign)
            if r is None: return None,None
            t=r
        out.append(t)
    return out
def hm(m):
    m=round(m)%1440;return f'{m//60}:{m%60:02d}'
