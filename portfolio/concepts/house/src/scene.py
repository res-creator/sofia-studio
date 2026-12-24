import bpy,math,random,sys,os
from mathutils import Vector
P='/tmp/claude-0/s/772782054455/scratchpad/ph/';random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def mat(n,col=None,tex=None,scale=1,rough=.6,tint=None,nor=.6):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=rough
    if col:b.inputs['Base Color'].default_value=(*col,1)
    if tex:
        co=t.nodes.new('ShaderNodeTexCoord');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(scale,)*3;t.links.new(co.outputs['Object'],mp.inputs[0])
        def im(s,non=0):
            i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(P+f'tex/{tex}_{s}.jpg');i.projection='BOX';i.projection_blend=.1;t.links.new(mp.outputs[0],i.inputs[0])
            if non:i.image.colorspace_settings.name='Non-Color'
            return i.outputs[0]
        c=im('Diffuse')
        if tint:
            x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type='MULTIPLY';x.inputs[0].default_value=1;t.links.new(c,x.inputs[6]);x.inputs[7].default_value=(*tint,1);c=x.outputs[2]
        t.links.new(c,b.inputs['Base Color'])
        if os.path.exists(P+f'tex/{tex}_Rough.jpg'):t.links.new(im('Rough',1),b.inputs['Roughness'])
        if os.path.exists(P+f'tex/{tex}_nor_gl.jpg'):
            bu=t.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=nor*.35;bu.inputs['Distance'].default_value=.004;g=t.nodes.new('ShaderNodeRGBToBW');t.links.new(im('Diffuse'),g.inputs[0]);t.links.new(g.outputs[0],bu.inputs['Height']);t.links.new(bu.outputs[0],b.inputs['Normal'])
    return m
def box(x0,y0,z0,x1,y1,z1,m,bev=0,name='b'):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));o=bpy.context.object;o.scale=(x1-x0,y1-y0,z1-z0);o.name=name
    bpy.ops.object.transform_apply(location=False,rotation=False);o.data.materials.append(m)
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=3
    return o
def model(n,x,y,z,rot=0,s=1):
    a=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=P+f'{n}/{n}.gltf');new=[o for o in bpy.data.objects if o not in a]
    e=bpy.data.objects.new(n,None);sc.collection.objects.link(e)
    for o in new:
        if o.parent is None:o.parent=e
    e.location=(x,y,z);e.rotation_euler[2]=math.radians(rot);e.scale=(s,)*3;return e,new
def lathe(prof,m,loc,n=64):
    vs=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z) for r,z in prof for i in range(n)]
    fs=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]
    me=bpy.data.meshes.new('l');me.from_pydata(vs,[],fs);me.shade_smooth();o=bpy.data.objects.new('l',me);sc.collection.objects.link(o);me.materials.append(m);o.location=loc;return o
W=2.0;D=3.15;H=2.95
wall=mat('wall',tex='yellow_plaster',scale=.5,tint=(.95,.80,.62));floor=mat('floor',tex='herringbone_parquet',scale=.7,tint=(.72,.55,.42));wood=mat('wood',tex='mocha_oak_veneer',scale=.8,tint=(.32,.15,.075),rough=.4);cream=mat('cream',(.62,.52,.38),rough=.5)
floor_o=box(-W,-.1,-.1,W,D,0,floor);box(-W,D,0,W,D+.1,H,wall);box(-W-.1,0,0,-W,D,H,wall);box(W,0,0,W+.1,D,H,wall);box(-W,0,H,W,D,H+.1,cream)
# front wall with the window opening (1.10 x 1.77, centre z 1.55)
a,b,c,d=-.55,.55,.73,2.372
for q in [(-W,-.12,0,a,0,H),(b,-.12,0,W,0,H),(a,-.12,0,b,0,c),(a,-.12,d,b,0,H)]:box(*q,wall)
for y0,z0,z1,t in [(D,0,.15,.02)]:
    box(-W,D-.02,0,W,D,.16,wood,.004);box(-W,0,0,-W+.02,D,.16,wood,.004);box(W-.02,0,0,W,D,.16,wood,.004)
for k,(h,t) in enumerate([(.05,.09),(.05,.055),(.03,.03)]):
    z=H-sum([.05,.05,.03][:k+1]);box(-W,D-t,z,W,D,z+h,cream,.006);box(-W,0,z,-W+t,D,z+h,cream,.006);box(W-t,0,z,W,D,z+h,cream,.006)
# door
dx=1.28;box(dx-.42,D-.035,.02,dx+.42,D-.005,2.08,wood,.003)
for s in(-1,1):box(dx+s*.47-.055,D-.06,0,dx+s*.47+.055,D,2.14,wood,.008)
box(dx-.56,D-.07,2.09,dx+.56,D,2.22,wood,.01)
for z0,z1 in[(.18,.82),(.95,1.94)]:
    for x0,x1 in[(-.35,-.03),(.03,.35)]:
        box(dx+x0,D-.047,z0,dx+x1,D-.03,z1,wood,.008);box(dx+x0+.04,D-.058,z0+.04,dx+x1-.04,D-.04,z1-.04,wood,.012)
