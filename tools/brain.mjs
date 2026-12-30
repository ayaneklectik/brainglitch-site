// logo brain from the promo (19 MB) -> small file for the web. slabs keep their own mesh so they can slide apart
import fs from 'fs';import * as T from 'three';import {MeshoptSimplifier as S,MeshoptEncoder as E} from 'meshoptimizer';
await S.ready;await E.ready;const b=fs.readFileSync('../promo/build/brain.bin'),buf=b.buffer.slice(b.byteOffset,b.byteOffset+b.length),jl=new Uint32Array(buf,0,1)[0],meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,jl))),F=([o,n],A=Float32Array)=>new A(buf,4+jl+o,n);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ramp=(st,k)=>{for(let i=0;i<st.length-1;i++)if(k<=st[i+1][0]){const u=cl((k-st[i][0])/(st[i+1][0]-st[i][0]));return st[i][1].map((v,j)=>lerp(v,st[i+1][1][j],u))}return st[st.length-1][1]};
const RAMP=[[[0,[.90,.60,.50]],[.12,[.80,.40,.32]],[.36,[.55,.085,.075]],[1,[.17,.006,.008]]],[[0,[.60,.21,.16]],[1,[.13,.006,.008]]],[[0,[.70,.36,.28]],[1,[.6,.25,.2]]]];
const LIM=1.7,out=[],bins=[];let off=0;const push=u=>{const p=(4-off%4)%4;if(p){bins.push(Buffer.alloc(p));off+=p}const o=off;bins.push(Buffer.from(u));off+=u.length;return[o,u.length]};
function add(slab,cap,P,N,C,I){// drop unused, y up, pack
 const map=new Int32Array(P.length/3).fill(-1);let n=0;const ix=new Uint32Array(I.length);
 for(let i=0;i<I.length;i++){if(map[I[i]]<0)map[I[i]]=n++;ix[i]=map[I[i]]}
 const v=new Uint8Array(n*16),d=new DataView(v.buffer);
 map.forEach((k,i)=>{if(k<0)return;const o=k*16,p=[P[i*3],P[i*3+2],-P[i*3+1]],q=[N[i*3],N[i*3+2],-N[i*3+1]],l=Math.hypot(...q)||1;p.forEach((x,j)=>{if(Math.abs(x)>LIM)throw Error('limit '+x);d.setInt16(o+j*2,Math.round(x/LIM*32767),true)});q.forEach((x,j)=>d.setInt8(o+8+j,Math.round(x/l*127)));for(let j=0;j<3;j++)d.setUint8(o+12+j,Math.round(Math.sqrt(cl(C?C[i*3+j]:1))*255))});
 out.push({slab,cap,n,i:ix.length,v:push(E.encodeVertexBuffer(v,n,16)),x:push(E.encodeIndexBuffer(new Uint8Array(ix.buffer),ix.length,4))})}
for(const m of meta){const P=new Float32Array(F(m.p)),a=F(m.a),n=a.length/4,N=new Float32Array(n*3),C=new Float32Array(n*3);for(let i=0;i<n;i++){N.set([a[i*4],a[i*4+1],a[i*4+2]],i*3);C.set(ramp(RAMP[m.kind],a[i*4+3]),i*3)}
 const I=new Uint32Array(F(m.i,Uint32Array)),want=Math.floor(I.length*.26/3)*3;const[J,err]=I.length>300?S.simplifyWithAttributes(I,P,3,C,3,[.25,.25,.25],null,want,.004,['LockBorder']):[I,0];
 const[re]=E.reorderMesh(new Uint32Array(J),true,true);let K=new Uint32Array(J);
 add(m.slab,0,P,N,C,K);console.log('slab',m.slab,m.kind,I.length/3,'->',J.length/3,err.toFixed(4));
 for(const c of m.caps){const L=c.loops.map(l=>{const f=F(l),p=[];for(let i=0;i<f.length;i+=2)p.push(new T.Vector2(f[i],f[i+1]));return p}).filter(l=>Math.abs(T.ShapeUtils.area(l))>2e-5).sort((a,b)=>Math.abs(T.ShapeUtils.area(b))-Math.abs(T.ShapeUtils.area(a)));
  const ins=(p,l)=>{let r=false;for(let i=0,j=l.length-1;i<l.length;j=i++)if((l[i].y>p.y)!=(l[j].y>p.y)&&p.x<(l[j].x-l[i].x)*(p.y-l[i].y)/(l[j].y-l[i].y)+l[i].x)r=!r;return r},O=[];for(const l of L){const o=O.find(o=>ins(l[0],o.l));if(o)o.h.push(l);else O.push({l,h:[]})}
  const p=[],ii=[];for(const{l,h}of O){if(T.ShapeUtils.isClockWise(l))l.reverse();h.forEach(q=>{if(!T.ShapeUtils.isClockWise(q))q.reverse()});const s=p.length/3;[...l,...h.flat()].forEach(q=>p.push(q.x,q.y,c.z));for(const f of T.ShapeUtils.triangulateShape(l,h))ii.push(...(c.up>0?f:[f[0],f[2],f[1]]).map(i=>i+s))}
  if(ii.length)add(m.slab,1,p,p.map((_,i)=>i%3==2?c.up:0),null,ii)}}
const j=Buffer.from(JSON.stringify({lim:LIM,parts:out})),pad=Buffer.alloc((4-(4+j.length)%4)%4,32),h=Buffer.alloc(4);h.writeUInt32LE(j.length+pad.length);fs.writeFileSync('public/brain.bin',Buffer.concat([h,j,pad,...bins]));console.log(out.length,'parts',out.reduce((s,o)=>s+o.i/3,0),'tris',fs.statSync('public/brain.bin').size);
