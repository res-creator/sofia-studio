import bpy,math,sys,os,time
from mathutils import Vector
P='/tmp/claude-0/s/772782054455/scratchpad/ph/';O='/tmp/claude-0/s/772782054455/scratchpad/shop/'
R=math.radians
def lin(h):return tuple(((int(h[i:i+2],16)/255)**2.2) for i in(1,3,5))
def reset(bg,key=1,warm=(1,.93,.84),side=-1):
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
    m=bpy.data.materials.new('bg');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*lin(bg),1);b.inputs['Roughness'].default_value=.85
    pr=[(-6,0)]+[(2.2+1.2*math.sin(R(a)),1.2-1.2*math.cos(R(a))) for a in range(0,91,6)]+[(3.4,8)]
    vs=[(x,y,z) for y,z in pr for x in(-12,12)];fs=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pr)-1)]
    me=bpy.data.meshes.new('bg');me.from_pydata(vs,[],fs);me.shade_smooth();o=bpy.data.objects.new('bg',me);sc.collection.objects.link(o);me.materials.append(m)
    def L(loc,e,size,col):
        l=bpy.data.lights.new('L','AREA');l.energy=e;l.size=size;l.color=col;q=bpy.data.objects.new('L',l);sc.collection.objects.link(q);q.location=loc;q.rotation_euler=(Vector((0,.2,.5))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    L((side*2.6,-1.6,3.1),230*key,.9,warm);L((-side*3,-2.4,1.6),45*key,3,(.86,.92,1));L((-side*1.6,2.2,3.2),90*key,1,(1,.97,.92))
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.28
    r=sc.render;r.engine='CYCLES';c=sc.cycles;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=5;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=4
    sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.35;return sc
def place(n,x=0,y=0,rot=0,h=1,z=0,keep=None,tilt=0):
    a=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=P+f'{n}/{n}.gltf');new=[o for o in bpy.data.objects if o not in a]
    ms=[o for o in new if o.type=='MESH']
    for o in ms:
        for m in o.data.materials:
            if m and 'glass' in m.name.lower() and 'spect' not in m.name.lower():
                t=m.node_tree;tb=t.nodes.new('ShaderNodeBsdfTransparent');ou=[q for q in t.nodes if q.type=='OUTPUT_MATERIAL'][0];t.links.new(tb.outputs[0],ou.inputs[0])
    if keep is not None:
        ms.sort(key=lambda o:o.name)
        for i,o in enumerate(ms):
            if i not in keep:o.hide_render=True
        ms=[o for i,o in enumerate(ms) if i in keep]
    bpy.context.view_layer.update();ps=[o.matrix_world@Vector(c) for o in ms for c in o.bound_box]
    lo=[min(p[i] for p in ps) for i in range(3)];hi=[max(p[i] for p in ps) for i in range(3)];s=h/(hi[2]-lo[2])
    e2=bpy.data.objects.new('c',None);bpy.context.scene.collection.objects.link(e2)
    for o in new:
        if o.parent is None:o.location=o.location-Vector(((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]));o.parent=e2
    e2.location=(x,y,z);e2.rotation_euler=(R(tilt),0,R(rot));e2.scale=(s,)*3;return e2
def shot(name,w,h,look=(0,0,.5),d=4,el=9,az=0,lens=60,spp=28,fstop=None):
    if os.path.exists(O+name+'.png'):return
    t=time.time();sc=bpy.context.scene;c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o;c.lens=lens
    o.location=(look[0]+d*math.sin(R(az))*math.cos(R(el)),look[1]-d*math.cos(R(az))*math.cos(R(el)),look[2]+d*math.sin(R(el)));o.rotation_euler=(Vector(look)-o.location).to_track_quat('-Z','Y').to_euler()
    if fstop:c.dof.use_dof=True;c.dof.focus_distance=d;c.dof.aperture_fstop=fstop
    r=sc.render;r.resolution_x=w;r.resolution_y=h;sc.cycles.samples=spp;r.filepath=O+'tmp.png';bpy.ops.render.render(write_still=True);os.rename(O+'tmp.png',O+name+'.png');print('SHOT',name,round(time.time()-t),flush=True)
