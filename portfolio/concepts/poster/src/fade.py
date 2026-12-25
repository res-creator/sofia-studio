import numpy as np,sys,glob,os
from PIL import Image
O='/tmp/claude-0/s/772782054455/scratchpad/'
for n in ['hero','heron','c1','c2','c3','c4','c5','c6']:
    f=O+f'cut5/{n}.png'
    if not os.path.exists(f):f=O+f'cut5/lo/{n}.png'
    a=np.asarray(Image.open(f).convert('RGBA')).astype(float);h,w=a.shape[:2];al=a[...,3]/255
    s=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
    x=np.arange(w)/w;y=np.arange(h)/h
    r=s(y/.3)[:,None]*(1 if n[0]=='h' else (s(x/.16)*s((1-x)/.08))[None,:]*s((1-y)/.12)[:,None])
    solid=s((al-.55)/.3);a[...,3]=255*(al*solid+np.maximum(0,al-.012)*(1-solid)*r)
    Image.fromarray(a.round().astype('uint8')).save(O+f's5/i/{n}.webp',quality=86,method=6);print(n,w,h,round(os.path.getsize(O+f's5/i/{n}.webp')/1e3),'lo' if '/lo/' in f else '')
