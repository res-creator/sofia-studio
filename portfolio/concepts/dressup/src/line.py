import numpy as np
from PIL import Image,ImageFilter
T='/tmp/claude-0/s/772782054455/scratchpad/turn/'
for V in('','m_'):
  n=Image.open(T+V+'p_norm.png').convert('RGB').filter(ImageFilter.GaussianBlur(.8));a=np.asarray(n).astype(float)
  g=np.zeros(a.shape[:2])
  for c in range(3):
      gy,gx=np.gradient(a[...,c]);g+=np.hypot(gx,gy)
  k=a.shape[1]/1500
  g=np.clip((g-9)/26,0,1)
  rng=np.random.default_rng(3);h,w=g.shape
  def wob(s,seed):
      r=np.random.default_rng(seed);z=Image.fromarray((r.random((h//40+2,w//40+2))*255).astype('uint8')).resize((w,h),3);return (np.asarray(z)/255-.5)*s
  yy,xx=np.mgrid[:h,:w];o=np.zeros_like(g)
  for s,seed,al in((5,1,.95),(9,7,.55)):
      X=np.clip(xx+wob(s,seed),0,w-1).astype(int);Y=np.clip(yy+wob(s,seed+1),0,h-1).astype(int);o=np.maximum(o,g[Y,X]*al)
  o*=.82+.18*rng.random(o.shape)
  p=np.array([233,233,230.]);i=np.array([28,28,34.]);im=p+(i-p)*o[...,None]
  Image.fromarray(im.astype('uint8')).filter(ImageFilter.GaussianBlur(.5)).save(T+V+'p_line.png')
  