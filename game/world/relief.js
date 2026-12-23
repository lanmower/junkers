import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,module as $module,on,time}from"../../spawn/core/world.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{WeakMap}from"../../spawn/core/weak.mjs";import{canvas}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./relief.js";$run.rule=3;const $s0=$site("relief.js",217,0),$s1=$site("relief.js",218,1),$s2=$site("relief.js",219,2);

import {cuts} from "./rockfaces.js"
export const schema={cells:'u32'}
export const local=true


const ink=new Map(),faces=new Uint32Array(12*1024)
for(let i=0;i<cuts.length;i++){
 const tris=cuts[i][1]
 for(let j=0;j<tris.length;j++){
  const f=tris[j]
  faces[i*1024+j+1]=Math.round(Math.pow(f[5]/.65,1.56)*128)|(f[3]<<8)|(f[4]<<16)
 }
}
const representatives={grade:1},stock=new Float32Array(12*1024*12),jobs=new Float32Array(512*16),queue=new Uint32Array(22000)
for(let i=0;i<cuts.length;i++){
 const [verts,tris]=cuts[i]
 for(let j=0;j<tris.length;j++)for(let h=0;h<3;h++)stock.set(verts[tris[j][h]],(1024*i+j)*12+h*4)
}
export const buffers={stonePixels:()=>1344000*4,stoneFacets:faces,stoneVotes:()=>1344000*4,stoneWins:()=>1344000*4,stoneSeams:()=>1344000*4,stoneStock:stock,stoneJobs:jobs,stoneQueue:queue}
let ready=false,groups=0,full=0,njobs=0,epoch={}
on('gpu',()=>{ready=true;epoch={};rockRest=null;gpu.writeBuffer(stock);gpu.writeBuffer(faces)})
const cache=new WeakMap(),dirty=new Map()


