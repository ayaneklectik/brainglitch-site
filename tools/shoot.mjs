// screenshots of the local site. node tools/shoot.mjs name WxH[xDPR][m] page y1 y2 ... (y in screens, or #id). prints errors
import {createRequire} from 'module';import {spawnSync} from 'child_process';
const p=(await import(createRequire(process.cwd()+'/../promo/run.mjs').resolve('puppeteer-core'))).default;const[,,name,size,url,...ys]=process.argv,m=/(\d+)x(\d+)(?:x([\d.]+))?(m?)/.exec(size),OUT=process.env.OUT||'build/shots';
const seen=new Set(),log=t=>{const k=t.slice(0,90);if(!seen.has(k)){seen.add(k);console.log(t)}};setTimeout(()=>{console.log(name,'timeout');process.exit(1)},55000).unref();
const b=await p.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
try{const g=await b.newPage();await g.setViewport({width:+m[1],height:+m[2],deviceScaleFactor:+(m[3]||1),isMobile:!!m[4],hasTouch:!!m[4]});if(process.env.CALM)await g.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
g.on('console',c=>['error','warn'].includes(c.type())&&log(name+' '+c.type()+' '+c.text().slice(0,900)));g.on('pageerror',e=>console.log(name,'ERR',e.message,e.stack?.slice(0,300)));g.on('requestfailed',r=>!/mp4/.test(r.url())&&console.log('failed',r.url()));
await g.goto('http://localhost:4400'+url,{waitUntil:'load'});await new Promise(r=>setTimeout(r,3800));let i=0;const fs=[];
for(const y of ys){await g.evaluate(y=>{const t=y[0]=='#'?document.querySelector(y).getBoundingClientRect().top+scrollY:+y*innerHeight;scrollTo({top:t,behavior:'instant'})},y);await new Promise(r=>setTimeout(r,+(process.env.W||1300)));const f=`${OUT}/${name}_${String(i++).padStart(2,'0')}.jpg`;await g.screenshot({path:f,type:'jpeg',quality:88});fs.push(f)}
console.log(name,await g.evaluate(()=>`gl:${document.documentElement.classList.contains('gl')} overflow:${document.documentElement.scrollWidth-innerWidth} height:${(document.documentElement.scrollHeight/innerHeight).toFixed(1)}`));
const c=+(process.env.C||3),r=Math.ceil(fs.length/c),wd=+(process.env.TW||640);spawnSync('ffmpeg',['-v','error','-y','-i',`${OUT}/${name}_%02d.jpg`,'-vf',`scale=${wd}:-2,tile=${c}x${r}`,'-frames:v','1',`${OUT}/${name}.jpg`]);
}catch(e){console.log(name,'FAIL',e.message)}finally{b.process()?.kill('SIGKILL');process.exit()}
