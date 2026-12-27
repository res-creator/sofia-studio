const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const S=[{k:'spring',w:'THAW',i:'spring',n:'Spring',s:'Planting',t:['Spring clean-up','Soil test and feeding','Fresh mulch','First cut']},{k:'summer',w:'GROW',i:'summer',n:'Summer',s:'Lawn care',t:['Weekly mowing','Watering and feeding','Weeding the beds','Hedge trimming']},{k:'fall',w:'FALL',i:'autumn',n:'Fall',s:'Leaves and bulbs',t:['Leaf clearing','Aeration and overseeding','Bulbs in the ground','Shrubs wrapped']},{k:'winter',w:'SNOW',i:'winter',n:'Winter',s:'Snow clearing',t:['Driveway and paths cleared','Pet-safe ice melt','Tree pruning','Plans for spring']}];
/* hero */
const stage=$('#stage'),hero=$('.hero');
stage.innerHTML=S.map(s=>`<div class="sea" data-season="${s.k}"><div class="word" aria-hidden="true"><span>${s.w}</span></div><div class="garden"><img class="shade" src="i/shadow.webp" alt=""><img class="g" src="i/${s.i}.webp" alt="The garden block in ${s.n.toLowerCase()}"></div></div>`).join('');
$('#year').innerHTML=S.map(s=>`<button data-season="${s.k}"><b>${s.n}</b><span>${s.s}</span></button>`).join('');
let cur=-1;
function season(i){if(i===cur)return;const el=$$('.sea'),back=i<cur;el.forEach(e=>e.classList.remove('prev','go','back'));if(cur>=0){el[cur].classList.add('prev');el[i].classList.add('go');el[i].classList.toggle('back',back)}
 el.forEach((e,j)=>{e.classList.toggle('on',i===j);e.setAttribute('aria-hidden',i!==j)});cur=i;hero.style.setProperty('--dl',back?'.36s':'.72s');hero.dataset.season=S[i].k;$('.top').style.setProperty('--hc',getComputedStyle(hero).getPropertyValue('--tc'));
 $$('#year button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));snow(i===3)}
$$('#year button').forEach((b,i)=>b.onclick=()=>{season(i);history.replaceState(null,'','#'+S[i].k)});
/* snow */
const cv=$('.snow'),cx=cv.getContext('2d');let fl=[],raf=0,snowing=false;
function snow(on){snowing=on;if(on&&!raf&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const r=Math.min(devicePixelRatio,2);cv.width=cv.clientWidth*r;cv.height=cv.clientHeight*r;fl=Array.from({length:Math.min(260,cv.clientWidth/6)},()=>({x:Math.random()*cv.width,y:-Math.random()*cv.height,z:.4+Math.random(),p:Math.random()*6}));raf=requestAnimationFrame(fall)}}
let last=0;function fall(t){const d=Math.min(40,t-last)/16;last=t;cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle='#fff';let live=0;for(const f of fl){f.y+=f.z*2.1*d;f.x+=Math.sin(t/900+f.p)*.5*d;if(f.y>cv.height&&snowing){f.y=-9;f.x=Math.random()*cv.width}if(f.y<cv.height)live++;cx.globalAlpha=Math.min(.9,f.z*.75);cx.beginPath();cx.arc(f.x,f.y,f.z*3.4,0,7);cx.fill()}
 if(!snowing)for(const f of fl)f.y+=14*d;raf=live&&scrollY<innerHeight*1.2?requestAnimationFrame(fall):0;if(!raf)cx.clearRect(0,0,cv.width,cv.height)}
addEventListener('scroll',()=>{if(snowing&&!raf&&scrollY<innerHeight)snow(true)},{passive:true});
/* estimate: demo prices, CAD */
const Z=[{n:'Small',a:'1,500 sq ft',d:'30 by 50 ft',z:.74,h:62},{n:'Medium',a:'3,000 sq ft',d:'50 by 60 ft',z:.88,h:78},{n:'Large',a:'5,000 sq ft',d:'50 by 100 ft',z:1,h:96}];
const O=[{k:'lawn',n:'New lawn',p:[2400,4500,7200],c:'#3f9b1c',w:'a new lawn'},{k:'plants',n:'Trees and plants',p:[1900,3400,5200],c:'#e0246b',w:'trees and plants'},{k:'path',n:'Stone path',p:[2800,4200,6400],c:'#8a7a63',w:'a stone path'},{k:'wall',n:'Retaining wall',p:[4600,6800,9900],c:'#5b4636',w:'a retaining wall'},{k:'care',n:'Seasonal care',p:[1400,2100,3000],c:'#ff7a00',y:1,d:'Mowing, feeding, weeding, spring and fall clean-up',w:'seasonal care'},{k:'snow',n:'Snow clearing',p:[900,1200,1700],c:'#1f35c4',y:1,d:'Driveway, steps and front path, November to April',w:'snow clearing'}];
const st={z:1,on:new Set(['lawn','plants','path','wall'])},money=n=>'CAD $'+Math.round(n).toLocaleString('en-CA');
const L=['soil','lawn','w-lawn','wall','w-wall','path','w-path','plants','w-plants','tree','w-tree'];
$('.stack').innerHTML=L.map(l=>`<img data-l="${l}" src="i/${l}.webp" alt="" loading="lazy">`).join('');
$('#sizes').innerHTML=Z.map((z,i)=>`<label style="--f:${1+i*.28};--h:${z.h}px"><input type="radio" id="size${i}" name="size" value="${i}" ${i===st.z?'checked':''}><span>${z.n}<small>${z.a}</small></span></label>`).join('');
const row=o=>`<label style="--c:${o.c}"><input type="checkbox" id="pick-${o.k}" value="${o.k}" ${st.on.has(o.k)?'checked':''}><span><i></i><span class="nm">${o.n}${o.d?`<small>${o.d}</small>`:''}</span><em></em></span></label>`;$('#opts1').innerHTML=O.filter(o=>!o.y).map(row).join('');$('#opts2').innerHTML=O.filter(o=>o.y).map(row).join('');
let shown=0,anim,touched=false;
function count(to){cancelAnimationFrame(anim);const from=shown,t0=performance.now(),el=$('#huge');if(matchMedia('(prefers-reduced-motion:reduce)').matches){shown=to;el.textContent=money(to);return}
 (function f(t){const p=Math.min(1,Math.max(0,(t-t0)/500)),e=1-(1-p)**3;shown=from+(to-from)*e;el.textContent=money(p<1?Math.round(shown/50)*50:to);if(p<1)anim=requestAnimationFrame(f)})(t0)}
function est(){const h=k=>st.on.has(k),w=h('snow'),vis={soil:1,lawn:h('lawn')&&!w,'w-lawn':w,wall:h('wall')&&!w,'w-wall':h('wall')&&w,path:h('path')&&!w,'w-path':h('path')&&w,plants:h('plants')&&!w,'w-plants':h('plants')&&w,tree:h('plants')&&!w,'w-tree':h('plants')&&w};
 $$('.stack img').forEach(i=>i.classList.toggle('on',!!vis[i.dataset.l]));$('#plot').style.setProperty('--z',Z[st.z].z);$('#dim').textContent=Z[st.z].d;
 let a=0,y=0;O.forEach((o,i)=>{const p=o.p[st.z];$$('.opts em')[i].textContent='$'+p.toLocaleString('en-CA')+(o.y?' a year':'');if(h(o.k))o.y?y+=p:a+=p});
 const pick=O.filter(o=>h(o.k)),yr=y?money(y)+' a year':'None selected';count(a);$('#peryear').textContent=y?' + '+money(y)+' a year':'';
 $('#who').textContent=touched?'Your project':'Example project';$('#once').textContent=$('#p1').textContent=a?money(a):'None selected';$('#yearly').textContent=$('#p2').textContent=yr;
 $('#psize').innerHTML=Z[st.z].n+' yard<br>'+Z[st.z].a;$('#wants').innerHTML=pick.length?pick.map(o=>`<li>${o.n}</li>`).join(''):'<li>Advice on where to start</li>'}
$('#sizes').onchange=e=>{touched=true;st.z=+e.target.value;est()};$$('.opts').forEach(f=>f.onchange=e=>{touched=true;st.on[e.target.checked?'add':'delete'](e.target.value);est()});
/* strata */
$('#strata').innerHTML='<img class="top-g" src="i/winter-top.webp" alt="Snow-covered garden"><img class="cutaway" src="i/strata.webp" alt="A cut through snow, lawn, soil, clay and gravel">'+[['Snow','Driveway, steps and paths cleared before you leave for work.','November to April','#1f35c4','#fff',51,112],['Lawns','Sod or seed, then mowing, feeding and aeration so it stays thick through July.','Usually starts in May','#eaff7a','#17330a',70.5,164],['Beds','Maples, grasses and flowers that can take a Canadian winter, planted in the right spot.','Spring and early fall','#ff9cc0','#3a0713',92,216],['Stone','Stepping stones and dry walls, set on compacted gravel to reduce frost heave.','Built June to October','#ffe23d','#22100a',120,276]].map(r=>`<article class="layer" style="--t:${r[3]};--b:${r[3]};--y:${r[5]};--m:${r[6]}"><b>${r[0]}</b><p style="color:${r[4]}">${r[1]}<strong>${r[2]}</strong></p></article>`).join('');
/* before / after */
$('#cut').oninput=e=>$('#ba').style.setProperty('--x',e.target.value+'%');
/* touch: the bar moves only after a clear sideways drag, so scrolling past does not shift it */
{const ba=$('#ba'),c=$('#cut');let p=null;ba.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')p={x:e.clientX,y:e.clientY,on:false}});
ba.addEventListener('pointermove',e=>{if(!p||e.pointerType!=='touch')return;const dx=Math.abs(e.clientX-p.x),dy=Math.abs(e.clientY-p.y);if(!p.on&&dx>8&&dx>dy)p.on=true;if(p.on){const r=ba.getBoundingClientRect();c.value=(e.clientX-r.left)/r.width*100;ba.style.setProperty('--x',c.value+'%')}});
for(const t of ['pointerup','pointercancel'])ba.addEventListener(t,()=>p=null)}
/* slices */
$('#slices').innerHTML=S.map((s,i)=>`<article class="sl" data-season="${s.k}" style="--i:${i};--sc:${s.k==='summer'?'#0a2352':s.k==='winter'?'#1f35c4':'#fff'}"><div class="win"><span class="cap" aria-hidden="true">ALL YEAR</span><img src="i/${s.i}.webp" alt="" loading="lazy"></div><div><h3>${s.n}</h3><ul>${s.t.map(t=>`<li>${t}</li>`).join('')}</ul></div></article>`).join('');
/* request */
$('#form').onsubmit=e=>{e.preventDefault();const bad=$$('#form input').filter(i=>{i.value=i.value.trim();const none=!$('#tel').value.trim()&&!$('#mail').value.trim(),b=!i.checkValidity()||(i.required&&!i.value)||(none&&(i.id==='tel'||i.id==='mail'))||(i.id==='tel'&&i.value&&i.value.replace(/\D/g,'').length<7);i.classList.toggle('bad',b);i.setAttribute('aria-invalid',b);return b});$('#err').textContent=bad.length?'Please check the red gaps. A phone number or an email is enough.':'';$('#msg').textContent=bad.length?'':`Thanks, ${$('#name').value}. Your visit request is complete. This is a concept site, so nothing was sent.`;if(bad[0]){bad[0].focus({preventScroll:true});$('.letter').scrollIntoView({block:innerWidth>900?'nearest':'start'})}else $('#msg').scrollIntoView({block:'center'})};
est();const hs=S.findIndex(s=>'#'+s.k===location.hash);season(hs<0?1:hs);
