const $=s=>document.querySelector(s),nav=$('#nav');
$('#menu').onclick=e=>{nav.classList.toggle('on');e.target.setAttribute('aria-expanded',nav.classList.contains('on'))};
try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
$('#theme').onclick=()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;try{localStorage.setItem('theme',d)}catch(e){}};
const lb=$('#lb'),li=lb.querySelector('img');
document.querySelectorAll('.gal figure').forEach(f=>f.onclick=()=>{const i=f.querySelector('img');li.src=i.src;li.alt=i.alt;lb.classList.add('on')});
lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const f=$('#adm');if(f)f.onsubmit=e=>{e.preventDefault();let ok=true;
 f.querySelectorAll('[required]').forEach(i=>{const m=i.parentElement.querySelector('.err');let bad=!i.value.trim();
  if(i.name==='phone'&&!/^[6-9]\d{9}$/.test(i.value.trim()))bad=true;
  m.textContent=bad?(i.name==='phone'?'Enter a valid 10-digit mobile number.':'This field is required.'):'';if(bad)ok=false});
 const b=f.querySelector('button'),msg=$('#fmsg');msg.className='';if(!ok)return;
 b.disabled=true;b.textContent='Checking…';
 setTimeout(()=>{b.disabled=false;b.textContent='Submit Enquiry';msg.className='ok';msg.textContent='DEMO ONLY: the form is valid, but nothing was sent or saved. It is not connected to any database yet.';f.reset()},900)};