brass=mat('brass',(.7,.45,.14),rough=.25);brass.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=1
bpy.ops.mesh.primitive_uv_sphere_add(radius=.03,location=(dx-.37,D-.1,1.0));bpy.context.object.data.materials.append(brass);bpy.ops.object.shade_smooth()
# furniture
model('GothicCommode_01',-.12,D-.32,0);top=1.212
model('vintage_grandfather_clock_01',-1.22,D-.42,0,0,.98)
for i,y in enumerate([1.05,2.0]):
    model('wooden_bookshelf_worn',-W+.31,y,0,90,.66)
model('ArmChair_01',1.3,2.05,0,-42);model('side_table_01',-1.0,1.72,0,8,.8);model('potted_plant_02',-1.0,1.72,.44,20,.62)
model('fancy_picture_frame_02',-.12,D-.05,2.08,0,.92)
model('mantel_clock_01',.33,D-.27,top,-8,.62)if 0 else None
model('round_spectacles',.02,D-.52,top,25,.95);model('standing_picture_frame_01',.36,D-.2,top,-14,.9)
for o in bpy.data.objects:
    if o.type=='MESH' and 'clock' in (o.parent.name if o.parent else o.name).lower():
        print('CLK',o.name,[m.name for m in o.data.materials])
        for m in o.data.materials:
            if 'glass' in m.name.lower():
                t=m.node_tree;tb=t.nodes.new('ShaderNodeBsdfTransparent');ou=[n for n in t.nodes if n.type=='OUTPUT_MATERIAL'][0];t.links.new(tb.outputs[0],ou.inputs[0])
# books
cols=[(.32,.05,.04),(.05,.12,.17),(.42,.28,.10),(.10,.16,.09),(.50,.42,.30),(.16,.07,.05),(.22,.20,.19),(.45,.16,.06),(.07,.07,.12),(.36,.30,.20)]
cov=[mat(f'c{i}',c,rough=.62) for i,c in enumerate(cols)];paper=mat('paper',(.72,.64,.48),rough=.9)
def book(l,w,t,m,gilt=True):
    a=[box(-l/2,-w/2,0,l/2,w/2,.003,m,.001),box(-l/2,-w/2,t-.003,l/2,w/2,t,m,.001),box(-l/2,-w/2,0,l/2,-w/2+.004,t,m,.0015),box(-l/2+.004,-w/2+.004,.003,l/2-.004,w/2-.005,t-.003,paper)]
    if gilt:
        for x in(-.36,-.30,.30,.36):a.append(box(x*l-.0015,-w/2-.0006,.002,x*l+.0015,-w/2+.001,t-.002,brass))
    e=bpy.data.objects.new('book',None);sc.collection.objects.link(e)
    for o in a:o.parent=e
    return e
z=top
for l,w,t,ci,r in[(.29,.21,.042,1,3),(.27,.20,.034,0,-4),(.27,.19,.046,3,2),(.25,.18,.028,4,-7),(.235,.165,.036,7,5),(.21,.15,.024,2,-12)]:
    e=book(l,w,t,cov[ci]);e.location=(.12,D-.34,z);e.rotation_euler[2]=math.radians(r);z+=t
z=top
for l,w,t,ci,r in[(.22,.16,.03,5,14),(.2,.15,.026,9,4)]:
    e=book(l,w,t,cov[ci]);e.location=(-.23,D-.42,z);e.rotation_euler[2]=math.radians(r);z+=t
# shelves: rows of standing books (spine towards the room)
sh=[o for o in bpy.data.objects if 'bookshelf' in o.name and o.type=='MESH'];bpy.context.view_layer.update()
import numpy as np
def levels(o):
    zs={}
    for p in o.data.polygons:
        n=(o.matrix_world.to_3x3()@p.normal).normalized()
        if n.z>.9:
            cz=round((o.matrix_world@p.center).z,2);zs[cz]=zs.get(cz,0)+p.area
    return sorted(z for z,a in zs.items() if a>.08*max(zs.values())*1)
for o in sh:
    lv=levels(o);keep=[]
    for q in lv:
        if not keep or q-keep[-1]>.12:keep.append(q)
        else:keep[-1]=max(keep[-1],q)
    bb=[o.matrix_world@Vector(c) for c in o.bound_box];y0=min(v.y for v in bb)+.05;y1=max(v.y for v in bb)-.05;xf=max(v.x for v in bb);print('shelf',keep,y0,y1,xf)
    for k,zz in enumerate(keep[:-1]):
        y=y0;gap=keep[k+1]-zz
        while y<y1-.05:
            t=random.uniform(.016,.045);h=min(gap-.045,random.uniform(.17,.235));dp=random.uniform(.12,.17)
            if random.random()<.06:y+=random.uniform(.05,.12);continue
            m=random.choice(cov);bx=box(xf-.035-dp,y,zz,xf-.035-random.uniform(0,.02),y+t,zz+h,m,.0025)
            if random.random()<.5:box(xf-.036-.0,y+.002,zz+h*.8,xf-.0345,y+t-.002,zz+h*.82,brass)
            y+=t+.0012
