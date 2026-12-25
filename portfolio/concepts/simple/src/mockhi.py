exec(open('/tmp/claude-0/s/772782054455/scratchpad/shop.py').read().replace('scratchpad/shop/','scratchpad/shop/hi/'))
import bmesh
from mathutils import Matrix
K=float(sys.argv[-1]) if sys.argv[-1].replace('.','').isdigit() else 1
def mt(n,c,rough=.4,metal=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;return m
def rr(w,h,r,n=10):
    return [(sx*(w/2-r)+r*math.cos(R(a0+90*i/n)),sy*(h/2-r)+r*math.sin(R(a0+90*i/n))) for sx,sy,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)) for i in range(n+1)]
def plate(w,h,r,t,m,z=0,par=None,bev=.006):
    p=rr(w,h,r);n=len(p);vs=[(x,y,z) for x,y in p]+[(x,y,z+t) for x,y in p];fs=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    me=bpy.data.meshes.new('p');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('p',me);bpy.context.scene.collection.objects.link(o);me.materials.append(m);o.parent=par
    if bev:q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=4;q.limit_method='ANGLE'
    return o
def screen(w,h,r,img,z,par):
    p=rr(w,h,r);me=bpy.data.meshes.new('s');me.from_pydata([(x,y,z) for x,y in p],[],[tuple(range(len(p)))]);u=me.uv_layers.new()
    for l in me.loops:x,y=p[l.vertex_index];u.data[l.index].uv=(x/w+.5,y/h+.5)
    m=bpy.data.materials.new('s');m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(O+f'scr_{img}.png');b.inputs['Base Color'].default_value=(.0,.0,.0,1);b.inputs['Roughness'].default_value=.12;g=t.nodes.new('ShaderNodeGamma');g.inputs[1].default_value=1.45;t.links.new(i.outputs[0],g.inputs[0]);t.links.new(g.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.88;b.inputs['Specular IOR Level'].default_value=.22
    o=bpy.data.objects.new('s',me);bpy.context.scene.collection.objects.link(o);me.materials.append(m);o.parent=par
def emp(loc,rot):
    e=bpy.data.objects.new('e',None);bpy.context.scene.collection.objects.link(e);e.location=loc;e.rotation_euler=[R(a) for a in rot];return e
def phone(img,loc,rot,h=1):
    e=emp(loc,rot);w=h*.5;plate(w,h,.075*h,.045*h,mt('b',(.012,.012,.014),.25,.6),0,e,.012*h);screen(w*.93,h*.963,.06*h,img,.0465*h,e);plate(w*.24,.024*h,.0119*h,.0006,mt('n',(0,0,0)),.047*h,e,0).location=(0,h*.445,0);return e
def laptop(img,loc,rot,w=1.5,open_=108):
    e=emp(loc,(0,0,rot));al=mt('al',(.62,.62,.61),.3,.9);dk=mt('k',(.03,.03,.032),.5);d=w*.66
    plate(w,d,.035*w,.022*w,al,0,e);plate(w*.86,d*.42,.01*w,.001,dk,.0222*w,e,0).location=(0,d*.16,0);plate(w*.34,d*.3,.012*w,.0008,mt('t',(.5,.5,.49),.35,.8),.0222*w,e,0).location=(0,-d*.27,0)
    km=mt('key',(.014,.014,.016),.55)
    for r_ in range(5):
        n_=[14,14,13,12,9][r_];kw=.82*w/14
        xs=[(i-(n_-1)/2)*(.82*w/n_) for i in range(n_)]
        for i,x_ in enumerate(xs):
            ww=.82*w/n_*.86
            if r_==4:
                if i in(3,5):continue
                if i==4:ww=.82*w/n_*2.86
            plate(ww,d*.42/5*.8,.004*w,.0022*w,km,.0228*w,e,0).location=(x_,d*.16+d*.42*(.4-r_*.2)*.96,0)
    h=emp((0,d/2-.004*w,.024*w),(180-open_,0,0));h.parent=e;s=emp((0,w*.33,0),(0,0,0));s.parent=h;s.rotation_euler=(0,0,0)
    # lid lies on the base when open_=0: hinge along x, lid goes up
    h.rotation_euler=(R(180-(180-open_)),0,0);s.location=(0,-w*.33,0) if 0 else (0,w*.33,0)
    h.rotation_euler=(R(180-open_),0,0);plate(w,w*.655,.035*w,.014*w,al,-.014*w,s);plate(w*.985,w*.64,.03*w,.001,dk,.0002,s,0);screen(w*.95,w*.594,.01*w,img,.0016*w,s);return e
def tablet(img,loc,rot,w=1.2):
    e=emp(loc,rot);h=w*.765;plate(w,h,.05*w,.03*w,mt('b',(.012,.012,.014),.25,.6),0,e,.008*w);screen(w*.945,h*.932,.028*w,img,.031*w,e);return e
def go(n,bg,f,look,d,el=10,az=0,**k):
    if os.path.exists(O+n+'.png'):return
    reset(bg,**k);f();shot(n,int(1200*K),int(900*K),look,d,el,az,spp=32)
go('m1','#b8452c',lambda:(laptop('sit',(.1,-.1,0),-22,1.7),place('wooden_stool_01',-1.15,.7,10,1.0),place('ceramic_vase_01',-1.15,.7,0,.5,z=1.0)),(0,0,.55),4.6,13)
go('m2','#a9bd9a',lambda:(phone('leaf',(.38,-.25,.52),(78,0,-20),1.08),place('potted_plant_02',-.45,.3,30,1.25),place('potted_plant_04',1.05,.45,0,.6)),(.1,0,.58),4.1,9)
go('m3','#e0a72e',lambda:(tablet('clock',(-.35,0,.47),(76,0,14),1.35),place('alarm_clock_01',.85,-.1,-24,.85)),(.08,0,.46),4,10)
go('m4','#8f86d6',lambda:(phone('loud',(-.25,-.5,.5),(77,0,16),1.05),place('boombox',.25,.55,-10,.95)),(.05,0,.53),4.1,9)
go('m5','#7d9db5',lambda:(tablet('tea',(.35,.25,.5),(74,0,-14),1.4),place('tea_set_01',.55,-.35,-6,.5),place('lemon',.35,-.62,40,.18)),(-.08,0,.44),4,13)
go('m6','#d8c3ab',lambda:(laptop('clay',(-.12,-.1,0),20,1.65),place('antique_ceramic_vase_01',1.1,.5,0,1.15),place('ceramic_vase_02',.95,-.35,0,.42)),(.1,0,.52),4.5,13)
print('DONE')
