/* Summary visual (closing section): the digital layer on top, the physical infrastructure below,
   linked by booked slots and live data. Wording owner: Garrendir & Jasmin. */
{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const T={dl:'Digital layer',ck:'Smart Cockpit',app:'Mobile app',tw:'Control Tower',link:'booked slots · live data',pi:'Physical infrastructure',
phys:[['Modular Highway Charging',0],['Green Logistics Hub',0],['Battery swap · future',1]]};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function renderSummary(el){
if(!el)return;
const G='#2bff9a',B='#6f8cff',AMB='#ffb547',xs=[210,600,990];
let s=`<svg viewBox="0 0 1200 544"role="img" aria-label="Summary: the Smart Cockpit, with the mobile app and the Control Tower, connects through booked slots and live data to modular highway charging, the Green Logistics Hub and, in future, battery swap.">`;
/* bands */
s+=`<rect x="10" y="10" width="1180" height="190" rx="26" fill="rgba(43,255,154,.05)" stroke="rgba(43,255,154,.4)" stroke-width="1.5"/>`;
s+=`<text x="38" y="48" font-size="15" font-weight="700" letter-spacing="1.6" fill="${G}">${esc(T.dl.toUpperCase())}</text>`;
s+=`<rect x="10" y="320" width="1180" height="214" rx="26" fill="rgba(111,140,255,.06)" stroke="rgba(111,140,255,.45)" stroke-width="1.5"/>`;
s+=`<text x="38" y="510"font-size="15" font-weight="700" letter-spacing="1.6" fill="#a9b8ff">${esc(T.pi.toUpperCase())}</text>`;
/* connectors: cockpit down to each physical node */
xs.forEach((x,i)=>{const fu=T.phys[i][1];s+=`<path class="sflow" d="M600 146C600 270 ${x} 260 ${x} 384" fill="none" stroke="${fu?AMB:G}" stroke-width="3" stroke-linecap="round"${fu?' opacity=".8"':''}/>`});
s+=`<rect x="462" y="240" width="276" height="40" rx="20" fill="#0b1830" stroke="#2a4166"/><text x="600" y="267" text-anchor="middle" font-size="18" font-weight="600" fill="#e9f0f8">${esc(T.link)}</text>`;
/* digital nodes */
s+=`<path d="M350 103H440M760 103H850" stroke="${G}" stroke-width="3"/>`;
s+=`<rect x="440" y="60" width="320" height="86" rx="20" fill="${G}"/><text x="600" y="113" text-anchor="middle" font-size="29" font-weight="700" fill="#04220f" font-family="Inter Tight,Inter,sans-serif">${esc(T.ck)}</text>`;
[[240,T.app],[960,T.tw]].forEach(([x,t])=>{s+=`<rect x="${x-110}" y="74" width="220" height="58" rx="16" fill="#050c1a" stroke="${G}" stroke-width="2"/><text x="${x}" y="110" text-anchor="middle" font-size="21" font-weight="700" fill="#fff">${esc(t)}</text>`});
/* physical nodes */
T.phys.forEach(([t,fu],i)=>{const x=xs[i];s+=`<rect x="${x-160}" y="384" width="320" height="78" rx="18" fill="#050c1a" stroke="${fu?AMB:B}" stroke-width="2.5"${fu?' stroke-dasharray="9 7"':''}/><text x="${x}" y="430" text-anchor="middle" font-size="21" font-weight="700" fill="${fu?'#ffd08a':'#fff'}">${esc(t)}</text>`});
s+=`</svg>`;
/* mobile: vertical version */
s+=`<div class="summ"><span class="sl g">${esc(T.dl)}</span><div class="sd"><b>${esc(T.ck)}</b><span>${esc(T.app)} · ${esc(T.tw)}</span></div><div class="sc"><svg viewBox="0 0 22 32" aria-hidden="true"><path d="M11 2v26M4 21l7 7 7-7"/></svg>${esc(T.link)}</div><span class="sl b">${esc(T.pi)}</span>${T.phys.map(([t,fu])=>`<div class="sp${fu?' fu':''}">${esc(t)}</div>`).join('')}</div>`;
el.innerHTML=s;
if(!RM)new IntersectionObserver(es=>es.forEach(e=>el.classList.toggle('run',e.isIntersecting))).observe(el);
}
renderSummary(document.getElementById('sumV'));
}
