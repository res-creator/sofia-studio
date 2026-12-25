exec(open('/tmp/claude-0/s/772782054455/scratchpad/shop.py').read().replace('scratchpad/shop/','scratchpad/cut5/'))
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
    m=bpy.data.materials.new('s');m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(O.replace('cut5','shop/hi')+f'scr_{img}.png');b.inputs['Base Color'].default_value=(.0,.0,.0,1);b.inputs['Roughness'].default_value=.12;g=t.nodes.new('ShaderNodeGamma');g.inputs[1].default_value=1.45;t.links.new(i.outputs[0],g.inputs[0]);t.links.new(g.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.88;b.inputs['Specular IOR Level'].default_value=.03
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

W=[a for a in sys.argv[1:] if not a.replace('.','').isdigit()]
def go(n,bg,f,look,d,el=10,az=0,w=1200,h=900,**k):
    if W and n not in W:return
    sc=reset(bg,**k);sc.render.film_transparent=True;bpy.data.objects['bg'].is_shadow_catcher=True;f();shot(n,int(w*K),int(h*K),look,d,el,az,spp=32)
def hero():
    laptop('sit',(0,0,0),-6,2.05,106);phone('leaf',(1.5,-.35,.56),(79,0,-17),1.16);phone('loud',(-1.52,-.3,.56),(79,0,17),1.16)
    place('antique_ceramic_vase_01',-2.35,.35,0,1.3);place('alarm_clock_01',2.3,-.25,-22,.66);place('potted_plant_04',2.45,.75,0,.8);place('lemon',.55,-1.05,40,.17);place('ceramic_vase_02',-2.05,-.55,0,.42)
def heron():
    phone('leaf',(.28,-.35,.66),(79,0,-12),1.36);phone('loud',(-.42,.35,.66),(80,0,14),1.36);place('alarm_clock_01',.92,-.5,-22,.5);place('ceramic_vase_02',-.82,-.45,0,.42);place('lemon',-.42,-.75,40,.14)
P_='#ffb3cf'
go('hero',P_,hero,(0,0,.66),8.7,9,w=1500,h=640)
go('heron',P_,heron,(.04,0,.6),4.9,9,w=700,h=760)
go('c1','#d8462a',lambda:(laptop('sit',(.1,-.1,0),-22,1.7),place('wooden_stool_01',-1.05,.7,10,1.0),place('ceramic_vase_01',-1.05,.7,0,.5,z=.985)),(-.08,0,.58),5.3,13)
go('c2','#b9cfa6',lambda:(phone('leaf',(.38,-.25,.52),(78,0,-20),1.08),place('potted_plant_02',-.45,.3,30,1.25),place('potted_plant_04',1.05,.45,0,.6)),(.1,0,.58),4.3,9)
go('c3','#f3b743',lambda:(tablet('clock',(-.35,0,.47),(76,0,14),1.35),place('alarm_clock_01',.85,-.1,-24,.85)),(.08,0,.46),4.3,10)
go('c4','#a79cf0',lambda:(phone('loud',(-.25,-.5,.5),(77,0,16),1.05),place('boombox',.25,.55,-10,.95)),(.1,0,.53),4.1,9)
go('c5','#9cc3dc',lambda:(tablet('tea',(.3,.3,.5),(74,0,-14),1.4),place('tea_set_01',.45,-.35,-6,.45),place('lemon',.3,-.62,40,.16)),(.1,0,.44),4.7,13)
go('c6','#e6d3bd',lambda:(laptop('clay',(-.12,-.1,0),20,1.65),place('antique_ceramic_vase_01',1.1,.5,0,1.15),place('ceramic_vase_02',.95,-.35,0,.42)),(.1,0,.52),5,13)
print('DONE')