let submitted=false
function vote(base,w,g){
 const prev=dirty.get(base)
 if(prev){prev.g=g;prev.w=w}else dirty.set(base,{base,w,g})
}
function draw(q,s,u,v,base){
 const j=dirty.get(base),scale=q.cut>=10?3.82:1,a=u*Math.PI/16,e=(v/11-.5)*Math.PI
 
 j.cast=[base,j.w,j.g,32*v+u,s.x*scale,s.y*scale,s.z*scale,q.cut*1024,Math.sin(a),Math.cos(a),Math.sin(e),Math.cos(e),cuts[q.cut][1].length,1,10*j.w/q.span]
 ink.set(base,(32*v+u)<<16)
}
function enqueue(off,j,paint){
 const area=j.g*j.g
 jobs[off+13]=+paint
 for(let i=0;i<(paint?Math.max(area,j.w*j.w):area);i+=64)queue[3+groups++]=off*8192+i
}
function flush(){
 groups=0;njobs=0
 for(const j of dirty.values())if(j.cast){
  const off=njobs++*16
  j.cast[2]=j.g;jobs.set(j.cast,off);enqueue(off,j,true)
 }
 full=groups;jobsFull=njobs
 for(const j of dirty.values()){
  if(j.cast)continue
  const off=njobs++*16;jobs.set([j.base,j.w,j.g],off);enqueue(off,j,false)
 }
 if(groups){gpu.writeBuffer(jobs,0,njobs*16);queue[0]=groups;queue[1]=full;queue[2]=jobsFull;gpu.writeBuffer(queue,0,groups+3)}
}
const all=()=>{submitted=true;return groups*64},native=()=>{submitted=true;return full*64}
export const stonePasses=[{label:'Clear changed stones',shader:'clearStone',count:native},{label:'Cast rock facets',shader:'castStone',count:()=>full?1024*(jobsFull):0},{label:'Resolve stone depth',shader:'finishStone',count:native},{label:'Rock mip representatives',shader:'voteStone',count:all},{label:'Weld rock corners',shader:'joinStone',count:all}]
let jobsFull=0
export const shader=`
struct StoneTask{spec:vec4f,size:vec4f,axis:vec4f,meta:vec4f}
struct RockTri{a:vec4f,b:vec4f,c:vec4f}
var<storage,read> stoneJobs:array<StoneTask>;
var<storage,read> stoneQueue:array<u32>;
var<storage,read> stoneStock:array<RockTri>;
var<storage,read_write> stoneWins:array<atomic<u32>>;
var<storage,read_write> stoneSeams:array<f32>;
fn clearStone(i:u32){
 if(i/64u>=stoneQueue[1u]){return;}
 let t=stoneQueue[3u+i/64u]+i%64u;let j=stoneJobs[t>>17u];let p=t&131071u;
 if(p<u32(j.spec.y*j.spec.y)){atomicStore(&stoneWins[u32(j.spec.x)+p],0u);}
}
fn rockProject(j:StoneTask,pt:vec3f)->vec3f{
 let p=(pt-vec3f(0,.36,0))*j.size.xyz;let r=j.axis;let t=r.x*p.x+r.y*p.z;
 return vec3f(vec2f(j.spec.y*.5-.5)+j.meta.z*vec2f(r.y*p.x-r.x*p.z,r.z*t-r.w*p.y),32768.+4096.*(r.w*t+r.z*p.y));
}
fn castStone(i:u32){
 if(i/1024u>=stoneQueue[2u]){return;}
 let j=stoneJobs[i/1024u];let f=i%1024u;if(f>=u32(j.meta.x)){return;}
 let tri=stoneStock[u32(j.size.w)+f];let a=rockProject(j,tri.a.xyz);let b=rockProject(j,tri.b.xyz)-a;let c=rockProject(j,tri.c.xyz)-a;
 let det=b.x*c.y-b.y*c.x;if(abs(det)<1e-8){return;}
 let lo=max(vec2i(0),vec2i(ceil(a.xy+min(vec2f(0),min(b.xy,c.xy))-.00002)));
 let hi=min(vec2i(i32(j.spec.y)-1),vec2i(floor(a.xy+max(vec2f(0),max(b.xy,c.xy))+.00002)));
 for(var y=lo.y;y<=hi.y;y++){for(var x=lo.x;x<=hi.x;x++){
 let d=vec2f(f32(x),f32(y))-a.xy;let m=(d.x*c.y-d.y*c.x)/det;let n=(d.y*b.x-d.x*b.y)/det;
 if(min(m,n)< -1e-5||m+n>1.00001){continue;}
 let z=u32(clamp(round(a.z+m*b.z+n*c.z),1.,65535.));atomicMax(&stoneWins[u32(j.spec.x)+u32(y)*u32(j.spec.y)+u32(x)],(z<<16u)|(65534u-f));
 }}
}
fn finishStone(i:u32){
 if(i/64u>=stoneQueue[1u]){return;}
 let t=stoneQueue[3u+i/64u]+i%64u;let j=stoneJobs[t>>17u];let p=t&131071u;
 if(p>=u32(j.spec.y*j.spec.y)){return;}
 let addr=u32(j.spec.x)+p;let w=atomicLoad(&stoneWins[addr]);stonePixels[addr]=select(select((w>>16u)|((~w)<<16u),0u,w==0u),u32(j.spec.w)<<16u,p==0u);
}
fn voteStone(i:u32){
 if(i/64u>=stoneQueue[0u]){return;}
 let t=stoneQueue[3u+i/64u]+i%64u;let j=stoneJobs[t>>17u];let p=t&131071u;let g=u32(j.spec.z);let base=u32(j.spec.x);let stride=j.spec.y/j.spec.z;
 if(p>=g*g||stride<1.8){return;}
 let mid=(vec2f(vec2u(p%g,p/g))+.5)*stride;let angle=f32(((base+p)*2654435761u)>>24u)*.00613592315;
 let a=.386*stride*vec2f(cos(angle),sin(angle));let b=vec2f(a.y,-a.x);var picks:array<u32,5>;var n=0u;
 for(var k=0u;k<5u;k++){
 let q=vec2u(mid+array<vec2f,5>(vec2f(),a,-a,b,-b)[k]);let z=stonePixels[base+q.y*u32(j.spec.y)+q.x]&65535u;if(z==0u){continue;}
 var h=n;for(;h>0u;h--){if((picks[h-1u]&65535u)<=z){break;}picks[h]=picks[h-1u];}
 picks[h]=z|(q.x<<16u)|(q.y<<24u);n++;
 }
 stoneVotes[base+p]=select(0u,picks[n>>1u],n>=3u);
}
fn joinStone(i:u32){
 if(i/64u>=stoneQueue[0u]){return;}
 let t=stoneQueue[3u+i/64u]+i%64u;let j=stoneJobs[t>>17u];let p=t&131071u;let g=u32(j.spec.z);let base=u32(j.spec.x);let stride=j.spec.y/j.spec.z;
 if(p>=g*g){return;}
 let cell=vec2i(i32(p%g),i32(p/g));var depths=vec4f();
 for(var h=0;h<4;h++){
 let xy=vec2u(max(vec2i(0),cell+vec2i(h%2,h/2)-1));let q=vec2u((vec2f(xy)+.5)*stride);
 var word=0u;if(stride>=1.8){word=stoneVotes[base+xy.y*g+xy.x];}else{word=stonePixels[base+q.y*u32(j.spec.y)+q.x];}
 depths[h]=f32(word&65535u)/4096.;
 }
 stoneSeams[base+p]=seamDepth(depths,.15*stride)-8.;
}
`



