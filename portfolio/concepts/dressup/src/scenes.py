import sys;A=sys.argv[:];sys.argv=['x','1','1','1']
exec(open('/tmp/claude-0/s/772782054455/scratchpad/turn.py').read().split("if __name__")[0])
import numpy as np
K=float(A[1]);only=A[2].split(',')
def cam(loc,look,lens):
    sc=bpy.context.scene;c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o;c.lens=lens;o.location=loc;o.rotation_euler=(Vector(look)-o.location).to_track_quat('-Z','Y').to_euler();return o
def rend(n,w,h,spp):
    t=time.time();r=bpy.context.scene.render;r.resolution_x=int(w*K);r.resolution_y=int(h*K);bpy.context.scene.cycles.samples=spp;r.filepath=O+n+'.png';bpy.ops.render.render(write_still=True);print('SHOT',n,round(time.time()-t),flush=True)
def group(tall):
    sc=reset('#e2768f');PK='#e2768f';sc.world.node_tree.nodes['Background'].inputs[1].default_value=.13
    W=lambda r,x,y,z:plinth(PK,r,x,y,z,-.1)
    if tall:
        P=[('modern_arm_chair_01',-.72,1.0,1.25,1.0,18,.62),('antique_ceramic_vase_01',.75,1.15,1.0,1.0,0,.45),('boombox',.8,.1,.42,.62,-14,.62),('alarm_clock_01',-.98,.05,.5,.62,14,.42),('potted_plant_01',-1.02,-.95,.12,.78,0,.36),('tea',.98,-1.0,.1,.34,-60,.42)];E=(0,-1.05,.36,.42)
        c=cam((0,-8.6,3.1),(0,.1,1.12),60)
    else:
        P=[('potted_plant_01',-2.85,.35,.3,1.25,0,.5),('modern_arm_chair_01',-1.72,.55,.75,1.05,24,.68),('alarm_clock_01',-.98,-.5,.22,.62,16,.42),('antique_ceramic_vase_01',1.05,.75,.95,.95,0,.42),('boombox',2.05,.3,.45,.62,-16,.66),('tea',1.25,-.55,.16,.4,-62,.46)];E=(.02,.05,.5,.5)
        P.append(('ceramic_vase_02',2.95,-.2,.2,.55,0,.32))
        c=cam((0,-8.4,2.5),(0,.1,1.12),45)
    for n,x,y,z,h,rot,r in P:
        W(r,x,y,z)
        if n=='tea':place('tea_set_01',x,y,rot,h,z,keep=[8,9]);place('lemon',x+(.3 if not tall else -.28),y-.22,30,.12,z)
        else:place(n,x,y,rot,h,z)
    W(E[3],E[0],E[1],E[2])
    l=bpy.data.lights.new('S','SPOT');l.energy=1500;l.spot_size=R(17);l.spot_blend=.35;l.shadow_soft_size=.12;l.color=(1,.96,.88);q=bpy.data.objects.new('S',l);sc.collection.objects.link(q);q.location=(E[0]+.5,E[1]-1.6,5.2);q.rotation_euler=(Vector(E[:3])-q.location).to_track_quat('-Z','Y').to_euler()
    for o in bpy.data.objects:
        if o.type=='LIGHT' and o.data.type=='AREA':o.data.energy*=1.15;o.location*=1.55
if 'wide' in only:group(0);rend('wide',2200,1240,32)
if 'tall' in only:group(1);rend('tall',1100,1700,32)
for V,RW,RH in(('',1600,1000),('m_',900,1500)):
    if 'proc' not in only:break
    def setup(c='#f2f2f0'):
        sc=reset(c);place('modern_arm_chair_01',0,0,-28,1.25);place('wooden_stool_01',-1.12,.45,10,.6);place('ceramic_vase_01',-1.12,.45,0,.36,z=.6)
        if V:cam((-.12,-5.6,1.5),(-.12,0,.5),50)
        else:cam((-.62,-5.2,1.35),(-.62,0,.74),52)
        return sc
    setup();rend(V+'p_color',RW,RH,28);setup('#b8452c');rend(V+'p_shop',RW,RH,28)
    sc=setup();m=bpy.data.materials.new('cl');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.75,.75,.74,1);m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.8;bpy.context.view_layer.material_override=m;rend(V+'p_clay',RW,RH,24)
    sc=setup();sc.view_settings.view_transform='Raw';sc.view_settings.look='None';sc.view_settings.exposure=0
    m=bpy.data.materials.new('nm');m.use_nodes=True;t=m.node_tree;t.nodes.clear();g=t.nodes.new('ShaderNodeNewGeometry');a=t.nodes.new('ShaderNodeVectorMath');a.operation='MULTIPLY_ADD';a.inputs[1].default_value=(.5,.5,.5);a.inputs[2].default_value=(.5,.5,.5);e=t.nodes.new('ShaderNodeEmission');ou=t.nodes.new('ShaderNodeOutputMaterial');t.links.new(g.outputs['Normal'],a.inputs[0]);t.links.new(a.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],ou.inputs[0]);bpy.context.view_layer.material_override=m;sc.cycles.use_denoising=False;rend(V+'p_norm',RW,RH,12)
print('DONE')
