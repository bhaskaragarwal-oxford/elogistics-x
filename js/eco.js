/* Wording owner: Garrendir & Jasmin. Edit text here only.
   Source: team ecosystem map artifact, version 1797108900-b1ae (slide 1). **bold** marks emphasis. */
{
const REL={serve:{n:'User'},direct:{n:'Schwarz unit'},contract:{n:'Existing partner'},convince:{n:'To be won'},explore:{n:'To explore'}};

const LEAD={id:'lead',name:'Lead it',head:'Schwarz Group, orchestrated by Schwarz Logistics Solutions.',
chips:[['Brings','Anchor commitment'],['Wins','Industry leadership'],['Builds trust','Same rules for all']],
need:'**A way to lead** the group\'s e-transition and convene partners it cannot command',
bring:['**Anchor commitment** and long-term budget','**Neutral rules**','**Accountability** for the service promise'],
win:['**Leadership** in the industry\'s e-transition','**The neutral convener role**, as with the Future Days'],
risk:['**A public failure** of the pilot','**Being seen as not neutral**','**5 to 10 years** before it pays off'],
trust:['Binds itself to **the same slot rules** as everyone, so partners see no special treatment','**Publishes results**, including failures, so partners can judge the pilot on facts','Turns the **Future Days into a standing partner council** with real votes, so partners shape the rules'],
p:[['Schwarz Logistics Solutions','direct','Leads the group\'s e-transition as owner of the pilot','Reputation if the pilot fails in public','Long-term budget and patience (5 to 10 years)']]};

const GROUPS=[
{id:'equip',name:'Truck manufacturers',head:'They supply the trucks, the money and the permits.',
card:{bring:['E-trucks','Lease deals for small carriers'],win:['Steady buyer base','Schwarz as a showcase buyer'],trust:['Schwarz loads guaranteed from day one']},
need:'**Trucks carriers can afford**, and funding and permits that go where chargers get used',
bring:['**E-trucks**, service and vehicle data','**Lease or pay-per-use deals**, so small carriers don\'t have to buy outright','**Public funding**, permits and rules'],
win:['**A predictable buyer base**','**Lower risk** via long-term Schwarz contracts','**Climate targets met**, and funding that gets used'],
risk:['**Residual-value** and technology risk','**Slow permits** and rules that block autonomous trucks','**Money spent** on underused sites'],
trust:['**Schwarz loads guaranteed from day one**, so financiers and truck manufacturers back real demand','**Truck manufacturers, Schwarz and politicians at one table**, so rules and permits keep pace'],
p:[['Truck manufacturers (Daimler Truck, Volvo, Renault)','contract','Sales volume and a reference customer (MAN and Iveco also at the Future Days)','Slow ramp-up and real-world failures becoming visible','Service, availability and data access'],
['Finance partners','convince','A new market, with lower risk via long-term Schwarz contracts','High residual-value risk on e-trucks','Leasing and pay-per-use for small carriers (e.g. rental like hylane)'],
['Schwarz Corporate Solutions','direct','Efficiency, and better terms to pass on to small carriers (idea)','Purchasing could look like favouring certain makers'],
['Federal government and Baden-Württemberg','convince','Climate targets met, and funding that actually gets used','Funding without effect and slow permits','Fast permits and clear rules, incl. autonomous trucks'],
['Local communities','convince','Local jobs (maintenance, services), less noise and CO2','More truck traffic at the hubs','Sites, acceptance and support for permits']]},
{id:'power',name:'Charging operators',head:'They build and run the chargers.',
card:{bring:['Chargers and grid','Daily operations'],win:['Guaranteed demand','Entry into the logistics market'],trust:['Volume committed up front','Universal chargers for any operator']},
need:'**Enough guaranteed truck demand** at each site to justify chargers and grid capacity',
bring:['**Chargers** and grid connections at the hubs','**Day-to-day operations**','**Backup options** such as battery swapping'],
win:['**Guaranteed Schwarz demand**','**Truck-ready sites** and higher charger use','**A way to expand into the logistics market**'],
risk:['**Low use at first**','**Relying on one anchor customer**','**Own booking tools sidelined**'],
trust:['**Anchor volume committed** up front, so operators can justify building','**Universal chargers that work for any operator**, so no one is locked in, Schwarz included','**Published uptime** and recovery rules, so carriers can see the promise is kept'],
p:[['Milence','contract','Higher use of its parks, e.g. Barsinghausen with priority access for Kaufland','Low use elsewhere, and its own booking tool','Interoperable access'],
['EnBW and Netze BW','convince','Truck-ready sites plus guaranteed Schwarz demand','Low use at first, and its network is built for cars','Faster grid connections and sites'],
['Large logistics providers (e.g. DHL)','explore','Higher charger use and lower cost per charge by sharing hubs','Competitors: needs a neutral model. DHL already builds its own network with E.ON','Open chargers to each other\'s carriers'],
['Battery swap (e.g. CATL, Swaptopus)','explore','Access to a large European retail logistics network','Early stage: first truck swap hubs planned in the UK in 2027','Battery swap as a long-term backup']]},
{id:'connect',name:'Platform and data',head:'They tie the network together.',
card:{bring:['Cockpit','Mobile app'],win:['New platform use case','Entry into the logistics market'],trust:['Firewalled, EU-compliant data','Open interfaces']},
need:'**One central booking platform** where carriers find, book and manage charging, with data they trust',
bring:['**Cockpit** on STACKIT, run by Digits','**Mobile app** for routes and booked stops','**Neutral, EU-compliant data rules**'],
win:['**New platform use case**','**Entry into the logistics market**, including heavy trucks','**End to fragmentation**'],
risk:['**Carriers distrusting** a Schwarz-run platform','**Low adoption** of shared standards','**Overlap** with services like Hubject'],
trust:['**Firewalled, auditable data compliant with EU regulation**, so partners can check their information stays theirs','**Open interfaces**, so carriers keep their own fleet software and are never stuck with Schwarz','The platform **connects to other charging networks**, so it complements them rather than competing'],
p:[['Schwarz Digits','direct','A use case for its technology and a new platform business','Data breach or loss of trust in a Schwarz-owned platform','Neutral data rules'],
['Data partner (e.g. Catena-X, Mobility Data Space)','convince','Growth into logistics and more partners','Low adoption','Shared, EU-compliant data standards'],
['Interoperability partner (e.g. Hubject)','convince','Network growth into heavy trucks and an end to fragmentation','Truck standards unproven, and overlap with Schwarz\'s own platform'],
['Fleet and telematics tools (e.g. eTrucker app)','explore','More users and new data services','Providers still to be researched','Connect existing tools to the cockpit, so carriers don\'t switch systems']]},
{id:'supply',name:'Freight and sites',head:'They supply the freight and the land.',
card:{bring:['Guaranteed daily loads','Land at ~250 centres'],win:['On-time deliveries','Steadier, lower costs'],trust:['Separate charging zones, deliveries never blocked','Same slot rules for all']},
need:'**Reliable, lower-carbon supply of goods**, at stable cost and without disruption',
bring:['**Guaranteed daily loads** and delivery windows','**Return-tour loads**','**Land** at about 250 logistics centres'],
win:['**Deliveries on schedule** through the switch','**Lower, steadier transport costs**','**Climate targets** and an industry leadership role'],
risk:['**Investing ahead of demand**','**Outside trucks** disrupting yards and loading','**Rivals\' carriers** on site'],
trust:['Charging in **separate zones from the loading docks**, so charging queues never block day-to-day deliveries or store supply','Schwarz\'s own trucks follow **the same slot rules**, so outside carriers get a fair turn','**Clearly defined recovery processes**, so delivery windows hold'],
p:[['Lidl and Kaufland logistics centres','direct','Hubs at their own sites, lower and steadier transport costs, climate targets','Investing ahead of demand, congestion and loading disruption','Freight volume as anchor demand'],
['Stores (Lidl and Kaufland)','serve','Deliveries on schedule, with charging built into the tour plan','Tighter tour plans and missed windows if a stop slips'],
['Schwarz Produktion','direct','Fewer empty runs and a greener inbound chain (idea)','Changing established transport arrangements'],
['Suppliers (Kaufland cooperations)','contract','Cheaper, greener transport on electric return tours','Process changes to pickup schedules','Fixed pickup windows']]},
{id:'move',name:'Carriers and drivers',head:'They run the trucks and the trips.',
card:{bring:['Trucks and daily trips','Honest feedback'],win:['Guaranteed charging and quality breaks','No time lost charging','Easy start to e-trucks'],trust:['Grace window, rebooking','A governance seat for small carriers']},
need:'**Charging they can count on** and a low-cost way in, so switching part of the fleet pays off',
bring:['**Trucks, drivers and daily trips** that fill the chargers','**Bundled demand** via networks like ELVIS','**Honest feedback** on every stop'],
win:['**Guaranteed charging and quality break time** for drivers, with a booked stop that fits legal breaks','**No time lost** waiting to charge','**An easy start with e-trucks**, without going alone'],
risk:['**High upfront costs**, residual-value risk','**Exposing route and fleet data**','**Losing independence** in a network'],
trust:['**A grace window and rebooking rights**, agreed up front, so a delay does not cost the booking','Carriers **keep control of their data** under neutral EU rules, so no shipper sees their routes','**A seat at the governance table for small carriers**, so they help set the rules, not just follow them'],
p:[['Drivers','serve','Reserved slots that fit breaks, rest stops and perks (e.g. coffee, meal deals)','New routines, and a badly run stop costs their break','Use the app and booking'],
['Small and mid-sized carriers','serve','Charging certainty, lower entry costs, simple processes','Upfront costs and sharing route data','Switch part of the fleet and share data under clear rules'],
['Large carriers','serve','Reliability at scale, a fleet view, live rebooking and CO2 reports','Lock-in, and fleet and route data exposed to a shipper','Switch part of the fleet and share data under clear rules'],
['Carrier networks (e.g. ELVIS)','convince','Fair hub access and better terms for ~250 mid-sized members at once','Losing independence, and promising members access that falls short','Bundled demand from their members'],
['PreZero','direct','Faster electrification of its waste fleets as an early user','Hubs may not suit waste trucks (to check)','Pilot participation'],
['Einride','contract','A long-term customer and real-world use (Möckmühl park, autonomous pilot with Lidl)','Depending on Schwarz, and autonomous trucks held back by German law','More routes and hubs']]}];

/* example partners per group, names from the p lists above, each with its status */
const EX={
equip:[['Daimler Truck, Volvo, Renault','existing partners'],['Finance partners, Federal government and Baden-Württemberg','to be won']],
power:[['Milence','existing partner'],['EnBW and Netze BW','to be won'],['DHL, CATL, Swaptopus','to explore']],
connect:[['Schwarz Digits','Schwarz unit'],['Catena-X, Mobility Data Space, Hubject','to be won'],['eTrucker app','to explore']],
supply:[['Lidl and Kaufland logistics centres, Schwarz Produktion','Schwarz units'],['Kaufland supplier cooperations','existing partner']],
move:[['Einride','existing partner'],['PreZero','Schwarz unit'],['ELVIS','to be won']]};
GROUPS.forEach(g=>{g.card.ex=EX[g.id]});

/* ---------- rendering (no wording below) ---------- */
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON={equip:'<path d="M3 11h20v15H3zM23 17h8l5 5v4H23z"/><circle cx="11" cy="28" r="3.5"/><circle cx="29" cy="28" r="3.5"/>',
power:'<path d="M22 4L8 22h10l-2 14 16-20H22z"/>',
connect:'<circle cx="9" cy="20" r="6"/><circle cx="31" cy="20" r="6"/><path d="M15 20h10"/>',
supply:'<path d="M4 18L20 7l16 11v16H4zM13 34V22h14v12"/>',
move:'<circle cx="20" cy="12" r="6"/><path d="M8 35c0-7 5-11 12-11s12 4 12 11"/>',
lead:'<circle cx="20" cy="20" r="6"/><path d="M20 4v6M20 30v6M4 20h6M30 20h6"/>'};
const icon=k=>`<span class="pic"><svg viewBox="0 0 40 40" aria-hidden="true">${ICON[k]}</svg></span>`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fm=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const blk=v=>Array.isArray(v)?'<ul>'+v.map(x=>'<li>'+fm(x)+'</li>').join('')+'</ul>':'<p>'+fm(v)+'</p>';
const ul=a=>'<ul>'+a.map(x=>Array.isArray(x)?`<li>${esc(x[0])} <em class="st ${x[1].startsWith('to ')?'pot':''}">${esc(x[1])}</em></li>`:'<li>'+esc(x)+'</li>').join('')+'</ul>';
const ROWS=[['bring','What they bring',''],['win','What they win','w'],['trust','How we build trust','t'],['ex','Example partners','x']];

$('leadBtn').innerHTML=`${icon('lead')}<b>${esc(LEAD.name)}</b><span class="ln">Schwarz Group<small>orchestrated by Schwarz Logistics Solutions</small></span><span class="lch">${LEAD.chips.map(c=>`<i><u>${esc(c[0])}</u>${esc(c[1])}</i>`).join('')}</span><span class="pm" aria-hidden="true">+</span>`;
const grid=$('pgrid');
grid.innerHTML=ROWS.map((r,i)=>`<div class="pband ${r[2]}" style="grid-row:${i+2}"></div><div class="rl ${r[2]}" style="grid-row:${i+2}">${r[1]}</div>`).join('')+
GROUPS.map((g,k)=>`<article class="pc" style="grid-column:${k+2}"><div class="ph0"><span class="pn">${k+1}</span>${icon(g.id)}<h3>${esc(g.name)}</h3></div>${ROWS.map(r=>`<div class="ps ${r[2]}"><b class="il">${r[1]}</b>${ul(g.card[r[0]])}</div>`).join('')}<div class="pf"><button type="button" class="pcb" data-g="${g.id}" aria-haspopup="dialog" aria-expanded="false" aria-controls="povl"><span class="vh">Open details: ${esc(g.name)}</span></button><span class="pm" aria-hidden="true">+</span></div></article>`).join('');

/* connector from the lead bar to each card */
const wire=$('pwire');
function drawWire(){
const box=wire.parentNode.getBoundingClientRect(),lb=$('leadBtn').getBoundingClientRect(),cards=[...grid.querySelectorAll('.pc')].map(c=>c.getBoundingClientRect());
if(getComputedStyle(grid).display!=='grid'||!cards.length){wire.innerHTML='';return}
const y0=lb.bottom-box.top,y1=cards[0].top-box.top,mid=(y0+y1)/2,cx=lb.left+lb.width/2-box.left,xs=cards.map(c=>c.left+c.width/2-box.left);
wire.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
wire.innerHTML=`<path d="M${cx} ${y0}V${mid}M${xs[0]} ${mid}H${xs[xs.length-1]}${xs.map(x=>`M${x} ${mid}V${y1}`).join('')}" stroke="#2bff9a" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
}
new ResizeObserver(drawWire).observe(grid);addEventListener('resize',drawWire);

/* detail overlay */
const ovl=$('povl'),dlg=$('pdlg');
let cur=null,from=null;
const ALL=[...GROUPS,LEAD];
function open(id,trigger){
const g=ALL.find(x=>x.id===id),k=GROUPS.indexOf(g);cur=id;if(trigger)from=trigger;
const ps=g.p.map((p,j)=>{const r=REL[p[1]];return `<div class="pr${g.p.length===1?' open':''}"><button type="button" aria-expanded="${g.p.length===1}" aria-controls="pr${j}"><span class="pnm">${esc(p[0])}</span><span class="rs">${r.n}</span></button><div class="dd" id="pr${j}"><p><b>Wins:</b> ${esc(p[2])}</p><p><b>Risks:</b> ${esc(p[3])}</p>${p[4]?`<p><b>Commits:</b> ${esc(p[4])}</p>`:''}</div></div>`}).join('');
dlg.innerHTML=`<div class="pdh">${k>=0?`<span class="pn big">${k+1}</span>`:''}${icon(g.id)}<h3 id="pdT"><strong>${esc(g.name)}.</strong> <span>${esc(g.head)}</span></h3><button type="button" class="px" id="pX" aria-label="Close">×</button></div>
<div class="pdb"><div class="qs"><div class="q"><b>What they need</b>${blk(g.need)}</div><div class="q"><b>What they bring</b>${blk(g.bring)}</div><div class="q win"><b>What they win</b>${blk(g.win)}</div><div class="q risk"><b>What they might risk</b>${blk(g.risk)}</div></div>
<div class="pt"><h4>Partners in this group</h4>${ps}</div></div>
<div class="trb"><b>How trust is built</b>${blk(g.trust)}</div>`;
$('pPrev').hidden=$('pNext').hidden=k<0;
document.querySelectorAll('.pcb,#leadBtn').forEach(b=>{const on=(b.dataset.g||'lead')===id;b.setAttribute('aria-expanded',on);b.closest('.pc,#leadBtn')?.classList.toggle('on',on)});
if(!ovl.classList.contains('show')){ovl.hidden=false;void ovl.offsetWidth;ovl.classList.add('show');document.body.classList.add('noscroll')}
dlg.scrollTop=0;$('pX').focus();
}
function close(){
ovl.classList.remove('show');document.body.classList.remove('noscroll');
const done=()=>{ovl.hidden=true};RM?done():setTimeout(done,200);
document.querySelectorAll('.pcb,#leadBtn').forEach(b=>{b.setAttribute('aria-expanded',false);b.closest('.pc,#leadBtn')?.classList.remove('on')});
cur=null;if(from)from.focus();
}
function step(d){const k=GROUPS.findIndex(g=>g.id===cur);if(k<0)return;const n=GROUPS[(k+d+GROUPS.length)%GROUPS.length];from=grid.querySelector(`.pcb[data-g="${n.id}"]`);open(n.id)}
grid.addEventListener('click',e=>{const b=e.target.closest('.pcb');if(b)open(b.dataset.g,b)});
$('leadBtn').addEventListener('click',e=>open('lead',e.currentTarget));
$('pPrev').addEventListener('click',()=>step(-1));$('pNext').addEventListener('click',()=>step(1));
ovl.addEventListener('click',e=>{if(e.target===ovl)close()});
dlg.addEventListener('click',e=>{if(e.target.closest('#pX')){close();return}const b=e.target.closest('.pr>button');if(b){const p=b.parentNode,o=!p.classList.contains('open');p.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}});
document.addEventListener('keydown',e=>{
if(ovl.hidden)return;
if(e.key==='Escape'){e.preventDefault();close()}
else if(e.key==='ArrowRight'){e.preventDefault();step(1)}
else if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}
else if(e.key==='Tab'){const f=[...ovl.querySelectorAll('button:not([hidden])')].filter(b=>b.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});
}
