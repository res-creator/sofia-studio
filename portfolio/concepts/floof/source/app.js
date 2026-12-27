const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* the wash: scroll pulls a foam line down the page and the next state shows above it */
const wash=$('.wash'),st=$$('.st'),foam=$('.foam'),says=$$('#say>div'),min=$('#min b'),MIN=[0,25,50,150];let cur=-1,shown=0;
$('.bubs').innerHTML=Array.from({length:16},(_,i)=>{const s=14+(i*37%58),x=(i*61+7)%100;return `<i style="width:${s}px;height:${s}px;left:${x}%;top:${50+(i*29%46)}%;animation-duration:${9+i%6*1.7}s;animation-delay:-${i*1.9}s"></i>`}).join('');
const ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function frame(){const h=innerHeight,p=cl(-wash.getBoundingClientRect().top/(wash.offsetHeight-h))*3.35;let f=-999;
 for(let i=1;i<4;i++){let t=cl((p-(i-1)-.3)/.62);if(calm)t=t>.5?1:0;const y=-90+ease(t)*(h+180);st[i].style.setProperty('--y',y+'px');st[i].style.visibility=t?'visible':'hidden';if(t>0&&t<1&&i==1)f=y}
 foam.style.transform=f>-999?`translateY(${f+200-foam.offsetHeight*.42}px)`:'none';
 const n=Math.round(cl(p-.11,0,3));if(n!==cur){cur=n;says.forEach((e,i)=>e.classList.toggle('on',i==n))}
 const q=cl(p-.3,0,3),k=Math.floor(q),r=cl((q-k)/.62);const m=k>2?150:Math.round((MIN[k]+(MIN[k+1]-MIN[k])*r)/5)*5;if(m!==shown){shown=m;min.textContent=m}
 const b=$('#book').getBoundingClientRect();$('header').classList.toggle('in',b.top<h*.7);$('header').classList.toggle('off',b.top<-6&&$('.bye').getBoundingClientRect().top>40)}
addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);frame();
/* booking */
const V=[{n:'Wash and dry',d:'Two shampoos, hand dry, brush',p:[45,60,85],m:[50,70,90]},{n:'Full groom',d:'Wash and dry, plus a full trim',p:[75,95,140],m:[90,110,150]},{n:'Nails and ears',d:'Clip, file, clean',p:[20,20,25],m:[15,15,20]}],DAY=['Tue','Wed','Thu','Fri','Sat'],LONG=['Tuesday','Wednesday','Thursday','Friday','Saturday'],SL=[[8,0],[10,30],[13,0],[15,30]],FULL=['0-1','1-0','1-2','2-0','3-1','3-3','4-0','4-1','4-2'],SZ=['Small','Medium','Large'];
const o={z:2,v:0,d:2,t:1},fm=t=>{const h=Math.floor(t/60),m=t%60;return (h%12||12)+':'+String(m).padStart(2,'0')+(h<12?' am':' pm')};
$('#serv').innerHTML=V.map((s,i)=>`<label><input type="radio" name="serv" value="${i}" ${i==0?'checked':''}>${s.n}<small>${s.d}</small><em></em></label>`).join('');
$('#days').innerHTML=DAY.map((d,i)=>`<label><input type="radio" name="day" value="${i}" aria-label="${LONG[i]}" ${i==2?'checked':''}>${d}</label>`).join('');
$('#slots').innerHTML=SL.map(([h,m],i)=>`<label><input type="radio" name="slot" value="${i}">${fm(h*60+m)}</label>`).join('');
const put=(e,v)=>{if(e.textContent===v)return;const old=e.textContent;e.textContent=v;if(old&&!calm){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}};
function draw(){$$('#serv em').forEach((e,i)=>put(e,'$'+V[i].p[o.z]));const free=i=>!FULL.includes(o.d+'-'+i);if(!free(o.t))o.t=[0,1,2,3].find(free);
 $$('#slots input').forEach((e,i)=>{e.disabled=!free(i);e.checked=i==o.t});const s=V[o.v],t=SL[o.t][0]*60+SL[o.t][1];
 put($('#ready'),fm(t+s.m[o.z]));put($('#tot'),'$'+s.p[o.z]);$('#msg').textContent='';
 $('#sum').innerHTML=[['Service',s.n],['Dog size',SZ[o.z]],['Arrive',DAY[o.d]+' '+fm(t)],['Ready around',fm(t+s.m[o.z])]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}
$('#form').addEventListener('change',e=>{const k={size:'z',serv:'v',day:'d',slot:'t'}[e.target.name];if(k){o[k]=+e.target.value;draw()}});
$('#dog').oninput=()=>{$('#msg').textContent=''};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#dog').value.trim();if(!n){$('#msg').textContent='First, what is your dog’s name?';$('#dog').focus();return}const [h,m]=SL[o.t];$('#msg').textContent=`See ${n} on ${LONG[o.d]} at ${fm(h*60+m)}. This is a concept site, so nothing was booked.`};
draw();