# rug
rug=mat('rug',tex='quatrefoil_jacquard_fabric',scale=1.2,tint=(.42,.2,.18));rd=mat('rd',tex='velour_velvet',scale=1,tint=(.25,.12,.14));gold=mat('gold',(.42,.27,.12),rough=.95)
box(-1.05,.55,0,1.25,2.62,.008,rd,.003);box(-.93,.67,.008,1.13,2.5,.0105,gold);box(-.905,.695,.0105,1.105,2.475,.0125,rug)
# lamp
glaze=mat('glaze',(.72,.42,.08),rough=.18);shade=mat('shade',(.93,.74,.42),rough=.9);L=(-.46,D-.33,top)
lathe([(.0,0),(.062,0),(.064,.012),(.05,.02),(.075,.07),(.092,.12),(.088,.165),(.06,.205),(.03,.225),(.026,.245),(.012,.25),(.012,.30)],glaze,L)
sb=shade.node_tree.nodes['Principled BSDF'];sb.inputs['Transmission Weight'].default_value=0
t=shade.node_tree;tr=t.nodes.new('ShaderNodeBsdfTranslucent');tr.inputs[0].default_value=(.95,.72,.36,1);mx=t.nodes.new('ShaderNodeMixShader');mx.inputs[0].default_value=.55;out=t.nodes['Material Output'];t.links.new(sb.outputs[0],mx.inputs[1]);t.links.new(tr.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],out.inputs[0])
lathe([(.185,.27),(.115,.52)],shade,L,96);lathe([(.187,.268),(.189,.278),(.184,.28)],gold,L,96);lathe([(.117,.513),(.118,.523),(.113,.524)],gold,L,96)
# curtains
cur=mat('cur',(.80,.66,.46),rough=.95)
for s in(-1,1):
    n=70;m=24;vs=[];fs=[]
    for j in range(m+1):
        v=j/m;zc=2.62-v*2.55;pinch=.5-.26*math.sin(min(1,v/.62)*math.pi/2)+.05*max(0,v-.62)
        for i in range(n+1):
            u=i/n;x=.74-u*pinch;vs.append((s*x,.13+.028*math.sin(u*42+v*1.5)+.01*math.sin(u*97),zc))
    for j in range(m):
        for i in range(n):fs.append((j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i))
    me=bpy.data.meshes.new('cur');me.from_pydata(vs,[],fs);me.shade_smooth();o=bpy.data.objects.new('cur',me);sc.collection.objects.link(o);me.materials.append(cur)
# light
def light(kind,loc,e,col,size,rot=None):
    l=bpy.data.lights.new('L',kind);l.energy=e;l.color=col
    if kind=='AREA':l.size=size
    else:l.shadow_soft_size=size
    o=bpy.data.objects.new('L',l);o.location=loc;sc.collection.objects.link(o)
    if rot:o.rotation_euler=[math.radians(v) for v in rot]
    return l
bulb=light('POINT',(L[0],L[1],L[2]+.38),38,(1,.62,.27),.035)
fill=light('AREA',(.3,1.2,H-.15),30,(1,.66,.34),1.4);door=None
moon=light('AREA',(-.2,-1.2,2.6),14,(.38,.56,1),1.2,(58,0,-8))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.04,.09,1);w.node_tree.nodes['Background'].inputs[1].default_value=.5
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;cam.sensor_width=36;cam.lens=18*1.28;cam.clip_start=.01
r=sc.render;r.engine='CYCLES';sc.cycles.use_denoising=True;sc.cycles.denoiser='OPENIMAGEDENOISE';sc.cycles.max_bounces=7;sc.cycles.caustics_reflective=False;sc.cycles.caustics_refractive=False;sc.cycles.sample_clamp_indirect=4
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.55;r.use_persistent_data=True
def shoot(path,d,border=False,x=0,z=1.55,res=900,spp=64,lamp=True,yaw=0):
    co.location=(x,-.12-d,z);co.rotation_euler=(math.pi/2,0,yaw);r.resolution_x=r.resolution_y=res;sc.cycles.samples=spp
    bulb.energy=38 if lamp else 0;fill.energy=30 if lamp else 0;moon.energy=3 if lamp else 260
    k=.64*1.1/max(d,.01)/2+.012;kh=k*1.493+.012
    r.use_border=bool(border and kh<.5 or border and k<.5);r.use_crop_to_border=False
    r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=max(0,.5-k),min(1,.5+k),max(0,.5-kh),min(1,.5+kh)
    r.image_settings.file_format='PNG';r.filepath=path;bpy.ops.render.render(write_still=True)
