import Lenis from 'lenis';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,home=document.body.classList.contains('home'),touch=matchMedia('(pointer:coarse)').matches;
let py=0;
// ---- header colour follows the part under it
const top=$('.top'),parts=$$('.serv,.faq,.ask,.next').map(e=>[e,e.matches('.ask,.next')]);const lit=()=>{const y=scrollY;if(Math.abs(y-py)>6||y<40){top.classList.toggle('down',y>py&&y>200);py=y}top.classList.toggle('off0',y>innerHeight*.35);let a=0,b=0;for(const[e,r]of parts){const q=e.getBoundingClientRect();if(q.top<40&&q.bottom>40){a=1;b=r}}top.classList.toggle('lit',!!a);top.classList.toggle('onred',!!b)};addEventListener('scroll',lit,{passive:true});lit();
// ---- small clips play only while they can be seen
const save=navigator.connection?.saveData;if(!calm&&!save){const io=new IntersectionObserver(L=>L.forEach(({target:v,isIntersecting:i})=>{if(i){if(!v.src)v.src=v.dataset.src;v.play().then(()=>v.classList.add('go')).catch(()=>{})}else v.pause()}),{rootMargin:'80px'});$$('video[data-src]').forEach(v=>io.observe(v))}
// ---- enquiry: writes the WhatsApp message
const f=$('#brief');if(f){const out=$('#msg'),make=()=>{const d=new FormData(f),g=k=>(d.get(k)||'').trim(),L=['Hi Brain Glitch, I want a video made.'];const a=[['What','kind'],['Length','long'],['Needed','when'],['Idea','idea'],['Name','who']].filter(([,k])=>g(k)).map(([n,k])=>`${n}: ${g(k)}`);return a.length?L[0]+'\n\n'+a.join('\n'):L[0]};const up=()=>out.textContent=make();f.addEventListener('input',up);up();f.addEventListener('submit',e=>{e.preventDefault();const u=f.action.split('?')[0]+'?text='+encodeURIComponent(make());window.open(u,'_blank','noopener')})}
// ---- the scroll film
const gl2=()=>{try{return!!document.createElement('canvas').getContext('webgl2')}catch{return false}};
let lenis=null;if(!calm&&!touch){lenis=new Lenis({lerp:.11,anchors:true});}
const raf=t=>{lenis?.raf(t);tick?.(t);requestAnimationFrame(raf)};let tick=null;requestAnimationFrame(raf);
if(root.classList.contains('gl')){if(!gl2()||save)root.classList.remove('gl','load');else{if(location.hash)addEventListener('load',()=>$(location.hash)?.scrollIntoView(),{once:true});const go=()=>film().catch(e=>{console.warn(e);root.classList.remove('gl','load');tick=null});go()}}
// ---- loading screen: the word fills with the real download, then its three slabs slide apart
const boot=$('#boot');let goal=.06,seen=0,shown=!root.classList.contains('load');const t0=performance.now(),MIN=sessionStorage.bg?0:1300;
const opened=shown?Promise.resolve():new Promise(res=>{lenis?.stop();let l=t0;const step=t=>{const dt=Math.min(.05,(t-l)/1000);l=t;const cap=MIN?Math.min(1,(t-t0)/MIN):1;seen=Math.min(goal,cap,seen+Math.max(dt*.25,(Math.min(goal,cap)-seen)*(1-Math.exp(-dt*9))));boot.style.setProperty('--p',seen.toFixed(4));boot.lastChild.dataset.t=`brain ${Math.round(seen*100)}%`;if(!root.classList.contains('load')||seen>.999){shown=true;clearTimeout(window.BGT);sessionStorage.bg=1;boot.classList.add('cut');setTimeout(()=>{boot.classList.add('open');lenis?.start();root.classList.remove('load');res();setTimeout(()=>boot.remove(),1100)},220)}else requestAnimationFrame(step)};requestAnimationFrame(step)});
// ---- scroll cue: always at the top, and again when someone stops inside the film
const cue=$('.cue');if(cue){let id;const end=()=>root.classList.contains('gl')?(innerWidth<=800||innerHeight>innerWidth?$('#apart').offsetTop-40:$('#work').offsetTop-innerHeight*1.4):40,set=()=>{const y=scrollY,a=y<24;cue.classList.toggle('mid',!a);cue.classList.toggle('show',a);clearTimeout(id);if(!a&&y<end())id=setTimeout(()=>cue.classList.add('mid','show'),1800)};addEventListener('scroll',set,{passive:true});opened.then(set);
 cue.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const y=scrollY,h=$('#hero'),n=!root.classList.contains('gl')?h.offsetHeight:y<h.offsetHeight*.3?(h.offsetHeight-innerHeight)*.52:y+innerHeight*1.35;lenis?lenis.scrollTo(n,{duration:1.8}):scrollTo({top:n,behavior:calm?'instant':'smooth'})})}
