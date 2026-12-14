/* Wording owner: Johnny (principles) with Garrendir & Jasmin. Edit text here only.
   Source: team ecosystem map artifact, version 1797108900-b1ae (slide 2). **bold** marks emphasis. */
{
const PRINCIPLES=[
{t:'Neutral by design',b:['**No single owner**, Schwarz included','A members\' board, **small carriers included**']},
{t:'Your data stays yours',b:['Members decide **who sees what**','Shared planning data, **no business secrets**']},
{t:'Anchor first, then hand over',b:['Schwarz brings **its own hubs and freight**','Control **passes to members** as the network grows']},
{t:'Fair for every partner',b:['**Same rules** for everyone','Risks **shared**, not pushed onto the smallest']},
{t:'Easy to join, built to grow',b:['**Simple, low-cost** sign-up','Every member **adds value** for all']}];
/* Loop, clockwise from the top. LOOP[0] is the starting point. */
const LOOP=['Every driver gets more reliable stops','More carriers invest in e-trucks','Chargers are used more steadily','Operators and grid plan and build more'];
const START_LABEL='Start – enabled by eLogistics-X';
const KPIS=[
['Electric share of transport distance','Measured by','electric km ÷ total km of Schwarz freight, by carrier'],
['Partner trust index','Measured by','scorecard from partner surveys + disruptions per 1,000 charging sessions']];

/* ---------- rendering ---------- */
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fm=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
$('princ').innerHTML=PRINCIPLES.map(p=>`<li><h3>${esc(p.t)}</h3><ul>${p.b.map(x=>`<li>${fm(x)}</li>`).join('')}</ul></li>`).join('');
$('kpis').innerHTML=KPIS.map(k=>`<div class="kc"><b>${esc(k[0])}</b><span><i>${esc(k[1])}</i>${esc(k[2])}</span></div>`).join('');

/* flywheel: four nodes on a circle, starting at the top; a pulse travels clockwise */
const cx=380,cy=246,r=148,A=[-90,0,90,180].map(a=>a*Math.PI/180);
const pos=a=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
const R0=[19,13,13,13];
let s=`<defs><marker id="flyA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5 0 10z" fill="#2bff9a"/></marker></defs>`;
s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#1b2d4b" stroke-width="22"/>`;
A.forEach((a,i)=>{const a0=a+.2,a1=A[(i+1)%4]+(i===3?2*Math.PI:0)-.2,[x0,y0]=pos(a0),[x1,y1]=pos(a1);s+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="#2bff9a" stroke-width="3" marker-end="url(#flyA)" opacity=".75"/>`});
const LBL=[[cx,cy-r-32,'middle',[LOOP[0]]],[cx+r+26,cy-6,'start',['More carriers invest','in e-trucks']],[cx,cy+r+40,'middle',['Chargers are used','more steadily']],[cx-r-26,cy-6,'end',['Operators and grid','plan and build more']]];
/* start pill above the first label */
const pw=START_LABEL.length*7.7+28;
s+=`<rect x="${(cx-pw/2).toFixed(1)}" y="${cy-r-90}" width="${pw.toFixed(1)}" height="28" rx="14" fill="#2bff9a"/><text x="${cx}" y="${cy-r-71}" text-anchor="middle" font-size="14" font-weight="700" fill="#04220f">${esc(START_LABEL)}</text>`;
A.forEach((a,i)=>{const [x,y]=pos(a);s+=`<circle class="fn" data-i="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R0[i]}" fill="${i?'#0b1830':'#2bff9a'}" stroke="${i?'#2bff9a':'#050c1a'}" stroke-width="${i?3:4}"/>`;
const [lx,ly,an,ls]=LBL[i];s+=`<text x="${lx}" y="${ly}" text-anchor="${an}" font-size="${i?17:19}" font-weight="700" fill="${i?'#fff':'#2bff9a'}">${ls.map((t,j)=>`<tspan x="${lx}" dy="${j?21:0}">${esc(t)}</tspan>`).join('')}</text>`});
s+=`<text x="${cx}" y="${cy-6}" text-anchor="middle" font-size="25" font-weight="700" fill="#2bff9a" font-family="Inter Tight,Inter,sans-serif">Greater than</text><text x="${cx}" y="${cy+26}" text-anchor="middle" font-size="25" font-weight="700" fill="#2bff9a" font-family="Inter Tight,Inter,sans-serif">the sum of its parts</text>`;
s+=`<circle id="flyP" cx="${cx}" cy="${cy-r}" r="8" fill="#fff" stroke="#2bff9a" stroke-width="3"${RM?' opacity="0"':''}/>`;
const fly=$('fly');fly.innerHTML=s;
fly.setAttribute('aria-label','Loop. '+START_LABEL+': '+LOOP.join(', then ')+', and back to the start.');
if(!RM){
const p=$('flyP'),nodes=[...fly.querySelectorAll('.fn')];let vis=false,t0=null;
new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting})).observe(fly);
const loop=now=>{if(vis){if(t0===null)t0=now;const a=-Math.PI/2+((now-t0)/7000%1)*2*Math.PI,[x,y]=pos(a);p.setAttribute('cx',x.toFixed(1));p.setAttribute('cy',y.toFixed(1));
const k=Math.floor(((a+Math.PI/2)/(Math.PI/2)+.08)%4);nodes.forEach((n,i)=>n.setAttribute('r',R0[i]+(i===k?4:0)))}requestAnimationFrame(loop)};
requestAnimationFrame(loop);
}
}
