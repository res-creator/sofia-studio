exec(open('/tmp/claude-0/s/772782054455/scratchpad/shop.py').read())
O='/tmp/claude-0/s/772782054455/scratchpad/turn/'
W,N,SPP=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]);only=sys.argv[4].split(',') if len(sys.argv)>4 else None
def plinth(col,r=.92,x=0,y=0,z=0,bottom=-3):
    bpy.ops.mesh.primitive_cylinder_add(vertices=160,radius=r,depth=z-bottom,location=(x,y,(z+bottom)/2));o=bpy.context.object
    m=bpy.data.materials.new('pl');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*lin(col),1);b.inputs['Roughness'].default_value=.6;o.data.materials.append(m)
    q=o.modifiers.new('b','BEVEL');q.width=.018;q.segments=4;q.limit_method='ANGLE';o.data.shade_smooth();q2=o.modifiers.new('w','WEIGHTED_NORMAL');return o
def spin(items):
    p=bpy.data.objects.new('p',None);bpy.context.scene.collection.objects.link(p)
    for e in items:e.parent=p
    return p
B={'sit':('#b8452c',lambda:[place('modern_arm_chair_01',0,0,0,1.18)],0),
'leaf':('#a9bd9a',lambda:[place('potted_plant_01',0,0,0,1.42)],0),
'clock':('#e0a72e',lambda:[place('alarm_clock_01',0,0,0,1.22)],0),
'loud':('#8f86d6',lambda:[place('boombox',0,0,0,.92)],0),
'tea':('#7d9db5',lambda:[place('tea_set_01',0,0,-90,.9,keep=[8,9]),place('lemon',.62,-.42,30,.2)],0),
'clay':('#d8c3ab',lambda:[place('antique_ceramic_vase_01',-.12,.1,0,1.3),place('ceramic_vase_02',.5,-.28,0,.52)],0)}
if __name__=='__main__':
    for k,(c,f,a0) in B.items():
        if only and k not in only:continue
        sc=reset(c);bpy.data.objects.remove(bpy.data.objects['bg']);bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=.55
        plinth(c);p=spin(f());sc.render.film_transparent=True;sc.render.use_persistent_data=True;sc.render.image_settings.color_mode='RGBA'
        cam=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',cam);sc.collection.objects.link(o);sc.camera=o;cam.lens=60
        d=3.75;el=R(11);o.location=(0,-d*math.cos(el),.5+d*math.sin(el));o.rotation_euler=(Vector((0,0,.5))-o.location).to_track_quat('-Z','Y').to_euler()
        sc.render.resolution_x=sc.render.resolution_y=W;sc.cycles.samples=SPP
        for i in range(N):
            fn=O+f'{k}_{i:02d}.png'
            if os.path.exists(fn):continue
            p.rotation_euler=(0,0,R(-60+120*(i/(N-1) if N>1 else .5)));t=time.time();sc.render.filepath=O+'tmp.png';bpy.ops.render.render(write_still=True);os.rename(O+'tmp.png',fn);print('SHOT',k,i,round(time.time()-t,1),flush=True)
    print('DONE',flush=True)