async function film(){const{start}=await import('./gl.js');goal=.2;const cv=$('#gl'),hero=$('#hero'),shots=$('#shots'),apart=$('#apart'),work=$('#work'),intro=$('.intro'),onb=$('.onbrain'),arts=$$('article',shots),say=$('.say'),lab=$('.lab'),labs=$$('b',lab),box=$('#track i');
 const small=()=>innerWidth<=800||innerHeight>innerWidth;let w=innerWidth,h=cv.clientHeight||innerHeight,m={};
 const measure=()=>{const y=scrollY,a=e=>e.getBoundingClientRect().top+y;m={h:a(hero),hl:hero.offsetHeight,s:a(shots),sl:shots.offsetHeight,a:a(apart),al:apart.offsetHeight,w:a(work)}};
 const NAMES={goose:'goose',fall:'hands',jump:'shoes',lemon:'lemon'},LP=[];let bw=-1;
 const g=await start(cv,{w,h,small:small(),asset:p=>window.BGV[p]||'/'+p,bytes:window.BGS,prog:p=>{goal=Math.max(goal,p)},
  track(r,n,t){if(!r){if(bw!==-1){box.style.visibility='hidden';bw=-1}return}box.style.visibility='visible';bw=1;box.style.transform=`translate(${r[0]|0}px,${r[1]|0}px)`;box.style.width=(r[2]|0)+'px';box.style.height=(r[3]|0)+'px';box.dataset.t=`${NAMES[n]} ${t.toFixed(2)} s`},
  labels(p,k){lab.style.opacity=p?ss(.55,.9,k):0;if(p)p.forEach(([x,y],i)=>labs[i].style.transform=`translate(${Math.max(8,x)|0}px,${y|0}px) translate(${i==3?'0,-100%':i==0?'0,0':i==1?'0,-110%':'-50%,-50%'})`)}});
 g.lost(()=>{root.classList.remove('gl');tick=null});measure();new ResizeObserver(measure).observe(document.body);
 addEventListener('resize',()=>{const W=innerWidth,H=cv.clientHeight;if(W==w&&Math.abs(H-h)<130)return;w=W;h=H;g.size(w,h);measure()});
 const s={mx:0,my:0,on:true,shot:-1,p:0,q:0,apart:0,vel:0,fade:1};if(!touch)addEventListener('pointermove',e=>{s.mx=e.clientX/w*2-1;s.my=e.clientY/h*2-1},{passive:true});
 let last=0,ly=scrollY,born=false,on=-1,ready=false,rest=0;opened.then(()=>ready=true);requestAnimationFrame(()=>requestAnimationFrame(()=>goal=1));
 tick=ms=>{const t=ms/1000,dt=Math.min(.1,t-last||.016);last=t;const y=scrollY,vh=innerHeight;s.vel=(y-ly)/dt;ly=y;if(!born&&ready){born=true;g.born(t)}rest=y<24&&born?rest+dt:0;{const c=(rest-2.6)%4.2;s.tease=rest>2.6&&c<1.7?.17*Math.sin(c/1.7*Math.PI)**2:0}
  s.on=y<m.w-2&&!document.hidden;s.p=cl((y-m.h)/(m.hl-vh));const end=m.s+m.sl-vh,k=cl((y-m.s)/(m.sl-vh)*4,0,3.9999);
  if(y<m.s-1&&s.p<(small()?.90:.955)){s.shot=-1}else if(y<m.s){s.shot=0;s.q=0}else{s.shot=Math.floor(k);s.q=k-s.shot}
  s.apart=y>=m.a?ss(.05,.62,(y-m.a)/(m.al-vh)):0;if(y>=m.a){s.shot=3;s.q=1}
  const a=1-ss(.02,.13,s.p);intro.style.opacity=a;intro.style.visibility=a<.01?'hidden':'visible';intro.style.transform=`translateY(${-s.p*vh*.9}px)`;
  {const over=Math.max(0,y-(m.a+m.al-vh));if(over||cv._o){cv.style.transform=over?`translateY(${-Math.min(over,vh*1.2)}px)`:'';cv._o=over}}onb.style.opacity=ss(.44,.5,s.p)*(1-ss(.74,.8,s.p));
  const n=s.on?(y>=end+2||y<m.s-vh*.6?-1:s.shot):-1;if(n!=on){on=n;arts.forEach((e,i)=>e.classList.toggle('on',i==n))}
  say.style.opacity=ss(.45,.8,s.apart);g.frame(s,t,dt)}}
