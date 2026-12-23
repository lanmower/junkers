import{destroy,havingAt as $havingAt,module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./mounts.js";$run.rule=3;const $s0=$site("mounts.js",24,0),$s1=$site("mounts.js",50,1),$s2=$site("mounts.js",99,2);import {banks} from "./batteries.js"
import {toolsheds} from "./mountStock.js"
import {heldView} from "./heldView.js"
export const local=true
export const schema={view:'u16',first:'u32',bankSlot:'u16',stockKey:'u32',cells:'u16',n:'u8',fire:'f32'}
export const vertexCount=6
export const instances='mounts_cells'
const pitch=88*88, slots=360

function assembleStock(dies){
 const packed=[],offsets=new Map();let longest=0
 for(const stock of Object.values(dies)){
 offsets.set(stock,packed.length/12);longest=Math.max(longest,stock.rods.length)
 for(const [x,y,z,X,Y,Z,r,c,m] of stock.rods)packed.push(x,y,z,r,X,Y,Z,0,c,m,0,0)
 }
 return {words:new Float32Array(packed),offsets,longest}
}
const dies2026=assembleStock(toolsheds)
const batch=new Float32Array(slots*12),requests=new Map()
let plates={}
export const buffers={dieRods:dies2026.words,attachmentJobs:batch,attachmentLines:()=>slots*dies2026.longest*48,attachmentDepth:()=>slots*pitch*16,attachmentCells:()=>slots*pitch*16,attachmentFinish:()=>slots*pitch*8,attachmentCounts:()=>{plates={};return slots*16},attachmentSizes:()=>slots*4}
let ready=false
const dispatch={pixels:0,lines:0}
on('gpu',()=>{ready=true;requests.clear();for(const p of $havingAt($s0, 'mounts'))p.fittingSheet=null})
function queue(first,stock,n,view,size,height){requests.set(first,[first,stock,n,view,size,height])}
function prepare(){
 let j=0,work=0,lines=0
 for(const [first,stock,n,view,size,height] of requests.values()){
  batch.set([first/pitch,dies2026.offsets.get(stock),stock.rods.length,n,view,n/stock.size,size,height,work,lines,0,0],12*j++)
  work+=n*n;lines+=stock.rods.length
 }
 if(j){batch[10]=j;gpu.writeBuffer(batch);requests.clear()}
 dispatch.pixels=work;dispatch.lines=lines

 return lines
}
export const attachmentPasses=[{label:'Project changed fitting stock',shader:'projectRods',count:prepare},{label:'Capture fitting depth and enamel',shader:'captureRods',count:()=>dispatch.pixels},{label:'Weld and pack fitting sprites',shader:'packRods',count:()=>dispatch.pixels},{label:'Publish fitting sprites',shader:'publishRods',count:()=>dispatch.pixels?slots:0}]
const {sin,cos,atan2,hypot}=Math
function rot(x,y,z,a,b,c){let X=x*cos(c)-y*sin(c),Y=x*sin(c)+y*cos(c),Z=z*cos(b)+Y*sin(b);return [X*cos(a)+Z*sin(a),Y*cos(b)-z*sin(b),Z*cos(a)-X*sin(a)]}
export function mounts(t,body,facing,tip,list,shell,pads){const $r=$run.rule,$t=$run.thing;try{
 const rack=t.fleetSlot
 if(rack>=8)return
 const space=t.at.space,m=t.drive,parts=t.motorFittings??=[],cam=mainCamera?.at
 let staticCount=0,i=0,effects=null,transient=false
 function put(name,pos,a=facing,b=tip,c=list,s=1,fire=0,length=s){const $r=$run.rule,$t=$run.thing;try{
  const index=transient?39-i:i
  const [x,y,z]=pos,stock=toolsheds[name],first=((space===2?1:rack?rack+1:0)*40+index)*pitch
  if(!stock||i>=40)return
  let p=parts[transient?staticCount+i:i]
  $run.rule=2;if(!p?.mounts)p=parts[transient?staticCount+i:i]=$spawnAt($s1, {at:[space,x,y,z],rotation:[b,a,c],size:[1,1,1],mounts:{first},passable:true})
  i++
  p.at.x=x;p.at.y=y;p.at.z=z;p.rotation.x=b;p.rotation.y=a;p.rotation.z=c
  const aboard=space===1&&(m.driver===me||m.passenger===me)
  if(!!p.localCoach!==aboard)p.localCoach=aboard
  p.mounts.bankSlot=first/pitch;p.mounts.stockKey=dies2026.offsets.get(stock)
  if(p.mounts.first!==first){p.mounts.first=first;p.die=null;p.fittingSheet=null}
  p.size.x=p.size.z=stock.size*s;p.size.y=stock.size*length
  if(p.ms===s&&p.die===stock&&p.captureVersion===14&&p.fittingSheet===plates&&p.mx===cam.x-x&&p.my===cam.y-y&&p.mz===cam.z-z&&p.ma===a&&p.mb===b&&p.mc===c&&p.ratio===s/length){if(p.mounts.fire!==fire)p.mounts.fire=fire;return}
  const A=cos(a),B=sin(a),C=cos(b),D=sin(b),E=cos(c),F=sin(c)
  const dx=cam.x-x,dy=cam.y-y,dz=cam.z-z,r=dx*A-dz*B,q=dx*B+dz*A,f=q*D+dy*C
  p.mx=dx;p.my=dy;p.mz=dz;p.ma=a;p.mb=b;p.mc=c;p.ratio=s/length
  const X=r*E+f*F,Y=(f*E-r*F)*s/length,Z=q*C-dy*D
  const view=heldView(p.die===stock?p.mounts.view:null,atan2(X,Z)*16/Math.PI,(atan2(Y,hypot(X,Z))/Math.PI+.5)*11)
  const d2=dx*dx+dy*dy+dz*dz,prev=p.die===stock?p.mountBand:0
  const band=d2<(prev===1?90:81)?1:d2<(prev>=.76?576:529)?.76:d2<(prev>=.54?2916:2704)?.54:.36
  p.mountBand=band
  const n=Math.max(32,Math.min(88,Math.ceil(stock.size*44*band/8)*8))
  if(p.captureVersion!==14||p.ms!==s||p.ml!==length||p.die!==stock||p.mounts.n!==n||p.mounts.view!==view||p.fittingSheet!==plates){
   p.captureVersion=14;p.ms=s;p.ml=length;queue(first,stock,n,view,p.size.x,p.size.y);p.mounts.cells=n*n;p.mounts.view=view;p.mounts.n=n;p.die=stock;p.fittingSheet=plates
  }
  p.mounts.fire=fire;$run.rule=$r;
 }finally{$run.rule=$r;$run.thing=$t}}
 function span(name,P,Q,s=1){const $r=$run.rule,$t=$run.thing;try{const x=Q[0]-P[0],y=Q[1]-P[1],z=Q[2]-P[2],d=hypot(x,y,z);if(d>.01){$run.rule=2;put(name,[P[0]+x*.5,P[1]+y*.5,P[2]+z*.5],atan2(x,z),atan2(hypot(x,z),y),0,s,name==='boom'||name==='rope'||name==='hose'?0:1.7,d);$run.rule=$r;}}finally{$run.rule=$r;$run.thing=$t}}
 $run.rule=2;if(ready&&cam&&(cam.space===space||cam.space==null)){
 const id=m.model,now=time.now,k=id===2?1.19:1
 const at=(x,y,z)=>shell(x*.5,y*.5,z*.5)
 const roof=[1.56,1.04,2.36,2.54][id],side=[1.02,1.02,2.35,1.94][id],height=[1.51,1.53,1.91,2.79][id],aft=[-.74,-.74,0,0][id]
 if(space===1){
 const boom=m.blastAt?now-m.blastAt:10,pull=m.pullAt?now-m.pullAt:10
 const x=side+1.03,y=roof+.82,z=id===1?1.11:.36
 const horn=at(-x,y,z-.33*Math.max(0,1-boom*3)),mag=at(x,y,z+.36*Math.max(0,1-pull*2))
 for(const g of [-1,1]){
  const base=at(g*(side-.28),roof-.46,-.36),pivot=at(g*x,y-.4,z-.3)
  span('boom',base,pivot,2.1);put('joint',pivot,facing,tip,list,1.05)
  span('boom',at(g*(side-.23),roof-.81,.31),at(g*x,y-.42,z+.21),1.44)
  const fire=g<0?Math.max(0,1-boom*1.8):Math.max(0,1-pull*1.36)
  put('trunnion',at(g*x,y-.18,z-.19),facing,tip,list,1.38,fire)
  put('inductor',at(g*(x-.5),y+.33,z-.84),facing,tip,list-g*.21,.98,fire*2.4)
 }
 const pair=banks[id],roll=id===0?Math.min(1,boom*2)*Math.PI*2:0
 put(pair[0][1],horn,facing,tip,list+roll,1.32,boom<.4?3:0)
 put(pair[1][1],mag,facing+(id===1||id===3?now*.8+Math.min(1,pull*2)*6.283:0),tip,list,1.27,pull<.65?2:0)
 effects=()=>{const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 for(let i=0;i<2;i++){$run.rule=$r;
 const age=i?pull:boom,duration=pair[i][7],src=i?mag:horn,dest=i?[m.px,m.py,m.pz]:[m.bx,m.by,m.bz]
 const burst=id===0&&!i,beam=id===3&&!i,arc=id===0&&i,cold=id===3||!!i&&id!==2
 if(age<0||age>duration+(burst?.23:beam||arc?.09:0))continue
 const target=i?m.arcVictim:m.boltVictim
 if(target)for(const rival of $havingAt($s2, 'drive'))if(rival.player===target&&rival.contactFrame){const b=rival.contactFrame.body;dest[0]=b.x;dest[1]=b.y+.4;dest[2]=b.z;break}
 const reach=(i?[1.58,1.55,2.36,1.58]:[2,2.54,2.1,3.44])[id]
 $run.rule=2;const f=rot(0,0,reach,facing,tip,list),muzzle=src.map((q,j)=>q+f[j])
 const flash=burst?age%.115:age
 if(flash<.095&&(!burst||age<.33))put(cold?'coilFlash':'flare',muzzle,facing,tip,list,(id===2?1.52:1.03)*(1-.62*flash/.095),1.55)
 const point=u=>muzzle.map((v,k)=>v+(dest[k]-v)*u+(i&&id===3&&k===1?29*u*(1-u):0))
 if(beam||arc){
 const w=1-Math.max(0,age-duration)/.09,head=Math.min(1,age/duration*1.85)
 if(beam)span('sunray',muzzle,point(head),1.1+1.45*w)
 else{let prev=muzzle;for(let j=1;j<=5;j++){let end=point(head*j/5);if(j<5)end[1]+=(j%2?1:-1)*.27*w;span('fluxArc',prev,end,2.1+1.3*w);prev=end}}
 }else for(let j=0;j<(burst?3:1);j++){
 const u=(age-j*.115)/duration
 if(u>0&&u<=1)span(cold?'ionDart':'slagDart',point(Math.max(0,u-(i&&id===3?.075:.26))),point(u),id===2?1.98:1.43)
 };$run.rule=$r;
 };$run.rule=$r;
 }finally{$run.rule=$q;$run.thing=$t}}
 }
 if(space===1&&m.hitAt){
 const a=now-m.hitAt,ko=m.downUntil>now,power=ko?1.65:.68+m.hitPower*.009
 if(a>=0&&a<.57){
 const u=Math.sin(m.hitAngle),v=Math.cos(m.hitAngle),hot=m.coldHit?'arc':'iron'
 const center=[body.x+u*1.82,body.y+.4,body.z+v*1.82]
 if(a<.19)put(hot+'Burst',center,m.hitAngle,0,0,power*(.42+4*a),2.6*(1-a/.19))
 if(a>.08)put(hot+'Shards',[center[0]+u*a,center[1]+a*(3-11*a),center[2]+v*a],m.hitAngle+a*.6,a*.39,0,power*(.39+1.8*a),.83*(1-a/.57))
 if((ko||m.hitPower>=25)&&a>.09&&a<.48)put('sandWake',[body.x,t.at.y+.11-a*a*1.6,body.z],m.hitAngle,0,0,(ko?5:2.8)*Math.sqrt(a/.48)+.8,0,.59)
 }
 }
 if(m.boiler===1){
 const open=t.radiatorSpread=(t.radiatorSpread||0)+Math.max(-.085,Math.min(.085,(m.lungs?1:0)-(t.radiatorSpread||0)))
 for(let g of [-1,1]){
  const angle=g*(.16+open*1.12),X=side+.36,Y=height-.17
  span('boom',at(g*side,Y-.39,aft),at(g*X,Y,aft))
  put('concertina',at(g*X+.52*sin(angle),Y+.52*cos(angle),aft),facing,tip,list-angle,1,open)
 }
 }else if(m.boiler===2){
 const z=[-.98,-1,-.84,-1.08][id],boost=now<m.boostUntil,charge=m.charge||0
 put('drum',at(0,roof+.32,z),facing,tip,list,k)
 for(let g of [-1,1])put('piston',at(g*(.92+.34*charge)*k,roof+.32,z),facing+(g<0?Math.PI:0),tip,list,1,boost?3:charge)
 }else if(m.boiler===3){
 for(let g of [-1,1]){
 put('worm',at(g*side,height+.32,aft))
 put('flask',at(g*side,height-.07,aft-.63),facing,tip,list,1,m.brew||0)
 }
 }
 const claw=t.rakeBite=(t.rakeBite||0)+Math.max(-.1,Math.min(.1,(m.braced?1:0)-(t.rakeBite||0)))
 if(m.legs)for(const pad of pads){
 const {x,y,z,yaw,pitch,roll,shoe,sign}=pad,s=shoe/1.76
 function foot(X,Y,Z){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;let q=rot(X*s,Y*s,Z*s,yaw,pitch,roll);return [x+q[0],y+q[1],z+q[2]]}finally{$run.rule=$r;$run.thing=$t}}
 if(m.legs===4){const active=m.launchAt>0?1:0;put('jack',foot(.394*sign,.7+.17*active,-.12),yaw,pitch,roll,s,active*2,s*(1+.3*active))}
 if(m.legs===5)put('rake',foot(0,.6-.31*claw,.756),yaw,pitch-.71*(1-claw),roll,s)
 if(m.legs===6)for(let side of [-1,1]){let d=side*(.23+1.04*(m.fan||0));put('fin',foot(side*.195+.51*sin(d),.184,-.49*cos(d)),yaw-d,pitch,roll,s)}
 }
 const target=[m.aimX,m.aimY,m.aimZ],active=now<m.deckUntil
 const front=[1.82,3.12,1.97,1.96][id],nose=at(0,.13,front)
 if(m.deck===7){
 const spool=at(0,.01,front+.58)
 span('boom',nose,spool,1.8);put('windlass',spool,facing,tip+(active?now*4:0),list,k)
 const end=active?target:at(0,-.98,front+.98)
 span('rope',spool,end,1.55);put('clamp',end,facing,0,0,.79,+active)
 }else if(m.deck===8){
 const bell=at(0,-.51,front+1.01)
 if(active)bell[1]=Math.min(bell[1],t.at.y+.59+.067*Math.sin(now*34))
 const top=at(0,.41,front+1.01)
 span('boom',nose,top,1.57);span('boom',top,bell);put('bell',bell,facing,0,active?.14*Math.sin(now*27):0)
 }else if(m.deck===9){
 const base=at([1.44,1.28,2.35,1.78][id],.32,[.46,1.03,1.85,1.12][id]),end=active?target:at(side+1.11,-.36,front+.96)
 const joint=[(base[0]+end[0])/2,Math.max(base[1],end[1])+1.27,(base[2]+end[2])/2]
 put('joint',base);span('boom',base,joint,1.44);put('joint',joint);span('boom',joint,end);put('clamp',end,facing,0,0,1.22,+active)
 }else if(m.deck===10){
 const z=id===3?1.37:1,level=id===0?1.24:id===3?2.02:roof
 for(let g of [-1,1])put('tank',at(g*.536,level+.49,z),facing,tip,list,k,m.reserve?1:0)
 if(active){const P=at(.55,level+.48,z),mid=[(P[0]+target[0])/2,(P[1]+target[1])*.5-.57,(P[2]+target[2])*.5];span('hose',P,mid);span('hose',mid,target)}
 }
 }
 staticCount=i
 if(effects){transient=true;i=0;effects();i+=staticCount}
 while(parts.length>i){const p=parts.pop();if(p.at)destroy(p)};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export const shader=`
struct RodJob{bank:vec4f,scale:vec4f,starts:vec4f}
struct DieLine{a:vec4f,b:vec4f,finish:vec4f}
var<storage,read> attachmentJobs:array<RodJob>;
var<storage,read> dieRods:array<DieLine>;
var<storage,read_write> attachmentLines:array<DieLine>;
var<storage,read_write> attachmentDepth:array<vec4u>;
var<storage,read_write> attachmentCells:array<vec4u>;
var<storage,read_write> attachmentSizes:array<atomic<u32>>;
var<storage,read_write> attachmentFinish:array<vec2u>;
// A cell list is inseparable from its projection. Only publish dirty slots,
// and only after a successful pack. Empty passes leave the old cells intact.
var<storage,read_write> attachmentCounts:array<vec4u>;
fn linePublish(i:u32){
 if(i>=u32(attachmentJobs[0].starts.z)){return;}
 let j=attachmentJobs[i];let slot=u32(j.bank.x);
 let count=atomicLoad(&attachmentSizes[slot]);
 if(count>0u){attachmentCounts[slot]=vec4u(count,u32(j.bank.w),u32(j.scale.x),u32(j.bank.y));}
 else if(attachmentCounts[slot].w!=u32(j.bank.y)){attachmentCounts[slot]=vec4u();}
}
fn rodJob(i:u32,l:u32)->RodJob{
 var lo=0u;var hi=u32(attachmentJobs[0].starts.z);
 while(lo+1u<hi){let m=(lo+hi)/2u;if(u32(attachmentJobs[m].starts[l])<=i){lo=m;}else{hi=m;}}
 return attachmentJobs[lo];
}
fn lineTransform(i:u32){
 let j=rodJob(i,1u);let r=i-u32(j.starts.y);if(r>=u32(j.bank.z)){return;}
 if(r==0u){atomicStore(&attachmentSizes[u32(j.bank.x)],0u);}
 let line=dieRods[u32(j.bank.y)+r];let mat=groveAxes[u32(j.scale.x)];let k=j.scale.y;
 let a=(line.a.xyz*mat)*k+vec3f(vec2f((j.bank.w-1.)*.5),0.);let d=((line.b.xyz-line.a.xyz)*mat)*k;
 let inv=1./max(dot(d.xy,d.xy),1.e-12);let bias=d.z*sqrt(inv/max(dot(d,d),1.e-12));
 attachmentLines[i]=DieLine(vec4f(a,line.a.w*k),vec4f(d,inv),vec4f(line.finish.xy,bias,0.));
}
fn lineCapture(i:u32){
 let j=rodJob(i,0u);let p=i-u32(j.starts.x);let n=u32(j.bank.w);if(p>=n*n){return;}
 let xy=vec2f(vec2u(p%n,p/n));var best=-1000.;var normal=vec3f();var tintWord=0u;
 for(var r=0u;r<u32(j.bank.z);r++){
  let line=attachmentLines[u32(j.starts.y)+r];let b=xy-line.a.xy;let d=line.b.xyz;let rad=line.a.w;
  if(any(abs(b-.5*d.xy)>.5*abs(d.xy)+rad)){continue;}
  let s=b.x*d.y-b.y*d.x;let h=rad*rad-s*s*line.b.w;if(h<0.){continue;}
  let t=saturate(dot(b,d.xy)*line.b.w+line.finish.z*sqrt(h));let u=b-t*d.xy;let q=rad*rad-dot(u,u);if(q<0.){continue;}
  let z=sqrt(q);let depth=line.a.z+d.z*t+z;if(depth<=best){continue;}
  best=depth;normal=vec3f(u,z)/rad;tintWord=u32(line.finish.x)|(u32(line.finish.y)<<24u);
 }
 let m=vec3u(clamp(128.+127.*normal,vec3f(1.),vec3f(255.)));
 attachmentDepth[7744u*u32(j.bank.x)+p]=vec4u(bitcast<u32>(best),tintWord,m.x|(m.y<<8u)|(m.z<<16u),0u);
}
fn linePack(i:u32){
 let j=rodJob(i,0u);let p=i-u32(j.starts.x);let n=u32(j.bank.w);if(p>=n*n){return;}
 let base=7744u*u32(j.bank.x);let t=attachmentDepth[base+p];let z=bitcast<f32>(t.x);if(z< -500.){return;}
 let xy=vec2i(i32(p%n),i32(p/n));var corners=0u;
 for(var c=0u;c<4u;c++){
  let s=vec2i(i32(c&1u),i32(c>>1u))*2-1;var num=1.;var sum=0.;
  for(var k=1;k<=3;k++){
   let q=xy+s*vec2i(k&1,k>>1);if(any(q<vec2i())||any(q>=vec2i(i32(n)))){continue;}
   let delta=bitcast<f32>(attachmentDepth[base+u32(q.y)*n+u32(q.x)].x)-z;
   if(abs(delta)<3.){sum+=delta;num+=1.;}
  }
  corners|=(u32(i32(round(sum*48./num)))&255u)<<(8u*c);
 }
 let outIndex=atomicAdd(&attachmentSizes[u32(j.bank.x)],1u);
 let mat=groveAxes[u32(j.scale.x)];let normal=mat*(vec3f(vec3u(t.z&255u,(t.z>>8u)&255u,(t.z>>16u)&255u))-128.);
 let pos=(mat*vec3f(vec2f(xy)+.5-j.bank.w*.5,round(z*512.)/512.)/j.bank.w)*j.scale.zwz;
 // Source precision is signed 8 bit per channel. Store the rotated
 // direction directly, so the six corners only unpack it.
 let localN=normalize(normal);
 let ink=mountStamp(pos,t.y,localN);
 attachmentFinish[base+outIndex]=vec2u(pack2x16float(ink.xy),pack2x16float(ink.zw));
 attachmentCells[base+outIndex]=vec4u(p|(u32(32768.+round(z*512.))<<16u),t.y,pack4x8snorm(vec4f(localN,0.)),corners);
}

struct VertexOutput{at:vec3f,@interpolate(flat) enamel:u32,fac:vec3f,@interpolate(flat) finish:vec4f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 if(camera.fov>0.&&eye_bridge(camera.thing)>0.&&localCoach(k)>.5){return VertexOutput(camera.at,0u,vec3f(),vec4f());}
 let slot=u32(mounts_bankSlot(k));let sheet=attachmentCounts[slot];let start=slot*7744u;
 if(i>=sheet.x||sheet.w!=u32(mounts_stockKey(k))){return VertexOutput(camera.at,0u,vec3f(),vec4f());}
 let t=attachmentCells[start+i];let n=sheet.y;let p=t.x&65535u;
 let mat=groveAxes[sheet.z];
 if(inspectingInk()){
  let center=toWorld(vec3f(),k);
  if(i!=0u){return VertexOutput(center,0u,vec3f(),vec4f());}
  let f=frameCorner(v.vertexIndex);let panel=vec3f(f,frameWidth(center,size_y(k)));
  return VertexOutput(toWorld(mat*vec3f(f,0.),k),0u,panel,vec4f());
 }
 let c=array<u32,6>(0,1,3,0,3,2)[v.vertexIndex%6u];let dz=i32(((t.w>>(8u*c))&255u)^128u)-128;
 let corner=(vec2f(vec2u(c&1u,c>>1u))-.5)*select(1.09,1.52,camera.fov==0.);
 let xy=vec2f(vec2u(p%n,p/n))+.5+corner-f32(n)*.5;
 let z=(f32(t.x>>16u)-32768.)/512.+f32(dz)/48.;
 let placed=toWorld(mat*vec3f(xy,z)/f32(n),k);
 if(camera.fov==0.){return VertexOutput(placed,0u,vec3f(),vec4f());}
 let normal=unpack4x8snorm(t.z).xyz;
 let baked=attachmentFinish[start+i];
 let fac=normalize(worldNormal(normal,k));
 return VertexOutput(placed,t.y,fac,vec4f(unpack2x16float(baked.x),unpack2x16float(baked.y)));
}
fn mountStamp(q:vec3f,col:u32,n:vec3f)->vec4f{
 let mat=col>>24u;let p=pow(vec3f(vec3u((col>>16u)&255u,(col>>8u)&255u,col&255u))/255.,vec3f(2.2));let metal=select(.14,.59,mat==1u);
 let die=textureLoad(hammerRelief,vec2i(fract(vec2f(q.x+.72*q.z,q.y-.56*q.z)*.57)*512.),0);
 let stain=smoothstep(.55,.78,die.b-.1*n.y);let worn=smoothstep(.62,.81,die.a);
 let raw=mix(p*(.54+.84*die.b),select(vec3f(.105,.038,.016),vec3f(.018,.105,.087),mat==1u),stain*.61);
 let finish=mix(raw,vec3f(.68,.42,.19),worn*.49);
 let rough=.56-.25*metal+.19*stain-.09*worn;
 // local machining marks, trapped oxide under collars and polished shoulders
 let turn=sin(q.z*119.+die.g*3.);
 let recess=saturate(.35-.5*n.y+.21*turn);
 let age=mix(finish,vec3f(.017,.069,.053),recess*stain*.48);
 let burnish=(.5+.5*turn)*metal*(1.-stain);
 return vec4f(age*(.87+.21*burnish+.15*die.r)+vec3f(.08,.048,.016)*burnish,clamp(rough+.09*recess-.11*burnish,.19,.91));

}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.fac,1u);}
 let col=c.enamel;let mat=col>>24u;var p=vec3f();if(mat==2u){p=pow(vec3f(vec3u((col>>16u)&255u,(col>>8u)&255u,col&255u))/255.,vec3f(2.2));}
 let n=printNormal(c.fac);let metal=select(.14,.59,mat==1u);let glint=select(.0,.34+1.7*mounts_fire(c.thing),mat==2u);
 faceNormal(n);brassRadius=.017;
 let finish=c.finish.xyz;let rough=c.finish.w;
 if(camera.space==2u){
  let reflected=millMetal(c.at,n,finish,metal,rough);
  return printDepth(reflected*(.4+.6*smoothstep(-.02,.91,c.at.y))+p*glint,c.at);
 }
 return printDepth(printLighting(Lit(finish,c.at+n*.014,n,rough,metal,p*glint)),c.at);
}
`

;$run.rule=2;$module("mounts.js",$m,{"game":true});
