import subprocess, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
F='/home/user/sofia-studio/whyhow/ep20_keywest/footage/'
W,H,FPS=1280,720,30
A=Image.open(F+'cm_caroline_street.jpg').convert('RGB')
B1=Image.open(F+'cm_bahia_honda_old_road.jpg').convert('RGB'); B2=Image.open(F+'cm_bahia_honda_rail_bridge.jpg').convert('RGB')
def cover(im,w,h):
    s=max(w/im.width,h/im.height); im=im.resize((math.ceil(im.width*s),math.ceil(im.height*s)),Image.LANCZOS)
    x=(im.width-w)//2; y=(im.height-h)//2; return im.crop((x,y,x+w,y+h))
BASE=cover(A,W*2,H*2)  # hi-res for zooms
def view(z,cx=0.5,cy=0.5,src=BASE):
    w,h=src.width/z,src.height/z; x=cx*src.width-w/2; y=cy*src.height-h/2
    x=max(0,min(src.width-w,x)); y=max(0,min(src.height-h,y))
    return src.resize((W,H),Image.LANCZOS,box=(x,y,x+w,y+h))
try: font=ImageFont.truetype('/home/user/sofia-studio/whyhow/atlaskit/fonts/Anton-Regular.ttf',64)
except: font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',56)
YEL=(255,214,10)
def label(im,t):
    d=ImageDraw.Draw(im); d.rectangle([30,30,30+d.textlength(t,font=font)+40,120],fill=(0,0,0)); d.text((50,34),t,font=font,fill=YEL); return im
ease=lambda u:1-(1-u)**3
frames=[]
def clip(n,fn,lab):
    for i in range(n): frames.append(label(fn(i/(n-1)),lab))
S=FPS*4
clip(S,lambda u:view(1.0),'0  NOW: STILL')
clip(S,lambda u:view(1.18-0.18*ease(u)),'A  SLOW PULL-BACK')
clip(S,lambda u:view(1.0) if u<0.5 else view(1.45,0.62,0.55),'B  PUNCH-IN CUT')
def spot(u):
    im=view(1.0); k=min(1,u/0.35); dark=ImageEnhance.Brightness(im).enhance(1-0.55*k)
    m=Image.new('L',(W,H),0); cx,cy,r=int(W*0.62),int(H*0.55),170; ImageDraw.Draw(m).ellipse([cx-r,cy-r,cx+r,cy+r],fill=255); m=m.filter(ImageFilter.GaussianBlur(25))
    out=Image.composite(im,dark,m); d=ImageDraw.Draw(out); ang=360*min(1,u/0.45)
    d.arc([cx-r,cy-r,cx+r,cy+r],-90,-90+ang,fill=YEL,width=8); return out
clip(S,spot,'C  SPOTLIGHT + CIRCLE')
BG=view(1.0).filter(ImageFilter.GaussianBlur(30)); BG=ImageEnhance.Brightness(BG).enhance(0.55)
def card(u):
    k=min(1,u/0.25); s=0.78*(0.9+0.1*ease(k)); im=BG.copy(); cw,ch=int(W*s),int(H*s)
    c=view(1.0).resize((cw,ch),Image.LANCZOS); x,y=(W-cw)//2,(H-ch)//2
    sh=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(sh).rectangle([x+12,y+16,x+cw+12,y+ch+16],fill=(0,0,0,150)); sh=sh.filter(ImageFilter.GaussianBlur(14))
    im=Image.alpha_composite(im.convert('RGBA'),sh).convert('RGB'); ImageDraw.Draw(im).rectangle([x-6,y-6,x+cw+6,y+ch+6],fill=(255,255,255))
    im.paste(c,(x,y)); return im
clip(S,card,'D  PHOTO CARD POP-IN')
P1,P2=cover(B1,W,H),cover(B2,W,H)
def wipe(u):
    k=0 if u<0.3 else ease(min(1,(u-0.3)/0.4)); x=int(W*k); im=P1.copy(); im.paste(P2.crop((0,0,x,H)),(0,0))
    d=ImageDraw.Draw(im)
    if 0<x<W: d.rectangle([x-3,0,x+3,H],fill=YEL)
    return im
clip(S,wipe,'E  THEN / NOW WIPE')
def multi(u):
    i=0 if u<0.34 else (1 if u<0.67 else 2); return [view(1.0),view(1.5,0.3,0.5),view(1.5,0.72,0.6)][i]
clip(S,multi,'F  3 STILL CROPS (DOC CUTS)')
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','23','motion_demo.mp4'],stdin=subprocess.PIPE)
for f in frames: p.stdin.write(f.tobytes())
p.stdin.close(); p.wait(); print(len(frames)/FPS,'s')
