{
const P=c=>[(c[0]-5.6)*44,(55.3-c[1])*68];
const xy=c=>P(c).map(v=>v.toFixed(1)).join(' ');
const ln=a=>'M'+a.map(xy).join('L');
const DE=[[8.6,54.9],[9.4,54.83],[10,54.65],[10.2,54.4],[10.9,54.38],[11.1,54.05],[11.6,54.1],[12.3,54.25],[13,54.45],[13.5,54.6],[13.75,54.2],[14.25,53.93],[14.4,53.3],[14.12,52.83],[14.6,52.55],[14.7,52],[14.95,51.45],[15,51.05],[14.3,50.88],[13.5,50.62],[12.5,50.35],[12.1,50.25],[12.5,49.72],[13,49.3],[13.8,48.8],[13.45,48.45],[13,47.75],[12.75,47.62],[12.2,47.65],[11.3,47.42],[10.5,47.52],[10,47.6],[9.6,47.55],[8.6,47.62],[7.6,47.58],[7.6,48.05],[8.15,48.95],[7.05,49.12],[6.4,49.5],[6.45,49.85],[6.15,50.3],[6.05,50.75],[5.9,51],[6.2,51.4],[5.95,51.82],[6.8,51.95],[7.05,52.3],[7,53.3],[7.25,53.55],[8,53.65],[8.55,53.55],[8.7,53.9],[8.95,54.05],[8.85,54.45],[8.6,54.9]];
const C={HH:[10,53.55],H:[9.73,52.37],HI:[9.95,52.15],GO:[9.93,51.53],KS:[9.5,51.3],FD:[9.68,50.55],WU:[9.93,49.79],N:[11.08,49.45],IN:[11.43,48.77],M:[11.58,48.14],HN:[9.22,49.14],S:[9.18,48.78],UL:[9.99,48.4],A:[10.9,48.37],B:[13.4,52.52],L:[12.37,51.34],K:[6.96,50.94],F:[8.68,50.11],DO:[7.46,51.51],HB:[8.8,53.08],EF:[11.03,50.98],FR:[7.85,48],R:[12.1,49],DD:[13.74,51.05],MD:[11.63,52.13],HO:[11.92,50.31],KA:[8.4,49],OS:[8.05,52.28],KO:[7.6,50.36],MA:[8.47,49.49]};
/* main corridor of the driver walkthrough: A7 Hamburg to Würzburg, A3 to Nürnberg, A9 to München */
const R=['HH','H','HI','GO','KS','FD','WU','N','IN','M'];
const CORR=[R,['WU','HN','S','UL','A','M'],['HH','B'],['B','L','HO','N'],['K','F','WU'],['N','R'],['DO','K','KO','F'],['HB','OS','DO'],['HH','HB'],['F','MA','KA','FR'],['H','MD','B'],['L','DD'],['KS','EF','L'],['MA','HN'],['H','OS'],['KS','F']];

/* ---------- schematic road map (drawn by us; approximate, not to scale) ---------- */
const SEA=[[[7,53.3],[7.25,53.55],[8,53.65],[8.55,53.55],[8.7,53.9],[8.95,54.05],[8.85,54.45],[8.6,54.9],[8.2,55.5],[8.1,56.2],[3,56.2],[3,53.2],[4.8,53.1],[6.2,53.45]],
[[9.4,54.83],[10,54.65],[10.2,54.4],[10.9,54.38],[11.1,54.05],[11.6,54.1],[12.3,54.25],[13,54.45],[13.5,54.6],[13.75,54.2],[14.25,53.93],[14.6,54.1],[16.5,54.4],[16.5,56.2],[10.6,56.2],[10.3,55.6],[9.85,55.1]]];
const RIV=[
['Elbe',[[14.3,50.85],[13.74,51.05],[13.47,51.16],[13,51.56],[12.65,51.87],[12.25,51.85],[11.63,52.13],[11.97,52.54],[11.75,53],[10.57,53.37],[10,53.55],[9.13,53.9],[8.7,53.87]]],
['Weser',[[9.65,51.42],[9.45,51.83],[9.36,52.1],[8.92,52.29],[9.2,52.64],[8.8,53.08],[8.58,53.55],[8.5,53.8]]],
['Main',[[11.58,49.95],[10.9,49.9],[10.23,50.05],[9.93,49.79],[9.6,49.85],[9.52,49.76],[9.15,49.98],[8.68,50.11],[8.27,50]]],
['Rhein',[[7.6,47.58],[7.55,48],[8.3,49],[8.47,49.49],[8.27,50],[7.9,49.97],[7.6,50.36],[7.1,50.73],[6.96,50.94],[6.77,51.23],[6.75,51.43],[6.2,51.83]]],
['Donau',[[8.5,47.95],[9.22,48.08],[9.99,48.4],[10.78,48.72],[11.43,48.77],[12.1,49.02],[12.57,48.88],[12.96,48.83],[13.46,48.57]]]];
const FOR=[[10.65,51.75,.35,.13,-15],[10.75,50.62,.5,.1,-30],[9.45,50,.25,.17,0],[8.2,48.25,.2,.55,10],[13.1,48.95,.45,.18,-30],[10.1,53.05,.4,.16,0],[6.7,50.3,.3,.18,0],[8.2,51.2,.4,.14,0],[9.95,50.45,.18,.14,0],[7.8,49.3,.18,.22,0],[11.9,50.05,.2,.11,0],[8.6,52,.32,.07,-25],[8.95,49.6,.17,.14,0],[9.4,48.4,.6,.11,-20],[12.6,50.5,.45,.1,-15],[13.9,50.85,.3,.08,0],[11.5,47.6,.9,.1,0]];
const TOWNS=[[10.69,53.87],[10.13,54.32],[9.44,54.78],[12.1,54.09],[11.4,53.63],[13.26,53.56],[10.41,53.25],[10.08,52.62],[10.52,52.27],[10.79,52.42],[8.53,52.02],[7.63,51.96],[8.75,51.72],[11.97,51.48],[11.59,50.93],[12.92,50.83],[14.33,51.76],[13.06,52.4],[8.68,50.58],[8.02,50.87],[6.64,49.75],[7,49.23],[10.9,49.9],[11.58,49.95],[10.23,50.05],[9.15,49.98],[12.15,48.54],[13.46,48.57],[12.13,47.86],[10.32,47.73],[9.17,47.66],[8.12,53.53],[7.2,53.37],[8.21,53.14],[10.56,52.97],[11.86,52.6],[10.79,51.5],[10.32,50.98],[8.77,50.8],[8.7,48.89],[9.05,48.52],[10.09,48.84],[10.57,49.3],[11.86,49.44],[12.16,49.68],[12.96,48.83],[12.14,50.5],[12.5,50.72],[14.99,51.15],[14.55,52.34],[13.09,54.31],[13.38,54.09],[9.05,54.48],[8.7,53.87],[8.58,53.55],[9.36,52.1],[9.45,51.83]];
/* city labels: [key, name, side] */
const LAB=[['HH','Hamburg',1],['H','Hannover',-1],['HI','Hildesheim',1],['GO','Göttingen',1],['KS','Kassel',-1],['FD','Fulda',-1],['WU','Würzburg',1],['N','Nürnberg',1],['IN','Ingolstadt',1],['M','München',1],['B','Berlin',1],['F','Frankfurt',-1],['K','Köln',1],['S','Stuttgart',-1]];
/* motorway shields: [label, from, to, fraction] */
const SHIELD=[['A7','KS','FD',.5],['A3','WU','N',.5],['A9','IN','M',.45]];
const MAP={land:'#0e1b2d',out:'#091322',sea:'#0d2238',water:'#1d4469',forest:'#0d2a1f',minor:'#22344d',mwFill:'#5a4c33',mwCase:'#1a140b',lab:'#c9d4e2',halo:'#0a1424',shield:'#2b5bd0'};
/* smooth polyline through projected points (Catmull-Rom → cubic) */
function smooth(pts){
const p=pts.map(P);let d=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;
d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)} ${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`}
return d}
function blob(f){const [lo,la,rx,ry,rot]=f,[x,y]=P([lo,la]),RX=rx*44,RY=ry*68,n=9;let d='';
for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,w=1+.14*Math.sin(i*2.7+lo),px=Math.cos(a)*RX*w,py=Math.sin(a)*RY*w,r=rot*Math.PI/180;
d+=(i?'L':'M')+(x+px*Math.cos(r)-py*Math.sin(r)).toFixed(1)+' '+(y+px*Math.sin(r)+py*Math.cos(r)).toFixed(1)}return d+'Z'}
/* minor road network: each node to its nearest neighbours, gently curved */
const MINOR=(()=>{const N=[...Object.values(C),...TOWNS],seen=new Set();let d='';
N.forEach((a,i)=>{N.map((b,j)=>[j,Math.hypot((a[0]-b[0])*.62,a[1]-b[1])]).filter(q=>q[0]!==i).sort((p,q)=>p[1]-q[1]).slice(0,3).forEach(([j,dist])=>{
if(dist>1.15)return;const k=i<j?i+'-'+j:j+'-'+i;if(seen.has(k))return;seen.add(k);
const [x0,y0]=P(a),[x1,y1]=P(N[j]),mx=(x0+x1)/2,my=(y0+y1)/2,o=((i*7+j*3)%5-2)*.09;
d+=`M${x0.toFixed(1)} ${y0.toFixed(1)}Q${(mx-(y1-y0)*o).toFixed(1)} ${(my+(x1-x0)*o).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`})});return d})();
/* base map as an SVG string. k = map units per screen pixel; skip = label keys drawn elsewhere */
function base(o){
const k=o.k,skip=o.skip||[],fs=(o.fs||10.5)*k,M=MAP;
let s=`<rect x="-300" y="-300" width="1100" height="1200" fill="${M.out}"/>`;
s+=SEA.map(a=>`<path d="${ln(a)}Z" fill="${M.sea}"/>`).join('');
s+=`<path d="${ln(DE)}Z" fill="${M.land}" stroke="#2c4462" stroke-width="${1.2*k}" stroke-dasharray="${4*k} ${3*k}" stroke-linejoin="round"/>`;
s+=FOR.map(f=>`<path d="${blob(f)}" fill="${M.forest}"/>`).join('');
s+=`<path d="${MINOR}" fill="none" stroke="${M.minor}" stroke-width="${.9*k}" stroke-linecap="round"/>`;
s+=RIV.map(r=>`<path d="${smooth(r[1])}" fill="none" stroke="${M.water}" stroke-width="${(r[0]==='Rhein'||r[0]==='Elbe'||r[0]==='Donau'?2.4:1.8)*k}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
s+=CORR.map(c=>`<path d="${ln(c.map(x=>C[x]))}" fill="none" stroke="${M.mwCase}" stroke-width="${5*k}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
s+=CORR.map(c=>`<path d="${ln(c.map(x=>C[x]))}" fill="none" stroke="${M.mwFill}" stroke-width="${2.8*k}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
return s}
/* labels, shields, scale bar: drawn above the route */
function top(o){
const k=o.k,skip=o.skip||[],fs=(o.fs||10.5)*k,M=MAP;let s='';
if(o.shields!==false)s+=SHIELD.map(([t,a,b,f])=>{const [x0,y0]=P(C[a]),[x1,y1]=P(C[b]),x=x0+(x1-x0)*f,y=y0+(y1-y0)*f,w=22*k,h=14*k;
return `<g><rect x="${(x-w/2).toFixed(1)}" y="${(y-h/2).toFixed(1)}" width="${w}" height="${h}" rx="${4*k}" fill="${M.shield}" stroke="#e9f0f8" stroke-width="${1*k}"/><text x="${x.toFixed(1)}" y="${(y+3.4*k).toFixed(1)}" text-anchor="middle" font-size="${9.5*k}" font-weight="700" fill="#fff">${t}</text></g>`}).join('');
s+=LAB.filter(l=>!skip.includes(l[0])).map(([key,n,sd])=>{const [x,y]=P(C[key]);
const g=(o.big||[]).includes(key)?11:6;
return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2.6*k}" fill="${M.lab}" stroke="${M.halo}" stroke-width="${1.2*k}"/><text x="${(x+sd*g*k).toFixed(1)}" y="${(y+fs*.35).toFixed(1)}" text-anchor="${sd>0?'start':'end'}" font-size="${fs.toFixed(1)}" font-weight="600" fill="${M.lab}" stroke="${M.halo}" stroke-width="${3*k}" stroke-linejoin="round" paint-order="stroke">${n}</text>`}).join('');
if(o.scale){const [x,y]=o.scale,L=62;s+=`<g fill="#8fa0b6" font-size="${9*k}"><path d="M${x} ${y-4*k}V${y}H${x+L}V${y-4*k}" fill="none" stroke="#8fa0b6" stroke-width="${1.2*k}"/><text x="${x+L+5*k}" y="${y+1*k}">100 km</text></g>`}
if(o.note){const [x,y]=o.note;s+=`<text x="${x}" y="${y}" text-anchor="end" font-size="${9*k}" fill="#6f819a">Schematic map</text>`}
return s}
window.GEO={P,ln,DE,C,R,CORR,OUT:ln(DE)+'Z',pl:k=>ln(k.map(c=>C[c])),at:k=>P(C[k]),MAP,base,top};
}
