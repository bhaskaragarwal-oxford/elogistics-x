/* Driver walkthrough Hamburg → München: journey engine, driver phone app, Control Tower, and their sync.
   All times, bays and figures are example data. */
{
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const {P,C,OUT,CORR,pl}=GEO;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hav=(a,b)=>{const r=Math.PI/180,dLa=(b[1]-a[1])*r,dLo=(b[0]-a[0])*r,s=Math.sin(dLa/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin(dLo/2)**2;return 12742*Math.asin(Math.sqrt(s))};
const hm=t=>{t=Math.round(t);return String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(((t%60)+60)%60).padStart(2,'0')};
const dur=m=>{m=Math.max(0,Math.round(m));const h=Math.floor(m/60),mm=m%60;return h?`${h} h ${String(mm).padStart(2,'0')}`:`${mm} min`};
const r5=t=>Math.round(t/5)*5;

/* engine: straight-line distance × road factor, average truck speed, legal 4.5 h / 45 min rule */
const KMH=76,RF=1.18,KW=400,REST=45,CAP=600,USE=1.15,START=300,JAM=25,LIMIT=270;
const D=(a,b,road,jam)=>{const km=hav(C[a],C[b])*RF;return{k:'drive',a,b,road,jam:jam||0,km,min:km/KMH*60+(jam||0),pts:[P(C[a]),P(C[b])]}};
const ITEMS=[
{k:'stop',kind:'depot',key:'HH',name:'Hamburg logistics centre',short:'Hamburg',min:0,xy:P(C.HH)},
D('HH','H','A7'),D('H','HI','A7'),D('HI','GO','A7',JAM),
{k:'stop',kind:'rest',key:'GO',name:'A7 charging park Göttingen',short:'Göttingen',min:REST,kw:KW,reset:1,xy:P(C.GO)},
D('GO','KS','A7'),D('KS','FD','A7'),D('FD','WU','A7'),
{k:'stop',kind:'hub',key:'WU',name:'Green Logistics Hub, Würzburg area',short:'Green Hub',min:45,kw:KW,reset:1,xy:P(C.WU)},
D('WU','N','A3'),D('N','IN','A9'),D('IN','M','A9'),
{k:'stop',kind:'dest',key:'M',name:'München logistics centre',short:'München',min:0,xy:P(C.M)}];
function build(items){
let t=0,km=0,soc=CAP*.95,drv=0,ang=Math.PI/2;const segs=[];
for(const it of items){
if(it.k==='drive'){const n=it.pts.length,cl=[0];for(let j=1;j<n;j++)cl.push(cl[j-1]+Math.hypot(it.pts[j][0]-it.pts[j-1][0],it.pts[j][1]-it.pts[j-1][1]));
const s=Object.assign({},it,{cl,len:cl[n-1],t0:t,t1:t+it.min,km0:km,km1:km+it.km,s0:soc,s1:soc-it.km*USE,d0:drv});
t=s.t1;km=s.km1;soc=s.s1;drv+=it.min;ang=Math.atan2(it.pts[n-1][1]-it.pts[n-2][1],it.pts[n-1][0]-it.pts[n-2][0]);segs.push(s)}
else{const add=it.kw?Math.max(0,Math.min(CAP*.95-soc,it.kw*it.min/60)):0;
const s=Object.assign({},it,{t0:t,t1:t+it.min,km0:km,km1:km,s0:soc,s1:soc+add,d0:drv,ang});
t=s.t1;soc=s.s1;if(it.reset)drv=0;segs.push(s)}}
return{segs,T:t,KM:km};
}
const J=build(ITEMS),T=J.T,KM=J.KM;
const seg=k=>J.segs.find(s=>s.key===k);
const GOs=seg('GO'),HUB=seg('WU'),JAMs=J.segs.find(s=>s.jam),toKS=J.segs.find(s=>s.a==='GO'&&s.b==='KS');
const KS_SLOT=r5(START+GOs.t0-JAM+toKS.min),KS_DRV_JAM=GOs.d0+toKS.min;
const GO_SLOT=r5(START+GOs.t0),HUB_SLOT=r5(START+HUB.t0);
const ARR=START+T,PARR=ARR-JAM,W0=Math.floor(PARR/60)*60,W1=Math.max(W0+60,Math.ceil(ARR/30)*30);
const ksKm=GOs.km0+toKS.km;

function along(s,f){const Dd=f*s.len;let j=1;while(j<s.pts.length-1&&s.cl[j]<Dd)j++;const A=s.pts[j-1],B=s.pts[j],k=(Dd-s.cl[j-1])/((s.cl[j]-s.cl[j-1])||1);return{xy:[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k],ang:Math.atan2(B[1]-A[1],B[0]-A[0])}}
function snap(m){
const g=J.segs;let i=g.findIndex(s=>m<s.t1);if(i<0)i=g.length-1;
const s=g[i],f=s.t1>s.t0?Math.min(1,Math.max(0,(m-s.t0)/(s.t1-s.t0))):1;
let xy=s.xy,ang=s.ang;if(s.k==='drive'){const r=along(s,f);xy=r.xy;ang=r.ang}
const drv=s.k==='drive'?s.d0+(m-s.t0):s.d0;
return{i,s,f,xy,ang,soc:s.s0+(s.s1-s.s0)*f,km:s.km0+(s.km1-s.km0)*f,drv};
}

/* shared times for captions anywhere on the page */
const FILL={dep:hm(START),arr:hm(ARR),win:`${hm(W0)}–${hm(W1)}`,km:Math.round(KM)+' km',ks:hm(KS_SLOT),go:hm(GO_SLOT),hub:hm(HUB_SLOT)};
document.querySelectorAll('[data-j]').forEach(el=>{el.textContent=FILL[el.dataset.j]});
window.JOURNEY={START,T,ARR,FILL};

/* icons */
const IC={
route:'<path d="M6 19a2 2 0 1 0 0-.01M18 5a2 2 0 1 0 0-.01M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
go:'<path d="M5 12h14M13 6l6 6-6 6"/>',
jam:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
hub:'<path d="M3 21V9l9-5 9 5v12M7 21v-7h10v7M3 9h18"/>',
check:'<path d="M4 12l5 5L20 6"/>',
nav:'<path d="M12 2 4 21l8-4 8 4z"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
store:'<path d="M3 10l2-6h14l2 6M4 10v10h16V10M3 10h18M9 20v-6h6v6"/>',
swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'};
const svg=(k,c)=>`<svg viewBox="0 0 24 24" aria-hidden="true"${c?` class="${c}"`:''}>${IC[k]}</svg>`;
/* map markers in the dashboard's icon style */
const jamMark=(x,y,r)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${r*1.5}" fill="#050c1a" stroke="#ffb547" stroke-width="${r*.28}"/><path d="M0 ${-r*.85}L${r*.85} ${r*.6}H${-r*.85}Z" fill="#ffb547"/></g>`;
const mapMark=(x,y,r,ic,col)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="color:${col}"><circle r="${r}" fill="#050c1a" stroke="currentColor" stroke-width="${r*.2}"/><path transform="translate(${-r*.62} ${-r*.62}) scale(${r*1.24/24})" d="${ic}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const icD=k=>IC[k].match(/d="([^"]+)"/)[1];

/* walkthrough steps */
const ST=[
{n:'Plan & book',m:0},
{n:'Depart Hamburg',m:2},
{n:'Live rebooking',m:JAMs.t0+12},
{n:'Charge in the break',m:GOs.t0+16},
{n:'Predictive maintenance',m:GOs.t1+60},
{n:'Green Logistics Hub',m:HUB.t0+16},
{n:'München · delivered',m:T}];
let m=0,playing=false,rate=1,last=0,hold=0,ackClick=false,bookClick=false;
const stepAt=mm=>{let k=0;ST.forEach((s,i)=>{if(mm>=s.m)k=i});return k};
const acked=()=>m>ST[2].m+.01||(ackClick&&m>=ST[2].m);
const booked=()=>m>ST[4].m+.01||(bookClick&&m>=ST[4].m);

/* ---------- phone ---------- */
const phMap=$('phMap'),phToast=$('phToast'),phNext=$('phNext'),phDone=$('phDone');
{
const k=.69;
let s=GEO.base({k});
s+=`<path d="${pl(GEO.R)}" fill="none" stroke="#04130b" stroke-width="7.5" stroke-linejoin="round" stroke-linecap="round"/>`;
s+=`<path d="${pl(GEO.R)}" fill="none" stroke="#2bff9a" stroke-opacity=".3" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
s+=`<path id="phDoneR" fill="none" stroke="#2bff9a" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
const [hx,hy]=P(C.HI),[gx,gy]=P(C.GO);
s+=`<g id="phJam" opacity="0"><path d="M${hx} ${hy}L${(hx+gx)/2} ${(hy+gy)/2}" stroke="#ffb547" stroke-width="5" stroke-linecap="round"/>${jamMark(hx+(gx-hx)*.25+9,hy+(gy-hy)*.25,6)}</g>`;
s+=GEO.top({k,fs:10,skip:['HH','GO','KS','WU','M']});
const pin=(k,cls,lab,ic)=>{const [x,y]=P(C[k]);return `<g class="${cls}"><circle cx="${x}" cy="${y}" r="7" fill="#050c1a" stroke="currentColor" stroke-width="2"/><path transform="translate(${x-5} ${y-5}) scale(.42)" d="${ic}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="${x+11}" y="${y+4}" font-size="10" font-weight="600" fill="#e9f0f8" stroke="#07111f" stroke-width="3" paint-order="stroke">${lab}</text></g>`};
s+=pin('KS','phKs','Kassel',IC.bolt.match(/d="([^"]+)"/)[1])+pin('GO','phGo','Göttingen',IC.bolt.match(/d="([^"]+)"/)[1])+pin('WU','phHub','Green Hub','M3 21V9l9-5 9 5v12M3 9h18');
const [mx,my]=P(C.M),[ax,ay]=P(C.HH);
s+=`<g style="color:#e9f0f8"><circle cx="${mx}" cy="${my}" r="6" fill="#e9f0f8"/><text x="${mx+10}" y="${my+4}" font-size="10" font-weight="600" fill="#e9f0f8" stroke="#07111f" stroke-width="3" paint-order="stroke">München</text><rect x="${ax-5}" y="${ay-5}" width="10" height="10" rx="2" fill="#e9f0f8"/><text x="${ax+10}" y="${ay+4}" font-size="10" font-weight="600" fill="#e9f0f8" stroke="#07111f" stroke-width="3" paint-order="stroke">Hamburg</text></g>`;
s+=`<g id="phTrk"><circle r="11" fill="#2bff9a" fill-opacity=".18"/><path d="M0 -8 6 7 0 4 -6 7z" fill="#2bff9a" stroke="#04220f" stroke-width="1.2" stroke-linejoin="round"/></g>`;
phMap.innerHTML=s;
}
const phTrk=$('phTrk'),phDoneR=$('phDoneR'),phJam=$('phJam');
const stopPct=km=>(km/KM*100).toFixed(2)+'%';
$('phDots').innerHTML=`<span class="pd ks" style="left:${stopPct(ksKm)}" title="Kassel (first booking)"></span><span class="pd" style="left:${stopPct(GOs.km0)}"></span><span class="pd hub" style="left:${stopPct(HUB.km0)}"></span>`;
const routePts=J.segs.filter(s=>s.k==='drive');
/* travelled part of the route, for the phone and the Control Tower */
function doneD(sn){const pts=[];for(const s of routePts){if(s.t0>=m)break;if(m>=s.t1)pts.push(...s.pts);else pts.push(s.pts[0],sn.xy)}
return pts.length>1?'M'+pts.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'):''}

let toastKey='',nextKey='';
function toast(k){
const a=acked(),b=booked();
const T_=[
()=>({ic:'route',c:'',h:'Route ready · 2 stops booked',p:`Charging Kassel ${hm(KS_SLOT)} · Green Hub ${hm(HUB_SLOT)}`,btn:['start','Start trip']}),
()=>({ic:'go',c:'',h:'Have a good trip',p:`Next: charging in Kassel at ${hm(KS_SLOT)}`}),
()=>({ic:'jam',c:'red',h:'Jam ahead · A7 near Hildesheim · +25 min',p:a?`Kassel would break your 4.5 h limit. Slot moved to Göttingen ${hm(GO_SLOT)}`:`Kassel would break your 4.5 h limit. Move slot to Göttingen ${hm(GO_SLOT)}?`,btn:a?null:['ack','Accept'],ok:a?'Accepted with one tap':null}),
()=>({ic:'bolt',c:'',h:'Charging in your break · 0 min lost',p:'Bay 3 · 400 kW · coffee & meal deals in the lounge'}),
()=>({ic:'wrench',c:'amb',h:'Brake wear sensor: service recommended within 300 km',p:b?'Booked at the Green Hub, during your next stop':'Green Hub is on your route',btn:b?null:['book','Book service at Green Hub'],ok:b?'Service slot booked · 15 min':null}),
()=>({ic:'hub',c:'',h:'All checks done · continue to München',p:'Charged · serviced · Driver 2 takes over'}),
()=>({ic:'check',c:'',h:'Delivered on time · 100 % electric km',p:`${hm(ARR)} · window ${hm(W0)}–${hm(W1)}`})][k]();
const key=k+'|'+a+'|'+b;if(key===toastKey)return;toastKey=key;
phToast.className='toast '+T_.c;
if(!RM){void phToast.offsetWidth;phToast.classList.add('pop')}
phToast.innerHTML=`<span class="ti">${svg(T_.ic)}</span><div><b>${esc(T_.h)}</b><span>${esc(T_.p)}</span>${T_.btn?`<button type="button" data-a="${T_.btn[0]}">${esc(T_.btn[1])}</button>`:''}${T_.ok?`<em>${svg('check')}${esc(T_.ok)}</em>`:''}</div>`;
}
function nextCard(sn,k){
const a=acked(),b=booked();let key,h;
if(m>=T){key='end';h=`<span class="ni">${svg('flag')}</span><div><small>Arrived</small><b>München logistics centre</b><span>${hm(ARR)} · in window</span></div>`}
else if(sn.s.key==='GO'){key='go-now';h=`<span class="ni on">${svg('bolt')}</span><div><small>Charging now · legal break</small><b>Göttingen · Bay 3</b><span>400 kW · until ${hm(START+GOs.t1)}</span></div>`}
else if(sn.s.key==='WU'){key='hub-now';h=`<span class="ni on">${svg('hub')}</span><div><small>At the Green Hub</small><b>Bay 2 · charge + service</b><span>Driver handover · battery swap <i class="fut">future</i></span></div>`}
else if(m<GOs.t0&&!a){key='ks';h=`<span class="ni">${svg('bolt')}</span><div><small>Next stop · charging</small><b>Kassel · A7 · Bay 3</b><span>Slot ${hm(KS_SLOT)} · 400 kW · in your break</span></div>`}
else if(m<GOs.t0){key='go';h=`<span class="ni">${svg('bolt')}</span><div><small>Next stop · charging <i class="chg">moved</i></small><b>Göttingen · A7 · Bay 3</b><span>Slot ${hm(GO_SLOT)} · 400 kW · in your break</span></div>`}
else if(m<HUB.t0){key='hub'+b;h=`<span class="ni">${svg('hub')}</span><div><small>Next stop · Green Logistics Hub</small><b>Bay 2 · slot ${hm(HUB_SLOT)}</b><span>Charge${b?' + service 15 min':''} · driver handover</span></div>`}
else{key='dest';h=`<span class="ni">${svg('flag')}</span><div><small>Destination · Driver 2</small><b>München logistics centre</b><span>Window ${hm(W0)}–${hm(W1)}</span></div>`}
if(key!==nextKey){nextKey=key;phNext.innerHTML=h}
}
function phone(sn,k){
$('phT').textContent=hm(START+m);
const soc=sn.soc/CAP*100;$('phSoc').textContent=Math.round(soc)+' %';$('phRng').textContent=Math.round(sn.soc/USE)+' km';$('phSocB').style.width=soc+'%';
let bl,bv,bs;
if(m>=T){bl='Shift';bv='Done';bs='Driver 2'}
else if(sn.s.key==='GO'){bl='Break';bv=Math.ceil(GOs.t1-m)+' min';bs='left · charging'}
else if(sn.s.key==='WU'){bl='Handover';bv='Driver 2';bs='Driver 1 shift ends'}
else{const left=LIMIT-sn.drv;bl='Break in';bv=dur(left);bs=m>HUB.t1?'Driver 2 · EU 4.5 h rule':'EU 4.5 h rule';if(m<GOs.t0&&!acked()&&k>=2)bs='Kassel > 4.5 h'}
$('phBrL').textContent=bl;$('phBr').textContent=bv;$('phBrS').textContent=bs;
$('phBrS').classList.toggle('warn',bs==='Kassel > 4.5 h');
const eta=(k<2||(k===2&&!acked()&&m<ST[2].m))?PARR:ARR;
$('phEta').textContent=hm(eta);$('phWin').textContent=hm(W0)+'–'+hm(W1)+' ✓';
$('phFill').style.width=(sn.km/KM*100)+'%';
$('phDots').querySelector('.ks').classList.toggle('off',acked());
/* map follow-cam */
const [x,y]=sn.xy,w=190,h=172;
phMap.setAttribute('viewBox',`${(x-w/2).toFixed(1)} ${(y-h*.58).toFixed(1)} ${w} ${h}`);
phTrk.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(sn.ang*180/Math.PI+90).toFixed(1)})`);
phDoneR.setAttribute('d',doneD(sn));
phJam.setAttribute('opacity',k>=2&&m<GOs.t0?1:0);
phMap.querySelector('.phKs').classList.toggle('off',acked());
phMap.querySelector('.phGo').classList.toggle('off',!acked());
toast(k);nextCard(sn,k);
phDone.hidden=m<T;phToast.hidden=m>=T;$('phMapW').classList.toggle('done',m>=T);
}
phDone.innerHTML=`<div class="dh">${svg('check')}<div><b>Delivered ${hm(ARR)}</b><span>${Math.round(KM)} km · 100 % electric</span></div></div>
<small>Last mile · city e-truck · tomorrow · booked</small>
<ol>${[['Schwabing','05:30–06:00'],['Giesing','06:15–06:45'],['Pasing','07:00–07:30']].map(([n,w])=>`<li>${svg('store')}<b>${n}</b><span>${w}</span><em aria-label="booked">${svg('check')}</em></li>`).join('')}</ol>
<div class="rate"><span>Rate this trip</span><span aria-label="5 of 5 stars">★★★★★</span></div>`;

/* ---------- Control Tower ---------- */
const SITES=['Kassel · A7','Göttingen · A7','Green Hub · Würzburg','Fulda · A7','Nürnberg · A9'];
const SN={av:'Available',ch:'Charging',rs:'Reserved',ft:'Fault'},SL={av:'',ch:'C',rs:'R',ft:'F'};
let bays=SITES.map((_,r)=>Array.from({length:6},(_,c)=>['av','ch','ch','rs','av','ch'][(r*2+c*3)%6]));
bays[3][4]='ft';
const CTL=[[0,2],[1,2],[2,1]];
$('twBays').innerHTML=SITES.map((n,r)=>`<div class="br"><span class="bn">${esc(n)}</span>${bays[r].map((_,c)=>`<i data-r="${r}" data-c="${c}"></i>`).join('')}</div>`).join('');
const cell=(r,c)=>$('twBays').querySelector(`i[data-r="${r}"][data-c="${c}"]`);
function ctlState(r){
const a=acked();
if(r===0)return (m<GOs.t0&&!a)?'rs':'av';
if(r===1)return m<ST[2].m||!a?'av':m<GOs.t0?'rs':m<GOs.t1?'ch':'av';
return m<HUB.t0?'rs':m<HUB.t1?'ch':'av';
}
function paintBays(){
bays.forEach((row,r)=>row.forEach((st,c)=>{const ctl=CTL.findIndex(([a,b])=>a===r&&b===c);const s=ctl>=0?ctlState(r):st;const el=cell(r,c);
if(el.dataset.s!==s){el.dataset.s=s;el.className=s+(ctl>=0?' trk':'');el.textContent=SL[s];el.setAttribute('aria-label',`${SITES[r]}, bay ${c+1}: ${SN[s]}${ctl>=0?' (TRK-024)':''}`);el.title=el.getAttribute('aria-label')}}));
}
const BASE=[{t:START-8,ty:'ft',l:'Fault',x:'TRK-117 · Fulda bay 5 offline → rerouted to bay 2'},{t:START-20,ty:'bk',l:'Booking',x:'TRK-088 · 3 slots booked, Nürnberg'}];
const JA=[
{k:'a1',on:()=>true,t:()=>START-5,ty:'bk',l:'Booking',x:'TRK-024 · Trip planned · Kassel + Green Hub reserved'},
{k:'a3',on:()=>acked(),t:()=>START+ST[2].m,ty:'dl',l:'Delay',x:'TRK-024 · +25 min → auto-rebooked Kassel → Göttingen'},
{k:'a4',on:()=>m>=GOs.t0,t:()=>START+GOs.t0,ty:'ch',l:'Charging',x:'TRK-024 · charging in legal break · Göttingen bay 3'},
{k:'a5',on:()=>booked(),t:()=>START+ST[4].m,ty:'mt',l:'Maintenance',x:'TRK-024 · brake wear → service booked, Green Hub'},
{k:'a6',on:()=>m>=HUB.t0,t:()=>START+HUB.t0,ty:'ok',l:'Hub',x:'TRK-024 · charged, serviced, driver handover'},
{k:'a7',on:()=>m>=T,t:()=>ARR,ty:'ok',l:'Delivered',x:'TRK-024 · on time · trip complete'}];
let shown=new Set(),alKey='';
function alerts(){
const act=JA.filter(a=>a.on()),key=act.map(a=>a.k).join();if(key===alKey)return;alKey=key;
const rows=[...act.map(a=>({k:a.k,t:a.t(),ty:a.ty,l:a.l,x:a.x})),...BASE.map((b,i)=>Object.assign({k:'b'+i},b))].sort((p,q)=>q.t-p.t).slice(0,5);
$('twAlerts').innerHTML=rows.map(r=>`<li class="${r.k[0]==='a'?'me':''}${!shown.has(r.k)&&!RM&&shown.size?' new':''}"><time>${hm(r.t)}</time><span class="ty ${r.ty}">${r.l}</span><span class="tx">${esc(r.x)}</span></li>`).join('');
shown=new Set(rows.map(r=>r.k));
}
const KP=[['Electric share of km','61.4','%',()=>(m>=HUB.t0?.1:0)+(m>=T?.1:0)],['Charger utilisation','72','%',()=>m>=GOs.t0?1:0],['On-time deliveries','96.4','%',()=>m>=T?.1:0],['Partner trust index','4.2',' / 5',()=>0]];
$('twKpi').innerHTML=KP.map((k,i)=>`<div><small>${k[0]}</small><b id="kp${i}"></b>${i===3?'<span>pulse survey</span>':'<span>today</span>'}</div>`).join('');
function kpis(){KP.forEach((k,i)=>{const v=(parseFloat(k[1])+k[3]()).toFixed(k[1].includes('.')?1:0);const el=$('kp'+i),t=v+k[2];if(el.textContent!==t){el.textContent=t;if(el.dataset.v&&!RM){el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick')}el.dataset.v=v}})}

/* tower map */
const twMap=$('twMap');
const lanes=CORR.map(k=>{const p=k.map(c=>P(C[c])),a=[0];for(let i=1;i<p.length;i++)a.push(a[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,a,L:a[a.length-1]}});
const TR=Array.from({length:22},(_,i)=>({l:lanes[i%lanes.length],o:(i*.377)%1,sp:(2.2+(i%4)*.6)*1e-5,d:i%2?1:-1}));
const lpos=(lane,f)=>{const Dd=f*lane.L;let i=1;while(i<lane.a.length-1&&lane.a[i]<Dd)i++;const s=(Dd-lane.a[i-1])/((lane.a[i]-lane.a[i-1])||1),A=lane.p[i-1],B=lane.p[i];return[A[0]+(B[0]-A[0])*s,A[1]+(B[1]-A[1])*s]};
{
const k=1.47;
let s=GEO.base({k});
s+=`<path d="${pl(GEO.R)}" fill="none" stroke="#04130b" stroke-width="${7*k}" stroke-linecap="round" stroke-linejoin="round"/>`;
s+=`<path d="${pl(GEO.R)}" fill="none" stroke="#2bff9a" stroke-opacity=".3" stroke-width="${4*k}" stroke-linecap="round" stroke-linejoin="round"/>`;
s+=`<path id="twDoneR" fill="none" stroke="#2bff9a" stroke-width="${4*k}" stroke-linecap="round" stroke-linejoin="round"/>`;
{const [hx,hy]=P(C.HI),[gx,gy]=P(C.GO);s+=`<g id="twJam" opacity="0">${jamMark(hx+(gx-hx)*.5,hy+(gy-hy)*.5,7)}</g>`}
s+=GEO.top({k,fs:10.5,big:['GO','WU','M'],scale:[18,540],note:[412,548]});
s+=[['GO','bolt','#2bff9a'],['WU','hub','#2bff9a'],['M','flag','#e9f0f8']].map(([c,ic,col])=>{const [x,y]=GEO.at(c);return mapMark(x,y,9.5,icD(ic),col)}).join('');
s+=`<g id="twTr">${TR.map(()=>'<circle r="3.6" fill="#c9d6e6"/>').join('')}</g>`;
s+=`<g id="twMe"><circle r="13" fill="none" stroke="#2bff9a" stroke-width="2" class="ring"/><circle r="6.5" fill="#2bff9a" stroke="#04220f" stroke-width="2"/><text x="-13" y="4.5" text-anchor="end" font-size="13" font-weight="700" fill="#2bff9a" stroke="#050c1a" stroke-width="4" paint-order="stroke">TRK-024</text></g>`;
twMap.innerHTML=s;
}
const twDots=[...$('twTr').children],twMe=$('twMe');
function moveFleet(now){TR.forEach((t,i)=>{let f=(t.o+now*t.sp)%1;if(t.d<0)f=1-f;const [x,y]=lpos(t.l,f);twDots[i].setAttribute('cx',x.toFixed(1));twDots[i].setAttribute('cy',y.toFixed(1))})}

function tower(sn){
$('twClock').textContent=hm(START+m);
twMe.setAttribute('transform',`translate(${sn.xy[0].toFixed(1)} ${sn.xy[1].toFixed(1)})`);
$('twDoneR').setAttribute('d',doneD(sn));
$('twJam').setAttribute('opacity',stepAt(m)>=2&&m<GOs.t0?1:0);
paintBays();alerts();kpis();
}

/* ---------- controller ---------- */
const wsteps=$('wsteps'),scrub=$('wScrub'),pp=$('wPlay');
wsteps.innerHTML=ST.map((s,i)=>`<li><button type="button" data-k="${i}"><b>${i+1}</b><span>${esc(s.n)}</span></button></li>`).join('');
scrub.max=Math.round(T);
const sbtn=[...wsteps.querySelectorAll('button')];
function render(){
const sn=snap(m),k=stepAt(m);
phone(sn,k);tower(sn);
sbtn.forEach((b,i)=>{b.classList.toggle('on',i===k);b.classList.toggle('dn',i<k);if(i===k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
if(document.activeElement!==scrub)scrub.value=Math.round(m);
$('wTime').textContent=hm(START+m);
$('wPrev').disabled=m<=0;$('wNext').disabled=m>=T;
}
function setPP(){pp.innerHTML=playing?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M17 4v16"/></svg>Pause`:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>${m>=T?'Replay':'Play'}`}
const SPEED=14,HOLD=2600;
function tick(now){
if(!playing)return;const dt=Math.min(100,now-last);last=now;
if(hold>now){
const k=stepAt(m),half=hold-now<HOLD/rate/2;
if(k===2&&half&&!ackClick){ackClick=true;render()}
if(k===4&&half&&!bookClick){bookClick=true;render()}
requestAnimationFrame(tick);return}
const nm=Math.min(T,m+dt/1000*SPEED*rate),nxt=ST.find(s=>s.m>m+.001&&s.m<=nm);
if(nxt){m=nxt.m;hold=now+HOLD/rate}else m=nm;
render();
if(m>=T&&hold<=now){playing=false;setPP()}else requestAnimationFrame(tick);
}
function play(){if(m>=T){m=0;ackClick=bookClick=false}playing=true;last=performance.now();hold=0;setPP();requestAnimationFrame(tick)}
function stop(){playing=false;setPP()}
function jump(mm){stop();m=Math.max(0,Math.min(T,mm));if(m<ST[2].m)ackClick=false;if(m<ST[4].m)bookClick=false;render();setPP()}
pp.addEventListener('click',()=>playing?stop():play());
$('wPrev').addEventListener('click',()=>{const k=stepAt(m);jump(ST[m>ST[k].m+.5?k:Math.max(0,k-1)].m)});
$('wNext').addEventListener('click',()=>{const n=ST.find(s=>s.m>m+.001);jump(n?n.m:T)});
$('wSpd').addEventListener('click',e=>{rate=rate===1?2:1;e.currentTarget.textContent=rate+'×';e.currentTarget.setAttribute('aria-label','Speed '+rate+' times')});
wsteps.addEventListener('click',e=>{const b=e.target.closest('button');if(b)jump(ST[+b.dataset.k].m)});
scrub.addEventListener('input',()=>{stop();m=+scrub.value;if(m<ST[2].m)ackClick=false;if(m<ST[4].m)bookClick=false;render()});
phToast.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.a==='start'){play()}
else if(b.dataset.a==='ack'){ackClick=true;render()}
else if(b.dataset.a==='book'){bookClick=true;render()}
const f=phToast.querySelector('button')||$('wPlay');if(document.activeElement===document.body||!phToast.contains(document.activeElement))f.focus()});

/* live background: random bays + fleet, only while visible */
let vis=false;
new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting})).observe($('tower'));
if(!RM){
setInterval(()=>{if(!vis)return;const r=Math.floor(Math.random()*SITES.length),c=Math.floor(Math.random()*6);if(CTL.some(([a,b])=>a===r&&b===c)||bays[r][c]==='ft')return;bays[r][c]=['av','ch','rs'][Math.floor(Math.random()*3)];paintBays()},1800);
const loop=now=>{if(vis)moveFleet(now);requestAnimationFrame(loop)};requestAnimationFrame(loop);
}else moveFleet(0);
render();setPP();
}
