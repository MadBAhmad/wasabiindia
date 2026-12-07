{
const nav=document.getElementById('nav');
const onS=()=>nav&&nav.classList.toggle('s',scrollY>40);onS();addEventListener('scroll',onS,{passive:true});

const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

const bt=document.querySelector('.burger'),mn=document.querySelector('.mnav');
if(bt&&mn){bt.addEventListener('click',()=>{const o=!mn.classList.contains('open');mn.classList.toggle('open',o);nav.classList.toggle('open',o);bt.setAttribute('aria-expanded',o);bt.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('open'))bt.click()})}

const fmt=tz=>{try{return new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:tz}).format(new Date())}catch(e){return ''}};
const tick=()=>{for(const t of document.querySelectorAll('time[data-tz]'))t.textContent=fmt(t.dataset.tz)};
tick();setInterval(tick,30000);

const r=['r1','r2','r3'].map(id=>document.getElementById(id));
if(r[0]){const calc=()=>{const l=+r[0].value,s=+r[1].value,m=+r[2].value;const h=Math.round(l*(s/100)*m/60);const d=Math.max(1,Math.round(h/8));
document.getElementById('o1').textContent=l;document.getElementById('o2').textContent=s+'%';document.getElementById('o3').textContent=m+' min';
document.getElementById('hrs').textContent=h;document.getElementById('days').textContent='About '+d+' working day'+(d===1?'':'s')+' of your sales team’s time, every month.'};
r.forEach(x=>x.addEventListener('input',calc));calc()}

const f=document.getElementById('brief');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const msg=document.getElementById('fmsg');
const bad=[...f.querySelectorAll('[required]')].filter(x=>!x.value.trim()||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(x.value)));
f.querySelectorAll('[required]').forEach(x=>x.classList.toggle('err',bad.includes(x)));
if(bad.length){msg.textContent='Please fill in the highlighted fields.';bad[0].focus();return}
const d=new FormData(f);const name=(d.get('first')||'')+' '+(d.get('last')||'');
const body='Name: '+name+'\nEmail: '+d.get('email')+'\nPhone: '+d.get('phone')+'\nCompany: '+d.get('company')+'\n\n'+(d.get('message')||'');
msg.textContent='Opening your email app with your message filled in. If nothing opens, write to digital@wasabiindia.com.';
location.href='mailto:digital@wasabiindia.com?subject='+encodeURIComponent('New enquiry from '+name)+'&body='+encodeURIComponent(body)})}
}
{const bs=document.querySelectorAll('.filters button');
bs.forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.f;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));
document.querySelectorAll('.work .tile').forEach(t=>{t.hidden=!(f==='all'||t.dataset.s===f||t.dataset.s==='all');if(!t.hidden)t.classList.add('on')})}))}

{for(const box of document.querySelectorAll('.pts')){const ds=[...box.querySelectorAll('.pt')],ims=[...box.querySelectorAll('.ptf .ph')];
const show=i=>ims.forEach(m=>m.classList.toggle('on',m.dataset.i==i));
ds.forEach(dd=>{dd.addEventListener('toggle',()=>{if(dd.open){ds.forEach(o=>{if(o!==dd)o.open=false});show(dd.dataset.i)}});dd.querySelector('summary').addEventListener('mouseenter',()=>show(dd.dataset.i))});}}
