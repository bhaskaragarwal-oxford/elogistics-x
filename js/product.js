{
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* hub drawing */
{
let t='';for(let x=40,j=0;x<1600;x+=72,j++){const v=36+(j%3)*16;t+=`<circle cx="${x}" cy="${v}" r="26" fill="#123826"/><circle cx="${x-7}" cy="${v-7}" r="13" fill="#185034"/>`}
$('trees').innerHTML=t;
let p='';for(let r=0;r<10;r++)for(let c=0;c<14;c++){if(c===6)continue;const x=258+c*68,y=158+r*44;p+=`<rect x="${x}" y="${y}" width="60" height="34" fill="#1c3a6e"/><rect x="${x}" y="${y}" width="60" height="4" fill="#4a7bd0"/>`}
$('pv').innerHTML=p;
let d='';for(let i=0;i<7;i++){const x=290+i*112;d+=`<rect x="${x}" y="610" width="70" height="10" fill="#2bff9a" opacity=".5"/>`;
if(i<6)d+=`<rect x="${x+82}" y="640" width="16" height="26" rx="3" fill="#13233b" stroke="#3a5a86" stroke-width="2"/><circle cx="${x+90}" cy="650" r="4" fill="#2bff9a"/>`;
if(i===2)d+=`<rect x="${x-4}" y="622" width="78" height="184" rx="10" fill="none" stroke="#2bff9a" stroke-width="4" class="pulse"/>`;
if([0,1,2,4,5].includes(i))d+=`<use href="#tTop" x="${x+5}" y="628" width="60" height="169"/>`;
if(i===2)d+=`<path d="M${x+90} 666C${x+90} 740 ${x+60} 760 ${x+50} 770" fill="none" stroke="#9fb0c2" stroke-width="5" stroke-linecap="round"/><rect class="pal" x="${x+23}" y="690" width="24" height="18" rx="2" fill="#c8a36a"/><rect class="pal b" x="${x+23}" y="690" width="24" height="18" rx="2" fill="#c8a36a"/>`}
$('docks').innerHTML=d;
}

/* road through the three products, drawn on a schematic road map (A7 → A3 → A9; not to scale) */
const jr=$('journey'),road=$('road'),rmap=$('rmap'),rA=$('rA'),trk=$('trk'),stops=[...jr.querySelectorAll('.stop')],pA=[...document.querySelectorAll('#pnav a')];
let L=0,S=[],mapKey='';
const MP=GEO.MAP;
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* places along the road, used only to shape the map background: zone 0 = Hamburg → product 1, 1 = product 1, 2 = → product 2, 3 = product 2, 4 = → product 3, 5 = product 3, 6 = → München */
const ALONG=[
{z:0,f:.2,t:'river',n:'Elbe'},{z:0,f:.72,t:'city',n:'Hannover'},
{z:1,f:.14,t:'city',n:'Hildesheim'},{z:1,f:.44,t:'city',n:'Göttingen'},{z:1,f:.6,t:'river',n:'Weser'},{z:1,f:.76,t:'city',n:'Kassel'},
{z:3,f:.5,t:'city',n:'Fulda'},
{z:5,f:.3,t:'river',n:'Main'},{z:5,f:.52,t:'city',n:'Green Hub'},
{z:6,f:.18,t:'city',n:'Nürnberg'},{z:6,f:.62,t:'river',n:'Donau'},{z:6,f:.82,t:'city',n:'Ingolstadt'}];

const lAtY=y=>{let lo=0,hi=S.length-1;while(lo<hi){const m=(lo+hi)>>1;if(S[m][1]<y)lo=m+1;else hi=m}return S[lo][0]};
function build(){
const mob=matchMedia('(max-width:860px)').matches,W=jr.clientWidth,H=jr.offsetHeight,rw=mob?22:40;
[road,rmap].forEach(el=>{el.setAttribute('width',W);el.setAttribute('height',H);el.setAttribute('viewBox',`0 0 ${W} ${H}`)});
const X=s=>{if(mob)return 25;const i=s.querySelector('.in');return s.dataset.side==='l'?i.offsetLeft-48:i.offsetLeft+i.offsetWidth+48};
const sp=$('start').querySelector('.in'),ep=$('end').querySelector('.in');
let x=mob?25:W/2,y=$('start').offsetTop+sp.offsetTop+(mob?sp.offsetHeight/2:sp.offsetHeight);
let d=`M${x} ${y}`;const mk=[],zones=[];
stops.forEach((s,i)=>{const nx=X(s),t=s.offsetTop+(mob?36:80),b=s.offsetTop+s.offsetHeight-(mob?36:80),k=Math.max(20,(t-y)*.55);
d+=`C${x} ${y+k} ${nx} ${t-k} ${nx} ${t}L${nx} ${b}`;mk.push([nx,t+(mob?40:70),i+1]);zones.push([y,t],[t,b]);x=nx;y=b});
const ex=mob?25:W/2,ey=$('end').offsetTop+ep.offsetTop+(mob?ep.offsetHeight/2:0),k=Math.max(20,(ey-y)*.55);
d+=`C${x} ${y+k} ${ex} ${ey-k} ${ex} ${ey}`;zones.push([y,ey]);
['rE','rA','rL','rR','rP'].forEach(id=>$(id).setAttribute('d',d));
$('rE').setAttribute('stroke-width',rw+6);rA.setAttribute('stroke-width',rw);$('rL').setAttribute('stroke-width',0);$('rR').setAttribute('stroke-width',2);$('rP').setAttribute('stroke-width',Math.round(rw*.5));
L=rA.getTotalLength();S=[];for(let i=0;i<=1200;i++){const l=L*i/1200;S.push([l,rA.getPointAtLength(l).y])}
$('rP').style.strokeDasharray=L+' '+L;
const r=mob?12:19;
$('rM').innerHTML=mk.map(([a,b,n])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#050c1a" stroke="#2bff9a" stroke-width="3"/><text x="${a}" y="${b}" dy=".35em" text-anchor="middle" fill="#fff" font-size="${mob?12:16}" font-weight="700">${n}</text>`).join('');
const z=mob?.6:1,u=$('trkU');u.setAttribute('x',-15*z);u.setAttribute('y',-42*z);u.setAttribute('width',30*z);u.setAttribute('height',85*z);

/* the track itself carries no labels: places along it only shape the map background (towns, rivers) */
const towns=[],rivers=[];
ALONG.forEach(it=>{const zz=zones[it.z];if(!zz)return;const yy=zz[0]+(zz[1]-zz[0])*it.f,p=rA.getPointAtLength(lAtY(yy));
if(it.t==='river')rivers.push([p.y,it.n]);else if(it.t==='city')towns.push([p.x,p.y])});
let sb=sp,sy=0;while(sb&&sb!==jr){sy+=sb.offsetTop;sb=sb.offsetParent}sy+=sp.offsetHeight;
$('rLab').innerHTML=`<text x="${mob?50:W/2-40}" y="${sy+(mob?30:34)}"${mob?'':' text-anchor="end"'} font-size="12" fill="#6f819a">Schematic map, not to scale</text>`;
const key=W+'x'+H+(mob?'m':'');
if(key!==mapKey){mapKey=key;mapBg(W,H,d,mob,towns,rivers)}
update();
}

function mapBg(W,H,d,mob,towns,rivers){
const R=rng(11),f=v=>v.toFixed(1);
let s=`<defs><mask id="rmM" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#3d3d3d"/>`+
[[mob?240:860,.22],[mob?150:540,.32],[mob?90:280,.55]].map(([sw,o])=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')+`</mask></defs>`;
s+=`<rect width="${W}" height="${H}" fill="${MP.land}"/>`;
let g='';
/* forests and parks */
for(let i=0;i<H/170;i++){const cx=R()*W,cy=R()*H,rx=50+R()*130,ry=35+R()*90,n=10;let p='';
for(let j=0;j<=n;j++){const a=j/n*2*Math.PI,w=1+.18*Math.sin(j*2.3+i);p+=(j?'L':'M')+f(cx+Math.cos(a)*rx*w)+' '+f(cy+Math.sin(a)*ry*w)}g+=`<path d="${p}Z" fill="${MP.forest}"/>`}
/* towns along the route: built-up area with a street grid */
towns.forEach(([cx,cy],i)=>{const rr=(mob?60:95)+R()*30,rot=(R()*40-20).toFixed(0);let p='';
for(let o=-rr;o<=rr;o+=15){const h=Math.sqrt(Math.max(0,rr*rr-o*o));p+=`M${f(cx+o)} ${f(cy-h)}V${f(cy+h)}M${f(cx-h)} ${f(cy+o)}H${f(cx+h)}`}
g+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rr)}" fill="#13223a"/><path d="${p}" transform="rotate(${rot} ${f(cx)} ${f(cy)})" stroke="#1d2f4a" stroke-width="1.2"/>`});
/* minor roads */
let mr='';
for(let y=60+R()*60;y<H;y+=120+R()*110){let p=`M-20 ${f(y)}`,yy=y;for(let x=0;x<=W+40;x+=W/4){const ny=yy+(R()-.5)*110;p+=`Q${f(x+W/8)} ${f(yy+(R()-.5)*90)} ${f(x+W/4)} ${f(ny)}`;yy=ny}mr+=p}
for(let x=R()*140;x<W;x+=(mob?110:190)+R()*170){let y0=R()*H,p=`M${f(x)} ${f(y0)}`,xx=x;const len=500+R()*1000;for(let y=y0;y<y0+len;y+=250){const nx=xx+(R()-.5)*120;p+=`Q${f(xx+(R()-.5)*80)} ${f(y+125)} ${f(nx)} ${f(y+250)}`;xx=nx}mr+=p}
g+=`<path d="${mr}" fill="none" stroke="${MP.minor}" stroke-width="2" stroke-linecap="round"/>`;
/* other motorways crossing the route (A2 near Hannover, A6 near Nürnberg) */
const hv=towns[0],nb=towns[towns.length-2];
[[hv,-60],[nb,50]].forEach(([t,o])=>{if(!t)return;const y=t[1]+o;const p=`M-20 ${f(y+40)}C${f(W*.3)} ${f(y-30)} ${f(W*.6)} ${f(y+60)} ${f(W+20)} ${f(y-20)}`;
g+=`<path d="${p}" fill="none" stroke="${MP.mwCase}" stroke-width="${mob?7:11}"/><path d="${p}" fill="none" stroke="${MP.mwFill}" stroke-width="${mob?4:7}"/>`});
/* rivers */
rivers.forEach(([y])=>{let p=`M-30 ${f(y+30)}`,yy=y+30;for(let x=0;x<=W+60;x+=W/5){const ny=y+(R()-.5)*70;p+=`Q${f(x+W/10)} ${f(yy+(R()-.5)*60)} ${f(x+W/5)} ${f(ny)}`;yy=ny}
g+=`<path d="${p}" fill="none" stroke="${MP.water}" stroke-width="${mob?7:12}" stroke-linecap="round"/>`});
s+=`<g mask="url(#rmM)">${g}</g>`;
rmap.innerHTML=s;
}
function update(){
if(!S.length)return;
const ty=innerHeight*.5-jr.getBoundingClientRect().top;
const l=lAtY(ty),p=rA.getPointAtLength(l),end=l>L-3,q=rA.getPointAtLength(end?l-3:l+3);
const a=end?Math.atan2(p.y-q.y,p.x-q.x):Math.atan2(q.y-p.y,q.x-p.x);
trk.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(a*180/Math.PI-90).toFixed(1)})`);
$('rP').style.strokeDashoffset=L-l;
let cur=-1;stops.forEach((s,i)=>{if(ty>=s.offsetTop)cur=i});
if(ty>jr.offsetHeight)cur=stops.length;
pA.forEach((n,i)=>{n.classList.toggle('on',i===cur);n.classList.toggle('dn',i<cur)});
}
let qd=0;
addEventListener('scroll',()=>{if(!qd){qd=1;requestAnimationFrame(()=>{qd=0;update()})}},{passive:true});
addEventListener('resize',update);
let rq=0;new ResizeObserver(()=>{cancelAnimationFrame(rq);rq=requestAnimationFrame(build)}).observe(jr);

/* station configurator */
const SZ={2:'S · 2 bays',4:'M · 4 bays',6:'L · 6 bays',10:'XL · 10+ bays'};
const OCC=[1,1,0,1,0,1,1,0,1,1];
function plan(n){
const W=920,x0=40,w=W/n,tw=Math.min(46,w*.5),th=tw*124/44;
let s=`<rect x="10" y="8" width="980" height="214" rx="16" fill="#060e1d"/><rect x="${x0}" y="26" width="${W}" height="178" rx="10" fill="#0b1830" stroke="#2a4166" stroke-width="2" stroke-dasharray="8 6"/>`;
for(let i=0;i<n;i++){const lx=x0+i*w,cx=lx+w/2;
if(i>0)s+=`<path d="M${lx} 34V196" stroke="#1b2d4b" stroke-width="2"/>`;
if(i===1)s+=`<rect x="${lx+4}" y="30" width="${w-8}" height="170" rx="8" fill="#2bff9a" fill-opacity=".1" stroke="#2bff9a" stroke-width="3"/>`;
s+=`<rect x="${lx+6}" y="36" width="12" height="20" rx="2" fill="#2a4166"/><circle cx="${lx+12}" cy="62" r="3" fill="#2bff9a"/>`;
if(OCC[i])s+=`<use href="#tTop" x="${cx-tw/2}" y="${118-th/2}" width="${tw}" height="${th}"/>`;
}
s+=`<text x="${x0+w*1.5}" y="218" text-anchor="middle" font-size="15" font-weight="600" fill="#2bff9a">Reserved</text>`;
$('plan').innerHTML=s;$('cfgT').textContent=SZ[n];
document.querySelectorAll('#cfgSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n==n));
}
$('cfgSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)plan(+b.dataset.n)});
plan(4);

/* timed demos, only while visible */
const cdT=$('cdT'),cdB=$('cdB'),cdS=$('cdS'),cdO=$('cdO'),cdI=$('cdI');
function cdDraw(t){const sec=Math.round(2700*(1-t)),b=Math.round(43+50*t);
cdT.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
cdB.textContent=b+'%';cdO.style.strokeDashoffset=326.73*t;cdI.style.strokeDashoffset=238.76*(1-b/100);
cdS.textContent=t>=1?'Break done · charged · go':'Bay 3 · 400 kW'}
const gP=$('gP'),gB=$('gB'),eP=$('eP'),eB=$('eB'),hS=$('hS');
function hubDraw(t){const e=Math.round(45+50*t);gP.textContent=Math.round(33*t)+' / 33';gB.style.width=t*100+'%';eP.textContent=e+'%';eB.style.width=e+'%';hS.textContent=t>=1?'Ready for München':'Dock 3 · charging while loading'}
const vis={cd:false,hub:false};
const io=new IntersectionObserver(es=>es.forEach(e=>{vis[e.target.dataset.k]=e.isIntersecting}));
[$('chIll'),$('hubIll')].forEach(el=>io.observe(el));
if(RM){cdDraw(1);hubDraw(1)}
else{cdDraw(0);hubDraw(0);
const loop=now=>{if(vis.cd)cdDraw(Math.min(1,(now%19000)/16000));if(vis.hub)hubDraw(Math.min(1,(now%17000)/14000));requestAnimationFrame(loop)};
requestAnimationFrame(loop)}
}