const stayRock=Array.from({length:12},(_,k)=>.5+.13/Math.sin(k*Math.PI/11))
function selectRockView(t,cam,span){const $r=$run.rule,$t=$run.thing;try{
 const s=t.size,r=t.rotation,p=t.at,q=t.quarry
 
 const X=cam.x-p.x,Y=cam.y-p.y,Z=cam.z-p.z
 const last=cache.get(t)
 let axes=last?.axes
 if(!axes||axes.a!==r.y||axes.b!==r.x||axes.c!==r.z){
  axes={a:r.y,b:r.x,c:r.z,co:Math.cos(r.y),si:Math.sin(r.y),cx:Math.cos(r.x),sx:Math.sin(r.x),cz:Math.cos(r.z),sz:Math.sin(r.z)}
 }
 const {co,si,cx,sx,cz,sz}=axes
 const A=co*X-si*Z,B=si*X+co*Z,C=cx*Y+sx*B
 const x=cz*A+sz*C,y=cz*C-sz*A-s.y*(q.cut>=10?.85:.36),z=cx*B-sx*Y
 const horizontal=Math.sqrt(x*x+z*z),d=Math.sqrt(x*x+y*y+z*z)
 const yaw=Math.atan2(x,z)*16/Math.PI+32
 const pitch=(Math.atan2(y,horizontal)/Math.PI+.5)*11
 
 
 
 const v=last&&Math.abs(last.v-pitch)<.63?last.v:Math.round(pitch)
 let u=Math.round(yaw)%32
 if(v===0||v===11)u=0
 else if(last&&last.v>0&&last.v<11){
  const delta=Math.abs((yaw-last.u+48)%32-16)
  if(delta<stayRock[v])u=last.u
 }
 const screen=canvas.height*span/10/Math.max(.01,d-span/20)
 const band=screen>(t.screenBand===2?32:38)?2:screen>(t.screenBand?14:18)?1:0
 t.screenBand=band
 const side=Math.min(span,band===2?span:band===1?64:32)
 
 
 const gapToFace=1.5*(d-span/20)
 const old=t.shelfMip||0
 const lod=gapToFace>(old>=4?199:213)?4:gapToFace>(old>=3?119:128)?3:gapToFace>(old>=2?29:31.5)?2:gapToFace>(old?17.5:19.8)?1:0
 t.shelfMip=lod
 const macro=lod===0
 
 const tier=lod-1
 const grid=macro?span*2:tier?Math.min(side,Math.max(tier===3?6:tier===2?8:12,Math.ceil(span/(1<<tier)))):side
 const cells=grid*grid
 const base=q.offset*4
 
 
 
 const valid=last&&last.macro===macro&&last.buffer===epoch&&last.source===cuts[q.cut]&&last.base===base&&last.cut===q.cut&&last.w===span&&last.x===s.x&&last.y===s.y&&last.z===s.z&&ink.get(base)===((last.v*32+last.u)<<16)
 if(!valid||last.u!==u||last.v!==v){
  const gap=d-span/20
  const visible=-(X*fx+Y*fy+Z*fz)+span*.07>=d*cone
  const group=gap<6||last&&last.macro!==macro?0:visible?2:4
  const priority=group+(valid?1:0)
  let job=pool[count]
  if(!job)pool[count]=job={}
  job.t=t;job.u=u;job.v=v;job.priority=priority;job.gap=gap;job.axes=axes
  work[count++]=job
 }
 
 if(valid&&last.u===u&&last.v===v&&last.axes===axes){
  const turnGap=(v===0||v===11)?Infinity:horizontal*.186*(stayRock[v]-Math.abs((yaw-u+48)%32-16))
  const tiltGap=d*.27*(.63-Math.abs(v-pitch))
  const nearGap=(gapToFace-[0,17.5,29,119,199][lod])/1.5
  const farGap=([19.8,31.5,128,213,Infinity][lod]-gapToFace)/1.5
  const face=d-span/20,pix=canvas.height*span/10
  const bound=Math.max(0,Math.min(turnGap,tiltGap,lod?nearGap:Infinity,farGap,Math.abs(face-pix/(band===2?32:38)),Math.abs(face-pix/(band?14:18))))
  last.safe2=bound*bound
 }else if(last){last.safe2=0;last.axes=axes}
 $run.rule=2;if(valid&&(last.grid!==grid||last.votes!==representatives)){
  vote(base,macro?2*span:span,grid);last.grid=grid;last.votes=representatives
 }
 t.rockGrid=grid
 const view=t.relief
 if(view===undefined)t.relief={cells}
 else if(view.cells!==cells)view.cells=cells;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}



const pool=[],work=[]
let rockPhase=0,rockRest=null
const indexedRocks=new Map(),liveRocks=[]
let count=0,fx=0,fy=0,fz=0,cone=0,initRocks=false
function nearest(a,b){return a.priority-b.priority||a.gap-b.gap}
function indexRock(t){
 const a=t.at
 if(!a||!t.size||!t.rotation||!t.quarry)return
 let row=indexedRocks.get(t)
 if(!row){row={t};indexedRocks.set(t,row);liveRocks.push(row)}
 row.x=a.x;row.y=a.y;row.z=a.z;row.w=t.quarry.span
 row.old=null;rockRest=null
}
export function updateRockViews(cam){const $r=$run.rule,$t=$run.thing;try{
 if(submitted){dirty.clear();groups=0;full=0;njobs=0;submitted=false}
 if(!ready||!cam?.at)return
 if(!initRocks){for(const t of $havingAt($s0, 'quarry','at','size','rotation')){let $g0=$run.rule=$runs($run.thing=t);indexRock(t);;};$run.rule=$r;$run.thing=$t;initRocks=true}
 for(const t of $changedAt($s1, 'quarry','at','size','rotation')){let $g1=$run.rule=$runs($run.thing=t);indexRock(t);};$run.rule=$r;$run.thing=$t;
 for(const t of $goneAt($s2, 'quarry')){let $g2=$run.rule=$runs($run.thing=t);
  const row=indexedRocks.get(t)
  if(row){liveRocks.splice(liveRocks.indexOf(row),1);indexedRocks.delete(t)}
  rockRest=null
 };$run.rule=$r;$run.thing=$t;
 const eye=cam.at,X=eye.x,Y=eye.y,Z=eye.z,screen=canvas.height
 const rest=rockRest
 if(rest&&rest.source===ink&&rest.x===X&&rest.y===Y&&rest.z===Z&&rest.height===screen&&time.now<rest.until&&time.now>=rest.start)return
 rockRest=null
 let deferred=false
 rockPhase=(rockPhase+1)%6
 const r=cam.rotation,c=Math.cos(r.x)
 fx=-Math.sin(r.y)*c;fy=Math.sin(r.x);fz=-Math.cos(r.y)*c
 const slope=Math.tan(cam.camera*.5)*Math.hypot(1,canvas.width/Math.max(1,screen))
 cone=1/Math.hypot(1,slope)
 count=0
 $run.rule=2;for(let i=0;i<liveRocks.length;i++){
  const row=liveRocks[i],last=row.old
  if(last&&last.buffer===epoch&&last.votes===representatives&&last.source===cuts[last.cut]){
   if(last.screen===screen&&last.eyeX!==null){
    const dx=last.eyeX-X,dy=last.eyeY-Y,dz=last.eyeZ-Z,r2=dx*dx+dy*dy+dz*dz
    if(r2===0||r2<last.safe2)continue
   }
   const a=row.x-X,b=row.z-Z,d2=a*a+b*b
   if(d2>1444&&(i+rockPhase)%(d2>6400?6:3)!==0){deferred=true;continue}
  }
  const t=row.t;if(!t.at||!t.quarry)continue
  const before=count
  selectRockView(t,eye,row.w)
  if(before===count){
   const held=cache.get(t);row.old=held;held.eyeX=X;held.eyeY=Y;held.eyeZ=Z;held.screen=screen
  }else if(last)last.eyeX=null
 }
 if(count===0&&!deferred){flush();rockRest={source:ink,x:X,y:Y,z:Z,height:screen,start:time.now,until:time.now+.4};return}
 work.length=count
 if(count>1)work.sort(nearest)
 
 let budget=33000
 for(let i=0;i<count&&(i<6||work[i].priority===0);i++){
  const {t,u,v,axes}=work[i],q=t.quarry,s=t.size,base=q.offset*4
  const macro=t.rockGrid>q.span,w=macro?q.span*2:q.span,cost=w*w
  if(i&&cost>budget&&work[i].priority!==0)continue
  budget-=cost
  vote(base,w,t.rockGrid)
  draw(q,s,u,v,base)
  const held=cache.get(t)||{}
  held.macro=macro;held.axes=axes;held.u=u;held.v=v;held.base=base;held.grid=t.rockGrid;held.votes=representatives;held.buffer=epoch;held.source=cuts[q.cut];held.cut=q.cut;held.w=q.span;held.x=s.x;held.y=s.y;held.z=s.z;held.eyeX=null;held.safe2=0
  cache.set(t,held);indexedRocks.get(t).old=held
 }
 flush();$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("relief.js",$m,{"game":true});
