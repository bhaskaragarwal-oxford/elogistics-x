{
const nav=document.getElementById('nav'),bar=document.getElementById('pbar'),links=[...document.querySelectorAll('#ms a')];
const secs=links.map(a=>document.querySelector(a.getAttribute('href')));
const prod=document.getElementById('journey');
let q=0;
function upd(){
const y=innerHeight*.35;let cur=-1;
secs.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<=y&&r.bottom>y)cur=i});
links.forEach((a,i)=>{a.classList.toggle('on',i===cur);if(i===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
const r=prod.getBoundingClientRect();
nav.classList.toggle('inprod',r.top<innerHeight*.5&&r.bottom>innerHeight*.5);
const h=document.documentElement.scrollHeight-innerHeight;
bar.style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%';
}
addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;upd()})}},{passive:true});
addEventListener('resize',upd);
upd();
}
