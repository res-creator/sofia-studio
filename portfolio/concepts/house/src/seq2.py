import sys,time;sys.argv=['x']
exec(open('/tmp/claude-0/s/772782054455/scratchpad/scene.py').read())
import os,json
S='/tmp/claude-0/s/772782054455/scratchpad/fr/'
def go(n,**a):
    if os.path.exists(S+n+'.png'):return
    t=time.time();shoot(S+'tmp.png',**a);os.rename(S+'tmp.png',S+n+'.png');print(n,round(time.time()-t),flush=True)
N=26;ds=[3.4*(1-i/(N-1))**1.25-.42*(i/(N-1)) for i in range(N)];json.dump(ds,open(S+'d.json','w'))
go('end',d=-.42,res=1800,spp=72)
go('dark',d=-.42,res=1300,spp=40,lamp=False)
for i in list(range(N-1,-1,-1)):go(f'{i:02d}',d=ds[i],border=True,res=1000,spp=22)
go('pic',d=-2.22,x=-.118,z=2.097,res=1200,spp=40)
print('DONE',flush=True)
