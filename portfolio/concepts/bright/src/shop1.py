exec(open('/tmp/claude-0/s/772782054455/scratchpad/shop.py').read())
K=float(sys.argv[-1]) if sys.argv[-1].replace('.','').isdigit() else 1
def both(n,bg,A,B,a={},b={},**k):
    reset(bg,**k);[place(*i[0],**i[1]) for i in A];shot(n+'_a',int(1500*K),int(1000*K),**{**dict(d=4.6,look=(0,0,.62)),**a})
    reset(bg,**k);[place(*i[0],**i[1]) for i in B];shot(n+'_b',int(1000*K),int(1250*K),**{**dict(d=3.7,look=(0,0,.72)),**b})
I=lambda n,x=0,y=0,rot=0,h=1,**k:((n,x,y,rot,h),k)
both('sit','#b8452c',[I('modern_arm_chair_01',.5,.1,-28,1.25),I('wooden_stool_01',-.75,.5,10,.6),I('ceramic_vase_01',-.75,.5,0,.36,z=.6)],[I('mid_century_lounge_chair',0,.1,-25,1.4)])
both('clock','#e0a72e',[I('alarm_clock_01',.45,0,-22,1.05),I('mantel_clock_01',-.75,.7,18,.7)],[I('alarm_clock_01',0,0,-15,1.3)],a=dict(look=(0,0,.52)))
both('leaf','#a9bd9a',[I('potted_plant_02',.55,0,20,1.1),I('potted_plant_04',-.45,-.1,0,.62),I('potted_plant_01',-1.05,.9,0,1.7)],[I('potted_plant_01',0,.2,0,1.75)],a=dict(look=(-.1,0,.72)),b=dict(look=(0,0,.86)))
both('tea','#7d9db5',[I('tea_set_01',0,0,-12,.5),I('lemon',-.62,-.55,30,.17),I('lemon',-.42,-.42,100,.16)],[I('tea_set_01',0,0,-6,.5),I('lemon',-.72,-.5,50,.17)],a=dict(look=(-.62,0,.24),el=15,d=3.5),b=dict(look=(-1.12,-.05,.24),el=22,d=2.5))
both('clay','#d8c3ab',[I('ceramic_vase_01',-.55,.1,0,1.25),I('ceramic_vase_02',.12,-.15,0,.8),I('ceramic_vase_04',.8,.2,20,1.05)],[I('antique_ceramic_vase_01',.05,.1,0,1.2),I('ceramic_vase_02',-.48,-.35,0,.5)],a=dict(look=(.1,0,.6)),b=dict(look=(-.05,0,.65)))
both('loud','#8f86d6',[I('boombox',0,0,-16,.95)],[I('cassette_player',0,0,-20,1.35)],a=dict(look=(0,0,.45)),b=dict(look=(0,0,.68)))
if K<.5:raise SystemExit
for n,bg,l in[('sit','#ead9cf',['GreenChair_01','painted_wooden_chair_01','modern_arm_chair_01','wooden_stool_01']),('clock','#f3e6c4',['wall_clock','mantel_clock_01','alarm_clock_01']),('leaf','#e6ebdf',['potted_plant_04','potted_plant_02','potted_plant_01']),('clay','#f0e8de',['ceramic_vase_01','ceramic_vase_02','ceramic_vase_04','antique_ceramic_vase_01']),('loud','#e2dff5',['boombox','cassette_player','Camera_01'])]:
    for i,q in enumerate(l):reset(bg);place(q,0,0,-22,1);shot(f'{n}_{i}',int(520*K),int(600*K),look=(0,0,.5),d=3.9 if q!='boombox' else 6,spp=24)
print('DONE')
