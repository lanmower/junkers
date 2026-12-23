import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./carriage.js";$run.rule=3;const $s0=$site("carriage.js",29,0);import {strideIndex} from "./footing.js"
export const schema='bool'
export const local=true
export const pointerEvents="none"
export const vertexCount=6
export const textures={cabWear:{source:"cdn/value.4763e895b5f33d4c7ba14c4f4b384d488c795522d7ae25f34ba10a747b95d521.png",format:"rgba8unorm"},dashInk:{source:"cdn/value.b33835e0f05f48f42cb54a8aaaf479c48f173b1848f674f2c832446b1b4692fd.png"},dashDie:{source:"cdn/value.b5213d694b191a4b22b617784ae21011828d2b37ba10496b4ed6ddd1c21e2e17.png",format:"rgba8unorm"},helmInk:{source:"cdn/value.21bb48cb00362c0543388475a70f0e0f7e884959c816fa3f1d04736551eb67e7.png"},helmDie:{source:"cdn/value.55b40a42da98264b7e8309d711854b7b034c4d23659af9ef60165aa46652e9a9.png",format:"rgba8unorm"},coachMark:{source:"cdn/value.ca33471f0fdc847bed2666790a412e6e75acfe62ed5df5eb0d155c3680133408.png"},cabStamp:{source:"cdn/value.8d545520bf75589219b5194df6b97c1461d195616d2777498fc86217f6edd137.png",format:"rgba8unorm"},carriageSheet:{source:'cdn/value.6205c49c1a0b07f22ed460a1064e1efcdfc0129f4e0c63096afaf22bdb423d56.png'}}
const poses=new Float32Array(257*16)

const seatRanges=new Uint32Array(258)
const pendingSeat=new Uint8Array(256)
let captureSize=0
const previousPrint=new Float32Array(257*16).fill(-123)
let lastPrint=-1,priming=6,wearRefresh=0
export function seatPages(){return mainCamera?.eye?.bridge?captureSize/64:0}
export function seatCount(){if(!mainCamera?.eye?.bridge)return 0;const count=captureSize;captureSize=0;pendingSeat.fill(0);return count}


export const buffers={cabFrames:()=>256*48,berths:poses,seatRanges,seatJobs:()=>65536*4,seatPixels:()=>4194304*12}
export const instances='cabTiles_runs'


const fixedProfiles=new Map([[192,[16,24,.089]],[420,[24,21,.052]],[396,[24,20,.23]],[690,[20,14,.078]],[136,[12,32,.134]],[330,[22,22,.087]],[294,[22,22,.087]],[216,[22,22,.077]],[100,[16,24,.067]]])
const glassProfile=[32,16,.17],pipeProfile=[22,22,0],flatProfile=[1,1,0]
let previousCab=null,cabOnline=false
on('gpu',()=>{cabOnline=true;priming=4;gpu.writeBuffer(poses);previousCab=null})
let roomCab
export function stowCab(){if(roomCab?.carriage){roomCab.carriage=false;priming=4}}
export function cabin(m,sx,sy,sz,gas,turn){const $r=$run.rule,$t=$run.thing;try{
 if(!roomCab?.at)roomCab=$spawnAt($s0, {at:[1,0,0,0],rotation:[0,0,0],size:[1,1,1],passable:true,carriage:true,cabTiles:{runs:0}})
 const t=roomCab;if(!t.carriage)t.carriage=true;$run.rule=2;t.at.x=mainCamera.at.x;t.at.y=mainCamera.at.y;t.at.z=mainCamera.at.z;;$run.rule=$r;t.rotation.y=m.heading+Math.PI
 const water=Math.round(m.water),speed=Math.round(Math.abs(m.speed)*3.6),fuel=Math.round(m.fuel)
 const pulse=Math.floor(time.now*15)/15,live=m.ignited&&!m.jammed, pumping=live&&(Math.abs(m.speed)>.1||Math.abs(m.steer)>.1),kick=live?Math.sin(pulse*21)*(pumping?.018:.006):0
 const flags=(m.lungs?1:0)|(m.braced?2:0)|(m.deckUntil>time.now?4:0)
 const prev=previousCab
 if(!priming&&cabOnline&&t.cabTiles?.runs&&prev&&prev.tick===pulse&&prev.buf===poses&&prev.runs===plateLayout&&prev.model===m.model&&prev.water===water&&prev.speed===speed&&prev.fuel===fuel&&prev.flags===flags&&prev.gas===gas&&prev.turn===turn&&prev.sx===sx&&prev.sy===sy&&prev.sz===sz){return}
 const state=previousCab??={};state.tick=pulse;state.model=m.model;state.water=water;state.speed=speed;state.fuel=fuel;state.flags=flags;state.gas=gas;state.turn=turn;state.sx=sx;state.sy=sy;state.sz=sz;state.buf=poses;state.runs=plateLayout
 const refreshCoat=wearRefresh++<90&&wearRefresh%15===1
 let n=0,blocks=0
 function plate(x,y,z,w,h,uv,yaw=0,pitch=0,spin=0,light=1){
 const [u,v,width]=uv
 const relief=u>=4096?[22,22,.039]:u>=2048?pipeProfile:v<820?glassProfile:width>500?pipeProfile:fixedProfiles.get(width)||flatProfile
 
 const reliefScale=u>=7168?(u===7168&&v===0?.065:.049):u>=4096?.012:u>=2048?.01:v<820?.014:width===690?.016:width===646?.028:width===420?.025:width===136?.037:Math.min(.038,relief[2],w*.1,h*.1)
 const i=16*n++
 poses[i]=x-sx;poses[i+1]=y-sy;poses[i+2]=sz-z;poses[i+3]=light
 poses[i+4]=w;poses[i+5]=h;poses[i+6]=yaw;poses[i+7]=pitch
 poses[i+8]=u;poses[i+9]=v;poses[i+10]=width;poses[i+11]=uv[3]
 const nx=u===-1?60:u===-2?44.5:u===-3?32:Math.max(1,Math.min(64,Math.ceil(Math.min(width,w*164)/8))),ny=u===-1?27.5:u===-2?25:u===-3?32:Math.max(1,Math.min(48,Math.ceil(Math.min(uv[3],h*164)/8)))

 poses[i+12]=spin;poses[i+13]=nx*8;poses[i+14]=ny*8;poses[i+15]=blocks*64;blocks+=Math.ceil(nx*ny)
 }
 const wall=[1345,827,690,465],pipes=[2,1246,646,178],post=[512,821,136,420],wheel=[0,964,216,216],lamp=[1530,1780,100,100],win=[m.model%2*1024+2,Math.floor(m.model/2)*410+2,1020,406],q=Math.PI/2
 const id=m.model,swift=id===1,ox=id===2,ibex=id===3
 const badge=[2048,256*id,764,256]
 
 const steel=[6144,0,1024,512],flute=[6656,512,512,512]
 plate(0,1.46,2.01,6.12,ibex?3.72:2.83,[-1,0,1024,410])
 plate(0,1.46,-2.59,5.64,3.02,wall)
 plate(0,1.29,-2.53,2.32,2.32,[42,1441,596,596],Math.PI)
 plate(0,1.49,-2.45,1.04,.35,badge,Math.PI)
 for(const x of [-1.42,1.42])plate(x,-.046,-.29,2.85,4.8,wall,0,q)
 if(ibex){
  plate(0,3.343,-.29,5.72,4.8,wall,0,q)
  for(const side of [-1,1])plate(side*2.717,3.047,-.29,4.78,.64,steel,side*q)
 }else plate(0,2.852,-.29,5.72,4.8,wall,0,q)
 plate(0,.32,1.993,5.64,.75,wall)
 plate(0,.677,1.934,5.6,.085,pipes)
 
 plate(0,.19,1.29,5.55,.41,wall)
 plate(0,.387,1.633,5.55,.724,steel,0,q)
 for(const side of [-1,1]){
  plate(side*2.717,1.42,-.29,4.78,2.94,[-2,0,900,540],side*q)
  for(const high of [0,1]){
   plate(side*2.54,high?2.676:.139,4.62/2-2.59,4.66,.512,steel,side*q,high?-.785:.785)
   plate(side*2.36,high?2.82:.001,-.29,4.65,.083,pipes,side*q,q)
  }
  const x=side*.97,skin=[side<0?670:1010,827,330,485]
  plate(x,1.03,-.44,.9,1.42,skin,Math.PI,.09)
  plate(x,.53,side<0?-.071:.01,.91,side<0?.748:.91,[skin[0]+16,981,294,231],0,q)
  plate(x,.26,side<0?.303:.455,.84,.53,wall)
  for(let k of [-1,1]){
   plate(x+k*.407,.33,-.01,.85,.65,wall,q)
   plate(x+k*.431,.83,-.01,.85,.17,pipes,q)
   plate(x+k*.413,1.1,-.445,.145,1.22,post,q)
  }
  
  for(let k of [-1,1]){
   plate(x+k*.417,1.03,-.44,.162,1.37,[skin[0]+26,831,38,476],k*q,0,k*.09)
   plate(x+k*.432,.53,.01,.9,.137,[skin[0]+39,995,250,45],k*q)
  }
  
  
  const scale=1, rake=-.414, deckZ=1.54, deckY=.782
  plate(x,.516,deckZ+.12,1.93,.39,steel,0,rake,0,1.22)
  const elbow=[7680,0,512,512],regulator=[7168,512,512,512],leather=[7680,512,512,256]
  for(const d of [-1,1])plate(x+d*.481,.375,1.006,.986,.184,leather,0,-.28,0,1.18)
  plate(x,.219,1.078,1.924,.414,steel,0,0,0,1.18)
  plate(x,.395,1.255,1.926,.409,steel,0,q)
  plate(x,.378,1.053,1.926,.072,pipes)
  plate(x,.18,1.039,1.8,.348,[668,1893,788,152],0,0,0,1.22)
  plate(x,.65,1.834,1.93,.44,wall)
  for(const dir of [-1,1]){
   plate(x+dir*.956,.629,1.645,.395,.403,flute,dir*q)
   plate(x+dir*.957,.281,1.236,.366,.568,flute,dir*q)
  }
  for(let j=0;j<3;j++){
   const off=j-1
   const slot=ox?[0,-1,1][j]:ibex?[-1,1,0][j]:off
   const u=x+slot*.644,cy=deckY+(slot===0?.114:.048),cz=deckZ-.104+(slot===0?.042:0)
   const yaw=0,pitch=rake
   const v=j===0?water:j===1?speed:fuel,a=((j===1?Math.abs(m.speed)*3.6:v)/(j===1?55:100)-.5)*4.38+kick*(j===1?2:1)
   function dial(dx,dy,d,w,h,tile,spin=0,lit=1){
    dx*=scale;dy*=scale;d*=scale;w*=scale;h*=scale
    const l=dy*Math.sin(pitch)+d*Math.cos(pitch)
    plate(u+dx*Math.cos(yaw)+l*Math.sin(yaw),cy+dy*Math.cos(pitch)-d*Math.sin(pitch),cz+dx*Math.sin(yaw)-l*Math.cos(yaw),w,h,tile,yaw,pitch,spin,lit)
   }
   let w=[[.633,.706,.633],[.612,.722,.612],[.702,.642,.642],[.631,.699,.635]][id][j]
   const factor=w/.61
   dial(0,0,0,w,w,[720+j*422,1330,420,420])
   dial(.089*factor*Math.sin(a),.089*factor*Math.cos(a),.017,.014,.182*factor,[1470,1781,18,172],-a,2)
   dial(0,0,.023,.023,.023,lamp,0,.9)
   for(let k=0;k<3;k++)dial((k-1)*.042*factor,-.038*factor,.023,.039*factor,.049*factor,[697+66*(Math.floor(v/(k===0?100:k===1?10:1))%10),1783,66,99],0,2)
   dial(0,w*.394,.017,.042,.042,lamp,0,[m.lungs,m.braced,m.deckUntil>time.now][j]?4:.42)
  }
  if(side<0){
   const lift=.499*.10,w=1.20*1.30*[.625,.575,.668,.61][id],r=-gas*.62
   plate(x,.434+lift,.983,.316,.48,[6656,512,512,512],0,-.68)
   plate(x,.477+lift,.894,.335,.335,[6144,512,512,512],0,-.69)
   plate(x,.499+lift+kick*.19,.812,w*1.34,w*1.34,[-3,0,512,512],0,-.69,turn+kick,1.19)
   plate(x+.624,.512,1.022,.43,.43,[5120,0,512,512],0,-.68,0,1.16)
   plate(x+.624-.114*Math.sin(r),.444+.089*Math.cos(r),.925+.072*Math.cos(r),.164,.324,[5120,512,256,512],0,-.68,r,1.22)
   plate(x-.692,.512,1.022,.265,.257,[5376,768,256,256],0,-.68,0,1.21)
   for(let i=0;i<4;i++){
    const y=.009-(i>>1)*.073,lit=pumping&&((i===0||i===3)===(strideIndex()%2===0))
    plate(x-.692+(i%2-.5)*.089,.517+y,.81*y+.985,.077,.077,[5376,512,256,256],0,-.68,0,lit?3.3:live?.68:.27)
   }
  }
  else plate(x,.344,.96,.49,.49,[43,1442,595,595],0,-.31)
 }
 
 for(const z of [-2.45,-1.22,.15,1.86])plate(0,2.79,z,4.81,.139,pipes,0,q)
 for(const x of [-1.88,-.32,.32,1.88])plate(x,.003,-.62,3.82,.104,pipes,q,q)
 plate(0,.474,1.022,.214,.104,badge,0,-.294)
 
 if(t.cabTiles?.runs!==n)t.cabTiles={runs:n}
 
 
 
 let jobs=0,runs=0
 for(let row=0;row<n;row++){
  const off=row*16
  let dirty=(refreshCoat&&poses[off+8]<0)||pendingSeat[row]||priming>0||lastPrint!==id
  for(let k=off;k<off+16;k++){
   if(poses[k]!==previousPrint[k])dirty=true
   previousPrint[k]=poses[k]
  }
  if(!dirty)continue
  pendingSeat[row]=1
  const pages=Math.ceil(poses[off+13]*poses[off+14]/64)
  seatRanges[2+runs++]=row*65536+jobs
  jobs+=pages
 }
 captureSize=jobs*64
 if(cabOnline){if(jobs){seatRanges[0]=jobs;seatRanges[1]=runs;gpu.writeBuffer(seatRanges,0,(runs+2)*4)}lastPrint=id;priming=Math.max(0,priming-1)}
 poses.fill(0,n*16);poses.set([sx,sy,sz,id],255*16);if(cabOnline)gpu.writeBuffer(poses)
}finally{$run.rule=$r;$run.thing=$t}}
const plateLayout=cabin
export const shader=`

struct Berth { p:vec4f, shape:vec4f, tile:vec4f, spin:vec4f }
var<storage,read> berths:array<Berth>;
var<storage,read_write> cabFrames:array<mat3x3f>;
fn solveBerth(i:u32){
 if(i>=255u){return;}
 let b=berths[i];let r=b.spin.x;
 let c=cos(b.shape.z);let s=sin(b.shape.z);let cp=cos(b.shape.w);let sp=sin(b.shape.w);
 let X=vec3f(c,0.,-s);let Y=vec3f(s*sp,cp,c*sp);let Z=vec3f(s*cp,-sp,c*cp);
 let face=select(-1.,1.,dot(Z,b.p.xyz)<0.);
 let basis=mat3x3f(X*cos(r)+Y*sin(r),Y*cos(r)-X*sin(r),face*Z);
 cabFrames[i]=basis;
}
struct SeatTexel{rgb:u32,form:u32,range:u32}
var<storage,read_write> seatPixels:array<SeatTexel>;
var<storage,read> seatRanges:array<u32>;
var<storage,read_write> seatJobs:array<u32>;
// Expand only changed plates. Sorted exclusive offsets; the next pass
// shares a single expanded descriptor across all 64 pixels in a page.
fn expandSeatPages(i:u32){
 if(i>=seatRanges[0]){return;}
 var lo=0u;var hi=seatRanges[1];
 while(hi>lo+1u){let mid=(lo+hi)/2u;if((seatRanges[mid+2u]&65535u)<=i){lo=mid;}else{hi=mid;}}
 let token=seatRanges[lo+2u];seatJobs[i]=(token>>16u)|((i-(token&65535u))<<8u);
}
// Cast solid coamings, service bays and steam lines in berth space.
fn cabUnion(a:vec2f,b:vec2f)->vec2f{return select(b,a,a.x<b.x);}
fn cabBox(p:vec3f,s:vec3f,r:f32)->f32{let d=abs(p)-s+r;return length(max(d,vec3f()))+min(0.,max(d.x,max(d.y,d.z)))-r;}
// Chassis circular ports in metres; one profile for the casting, finish and sun.
fn cabPortAxis(p:vec2f,id:u32)->vec2f{return select(vec2f(abs(p.x)-1.335,p.y),p,id==3u);}
fn cabPortEdge(p:vec2f,id:u32)->f32{return length(cabPortAxis(p,id))-select(1.264,1.72,id==3u);}
fn cabSolid(p:vec3f,kind:f32,id:u32)->vec2f{
 if(kind==1.){
  let a=cabPortAxis(p.xy,id);
  let r=cabPortEdge(p.xy,id);
  var m=vec2f(max(-r,abs(p.z+.018)-.023),0.);
  m=cabUnion(m,vec2f(length(vec2f(max(abs(r-.041)-.032,0.),max(abs(p.z-.047)-.042,0.)))-.023,1.));
  m=cabUnion(m,vec2f(length(vec2f(r-.011,p.z-.103))-.018,2.));
  m=cabUnion(m,vec2f(length(vec2f(r-.088,p.z-.077))-.012,3.));
  let t=atan2(a.y,a.x);let bolt=length(vec3f(r-.053,sin(t*16.)*.076,p.z-.11))-.015;
  return cabUnion(m,vec2f(bolt,2.));
 }
 let x=p.x;let y=p.y;let z=p.z;
 var m=vec2f(z+.01,0.);
 // Twin formed conduits with turned collars, set behind the valve pedestal.
 let band=abs(fract((x+.07)*1.6)-.5);
 let cuff=1.-smoothstep(.042,.063,band);
 let bore=length(vec2f(abs(y-.49)-.089,z-.107));
 m=cabUnion(m,vec2f(bore-.066-.016*cuff,select(select(3.,1.,y>.49),2.,cuff>.3)));
 let rib=abs(fract((x+.5)*.84)-.5)/.84;
 m=cabUnion(m,vec2f(cabBox(vec3f(rib,y,z-.025),vec3f(.082,1.29,.062),.028),1.));
 m=cabUnion(m,vec2f(length(vec2f(rib,z-.092))-.021,2.));
 let run=length(vec2f(abs(y+.66)-.061,z-.135));
 m=cabUnion(m,vec2f(run-.043-.014*cuff,select(3.,2.,cuff>.3)));
 let q=vec3f(abs(x)-1.09,y+.064,z);
 let shell=cabBox(q-vec3f(0.,0.,.087),vec3f(.527,.419,.134),.081);
 m=cabUnion(m,vec2f(shell,1.));
 let lip=abs(cabBox(q-vec3f(0.,0.,.164),vec3f(.485,.379,.17),.057));
 m=cabUnion(m,vec2f(length(vec2f(lip,z-.223))-.013,2.));
 let slot=abs(fract(q.y*14.)-.5)/14.;
 m=cabUnion(m,vec2f(max(max(abs(q.x)-.414,abs(q.y)-.29),length(vec2f(slot,z-.22))-.017),0.));
 let r=length(q.xy);let t=atan2(q.y,q.x)+f32(id)*.39;
 m=cabUnion(m,vec2f(length(vec2f(r-.157,z-.237))-.039,3.));
 m=cabUnion(m,vec2f(max(r-.092,abs(z-.298)-.091),2.));
 m=cabUnion(m,vec2f(length(vec2f(r-.257,z-.363))-.037,select(3.,4.,x<0.)));
 m=cabUnion(m,vec2f(max(r-.25,length(vec2f(sin(t*3.)*r,z-.362))-.021),2.));
 m=cabUnion(m,vec2f(length(vec2f(r,z-.377))-.052,0.));
 // Pressure risers, flanged unions and sight glass.
 let line=abs(abs(x)-.29);
 let joint=abs(fract((y+.17)*1.9)-.5);
 m=cabUnion(m,vec2f(length(vec2f(line,z-.16))-.079-.023*(1.-smoothstep(.068,.09,joint)),select(3.,2.,joint<.082)));
 m=cabUnion(m,vec2f(cabBox(vec3f(x,y,z-.131),vec3f(.131,.405,.118),.062),2.));
 m=cabUnion(m,vec2f(cabBox(vec3f(x,y,z-.233),vec3f(.091,.345,.034),.031),0.));
 m=cabUnion(m,vec2f(max(length(vec2f(x,z-.269))-.045,abs(y)-.303),select(1.,2.,y<.08)));
 let riv=length(vec3f(abs(q.x)-.45,abs(q.y)-.342,z-.225))-.021;
 return cabUnion(m,vec2f(riv,2.));
}
fn cabCast(eye:vec3f,base:vec2f,basis:mat3x3f,kind:f32,id:u32)->SeatTexel{
 let ray=vec3f((base-eye.xy)/max(.1,eye.z),-1.);let slope=1./length(ray);
 var z=select(.451,.134,kind==1.);var p=vec3f();var hit=vec2f();
 for(var k=0;k<52;k++){
  p=vec3f(base,0.)-ray*z;hit=cabSolid(p,kind,id);
  if(hit.x<.0012){break;}z-=hit.x*slope*.86;
  if(z<-.046){break;}
 }
 if(hit.x>.002){if(kind==1.){return SeatTexel(0u,0u,0u);}p=vec3f(base,-.01);z=-.01;hit=vec2f();}
 let e=vec2f(.002,0.);let d=cabSolid(p,kind,id).x;
 let grad=vec3f(cabSolid(p+e.xyy,kind,id).x,cabSolid(p+e.yxy,kind,id).x,cabSolid(p+e.yyx,kind,id).x)-d;
 // Rolled sheet, spun brass, heat-blued copper and baked enamel. All
 // sampling in solid coordinates before the seat print is packed.
 let raw=normalize(grad+vec3f(0.,0.,.00001));
 let uv=p.xy+vec2f(.53,-.37)*p.z;
 let seed=vec2u(vec2i(floor(uv*176.)));
 let etched=fract(52.982*fract(dot(vec2f(seed&vec2u(65535u)),vec2f(.06711,.005837))));
 let stains=.5+.23*sin(uv.y*31.+2.*sin(uv.x*24.))+.27*sin(uv.x*56.+uv.y*11.+etched*2.);
 let flaws=mix(textureSampleLevel(cabWear,repeatSampler,uv*.42,0.),vec4f(stains,etched,stains,etched),.38);
 let brush=textureSampleLevel(cabWear,repeatSampler,uv*.93,0.);
 let upright=abs(abs(p.x)-.29)<.106&&kind==2.&&z>.11;
 let grain=select(brush.b,brush.g,upright);
 let nick=smoothstep(.67,.81,brush.a*.39+flaws.r*.61);
 let metal=hit.y==2.||hit.y==3.;
 let enamel=hit.y==1.||hit.y==4.;
 let edge=1.-abs(raw.z);
 let scratch=smoothstep(.71,.82,grain+.18*(flaws.r-.5));
 let oxide=smoothstep(.55,.77,flaws.r*.63+flaws.g*.37+.17*edge);
 let brushed=vec3f(.87,.592,.289);
 let chassisInk=select(vec3f(.185,.225,.245),vec3f(.044,.267,.219),hit.y==1.);
 var col=select(chassisInk,select(brushed,vec3f(.665,.318,.175),hit.y==3.),metal);
 if(hit.y==1.){col=array<vec3f,4>(chassisInk,vec3f(.48,.193,.065),vec3f(.351,.104,.082),vec3f(.104,.206,.317))[id];}
 if(hit.y==4.){col=vec3f(.58,.109,.065);}
 var cut=0.;var ridge=0.;var dirt=0.;
 if(kind==2.){
  let along=select(p.x,p.y,upright);
  let joint=select(abs(fract((along+.07)*1.6)-.5)/1.6,abs(fract((along+.17)*1.9)-.5)/1.9,upright);
  let tube=upright||((abs(p.y-.49)<.176||abs(p.y+.66)<.121)&&z>.084);
  if(tube){
   let band=abs(joint-select(.028,.036,upright));
   cut=1.-smoothstep(.003,.009,band);
   ridge=1.-smoothstep(.001,.005,abs(band-.009));
   dirt=1.-smoothstep(.01,.052,band);
   
   let crown=select(select(abs(p.y+.66)-.061,abs(p.y-.49)-.089,p.y>0.),abs(p.x)-.29,upright);
   col*=.67+.43*smoothstep(.0,.047,.052-abs(crown));
   col+=vec3f(.32,.23,.15)*(1.-smoothstep(.001,.008,abs(crown-.016)));
  }
  if(z<.02){let seam=abs(fract(p.xy*vec2f(1.68,2.3))-.5);cut=1.-smoothstep(.005,.021,min(seam.x,seam.y));ridge=1.-smoothstep(.003,.014,abs(min(seam.x,seam.y)-.027));}
  if(abs(p.x)<.066&&abs(p.y)<.32&&z>.26){cut=select(.0,1.,fract(p.y*21.)<.15&&p.x< -.008);col=mix(vec3f(.029,.14,.133),vec3f(.9,.484,.094),1.-smoothstep(.07,.085,p.y));col+=vec3f(.36,.44,.43)*(1.-smoothstep(.001,.009,abs(p.x-.017)));}
  let q=abs(vec2f(abs(p.x)-1.09,p.y+.064));
  if(z>.204&&z<.253&&q.x<.424&&q.y<.30){let phase=fract(q.y*14.);cut=1.-smoothstep(.12,.32,abs(phase-.5));ridge=smoothstep(.70,.84,phase)*(1.-smoothstep(.84,.97,phase));}
 }else{
  let r=cabPortEdge(p.xy,id);
  cut=1.-smoothstep(.003,.009,abs(r-.031));ridge=1.-smoothstep(.002,.006,abs(r-.072));
 }
 let chip=select(.0,smoothstep(.74,.92,edge*.48+flaws.r*.58+brush.a*.23)+nick*.47,enamel);
 col=mix(col,vec3f(.644,.492,.32),saturate(chip));
 col*=.42+.55*flaws.r+.27*grain+.13*brush.a+.29*etched;
 col=mix(col,vec3f(.088,.225,.197),oxide*select(.24,.91,metal));
 col+=vec3f(.208,.17,.136)*scratch*select(.35,1.,metal);
 col=mix(col,brushed,ridge*.7)*(.99-.75*cut)*(1.-.43*dirt);
 col*=.78+.22*smoothstep(.014,.16,z);
 let normal=basis*normalize(raw+vec3f((brush.gb-.5)*.32+vec2f(etched-.5,stains-.5)*.17+(flaws.gb-.5)*.1,0.));
 let ratio=1.-z/max(.1,eye.z);
 return SeatTexel(pack4x8unorm(vec4f(col,1.)),pack4x8unorm(vec4f(normal*.5+.5,.47+min(.5,z*2.))),pack2x16unorm(vec2f(ratio*.5,0.)));
}

// Steering gear in wheel diameters. A rolled grip sits ahead of the
// dished spokes; the horn boss projects past the leather.
fn helmShape(p:vec3f,arms:f32)->vec2f{
 let r=length(p.xy);
 let a=atan2(p.x,p.y+.000001);
 let sector=6.2831853/arms;
 let angle=(fract(a/sector)-.5)*sector;
 let x=r*sin(angle);let y=r*cos(angle);
 let band=abs(angle)*.425;
 let grip=length(vec2f(r-.424,p.z-.022));
 var m=vec2f(grip-.061,1.);
 m=cabUnion(m,vec2f(max(grip-.067,band-.038),2.));
 let stem=vec3f(x,y-.263,p.z+.044-.31*(y-.14));
 m=cabUnion(m,vec2f(cabBox(stem,vec3f(.044,.161,.028),.016),2.));
 m=cabUnion(m,vec2f(cabBox(stem-vec3f(0.,0.,.024),vec3f(.027,.144,.012),.009),3.));
 m=cabUnion(m,vec2f(length(stem-vec3f(0.,-.051,.036))-.013,2.));
 m=cabUnion(m,vec2f(max(r-.153,abs(p.z+.024)-.071),3.));
 m=cabUnion(m,vec2f(length(vec2f(r-.134,p.z-.05))-.018,2.));
 m=cabUnion(m,vec2f(length(vec2f(r-.095,p.z-.081))-.014,2.));
 m=cabUnion(m,vec2f(max(r-.097,abs(p.z-.061)-.022),2.));
 return cabUnion(m,vec2f(max(r-.086,length(vec2f(r,p.z+.138))-.248),4.));
}
fn helmCast(eye:vec3f,base:vec2f,basis:mat3x3f,id:u32)->SeatTexel{
 let arms=array<f32,4>(3.,4.,6.,5.)[id];
 let ray=normalize(vec3f(base-eye.xy,-eye.z));
 var p=vec3f(base,0.)+ray*(.115/ray.z);var hit=vec2f();
 for(var i=0;i<36;i++){
  hit=helmShape(p,arms);if(hit.x<.0007||p.z< -.103){break;}p+=ray*hit.x*.91;
 }
 if(hit.x>.001||p.z< -.103){return SeatTexel(0u,0u,0u);}
 let e=vec2f(.001,0.);
 let n=basis*normalize(vec3f(helmShape(p+e.xyy,arms).x-helmShape(p-e.xyy,arms).x,helmShape(p+e.yxy,arms).x-helmShape(p-e.yxy,arms).x,helmShape(p+e.yyx,arms).x-helmShape(p-e.yyx,arms).x));
 let brass=select(vec3f(.95,.687,.341),vec3f(.814,.789,.69),id%2u==1u);
 let enamel=array<vec3f,4>(vec3f(.08,.39,.36),vec3f(.62,.26,.11),vec3f(.49,.15,.1),vec3f(.17,.32,.5))[id];
 let a=atan2(p.x,p.y+.000001);let radius=length(p.xy);
 var col=brass;
 if(hit.y==1.){
  let grain=textureSampleLevel(cabWear,repeatSampler,p.xy*.8,2.).r;
  col=mix(vec3f(.335,.144,.075),vec3f(.679,.368,.202),smoothstep(-.018,.079,p.z))*(.935+.13*grain);
  let stitch=(1.-smoothstep(.002,.005,abs(radius-.391)))*(1.-smoothstep(.23,.33,abs(fract(a*16.87)-.5)));
  col=mix(col,vec3f(.92,.652,.367),stitch*.8);
 }else if(hit.y==2.){
  if(radius>.3&&abs(fract(a*arms/6.2831853)-.5)<.008*arms){col=enamel;}
  if(abs(a)<.033&&radius>.35){col=vec3f(1.,.919,.666);}
 }else if(hit.y==3.){col=enamel*select(.65,1.,radius>.15);}
 else{
  col=vec3f(.089,.163,.19);
  if(radius<.061){
   let uv=(vec2f(f32(id%2u),f32(id/2u))+.5+p.xy*vec2f(.94,-.94))/vec2f(3.,2.);
   let mark=textureSampleLevel(helmInk,nearestSampler,uv,0.).r;
   col=mix(col,vec3f(1.,.852,.53),smoothstep(.17,.52,mark));
  }
 }
 return SeatTexel(pack4x8unorm(vec4f(col,1.)),pack4x8unorm(vec4f(n*.5+.5,.86)),pack2x16unorm(vec2f((1.-p.z/eye.z)*.5,0.)));
}

// Capture from the current seat. The backing rectangle is the projection
// plane only. Trace each relief toward the eye, including the alpha edge.
fn fillCabPixel(i:u32){
 if(i>=4194304u){return;}
 let job=seatJobs[i/64u];let j=job&255u;let b=berths[j];let cell=(job>>8u)*64u+i%64u;let addr=u32(b.spin.w)+cell;
 let dim=vec2u(b.spin.yz);if(cell>=dim.x*dim.y){return;}let grid=vec2u(cell%dim.x,cell/dim.x);
 let f=(vec2f(grid)+.5)/b.spin.yz;let basis=cabFrames[j];
 let localEye=-b.p.xyz*basis;
 if(b.tile.x== -3.){seatPixels[addr]=helmCast(localEye*(1.34/b.shape.x),(f-.5)*1.34,basis,u32(berths[255].p.w));return;}
 if(b.tile.x<0.){seatPixels[addr]=cabCast(localEye,(f-.5)*b.shape.xy,basis,-b.tile.x,u32(berths[255].p.w));return;}
 let dir=(localEye.xy-(f-.5)*b.shape.xy)/max(.16,localEye.z);
 let level=clamp(round(log2(max(1.,min(b.tile.z/b.spin.y,b.tile.w/b.spin.z)))),0.,3.);
 let amp=select(select(.014,.029,b.tile.x>=7168.),.005,b.tile.z<=100.||b.tile.x==2048.);
 var stampUV=vec2f();var dialUV=f-.5;var depthM=0.;
 for(var step=0;step<3;step++){
  dialUV=f-.5+dir*depthM/b.shape.xy;
  stampUV=(b.tile.xy+clamp((dialUV*vec2f(1.,-1.)+.5)*b.tile.zw,vec2f(1.),b.tile.zw-1.))/2048.;
  var height=.5;
  if(stampUV.x<1.){height=textureSampleLevel(cabStamp,nearestSampler,stampUV,level).r;}
  else if(stampUV.x>=3.){height=textureSampleLevel(dashDie,nearestSampler,(stampUV-vec2f(3.,0.))*vec2f(1.,2.),level).r;}
  else if(stampUV.x>=2.){height=textureSampleLevel(helmDie,nearestSampler,(stampUV-vec2f(2.,0.))*vec2f(1.333333,2.),level).r;}
  depthM=mix(depthM,amp*(height*2.-1.)*smoothstep(.0,.065,.5-max(abs(f.x-.5),abs(f.y-.5))),.62);
 }
 if(any(abs(dialUV)>.5)){seatPixels[addr]=SeatTexel(0u,0u,0u);return;}
 
 
 
 var t=textureSampleLevel(carriageSheet,nearestSampler,stampUV,level);
 let id=u32(berths[255].p.w);let mark=stampUV.x>1.;
 if(mark){t=textureSampleLevel(coachMark,nearestSampler,(stampUV-vec2f(1.,0.))*2.,level);}
 let bank=stampUV.x>=3.;let bankUV=(stampUV-vec2f(3.,0.))*vec2f(1.,2.);let helm=stampUV.x>=2.&&!bank;let huv=(stampUV-vec2f(2.,0.))*vec2f(1.333333,2.);
 if(helm){t=textureSampleLevel(helmInk,nearestSampler,huv,level);if(huv.x>.83334&&huv.y<.75){t=vec4f(t.rgb*select(vec3f(.27,.088,.015),vec3f(.28,1.,.66),b.p.w>1.5),t.a);}}
 if(bank){t=textureSampleLevel(dashInk,nearestSampler,bankUV,level);}
 if(t.a<.5){seatPixels[addr]=SeatTexel(0u,0u,0u);return;}
 if(!mark && stampUV.y>.402 && b.p.w<1.25){
  let coat=array<vec3f,4>(vec3f(.067,.41,.337),vec3f(.74,.198,.035),vec3f(.475,.061,.028),vec3f(.105,.27,.492))[id];
  let trim=array<vec3f,4>(vec3f(.9,.55,.17),vec3f(.94,.74,.49),vec3f(.91,.366,.157),vec3f(.61,.735,.82))[id];
  let gauge=b.tile.z==420.;let paper=gauge&&length(dialUV)<.34;
  let enamel=t.rgb;let lum=dot(t.rgb,vec3f(.24,.64,.12));
  let stained=mix(coat,trim,smoothstep(.04,.19,t.r-t.b));
  t=vec4f(mix(t.rgb,stained*(.032+lum*2.01),.68),t.a);
  if(paper){t=vec4f(enamel*1.42+coat*.02,t.a);}
 }
 var die=textureSampleLevel(cabStamp,nearestSampler,stampUV,level).rgb*2.-1.;
 if(mark){let local=fract(stampUV*vec2f(2.,8.));die=vec3f(.41,(local-.5)*.32);}
 if(helm){die=textureSampleLevel(helmDie,nearestSampler,huv,level).rgb*2.-1.;}
 if(bank){die=textureSampleLevel(dashDie,nearestSampler,bankUV,level).rgb*2.-1.;}

 let normal=normalize(basis*vec3f(die.yz*1.32,1.));
 let depthRatio=1.-depthM/max(.16,localEye.z);
 seatPixels[addr]=SeatTexel(pack4x8unorm(vec4f(sqrt(t.rgb),1.)),pack4x8unorm(vec4f(normal,die.x)*.5+.5),pack2x16unorm(vec2f(depthRatio*.5,length(dialUV))));
}
struct VertexOutput{at:vec3f,unit:vec2f,@interpolate(flat) row:u32,axisX:vec3f,axisY:vec3f,axisZ:vec3f}
fn vertex(v:VertexInput,k:Thing,run:u32)->VertexOutput{
 let b=berths[run];let f=quad(v.vertexIndex);let p=b.p.xyz+cabFrames[run]*vec3f((f-.5)*b.shape.xy,0.);
 if(camera.fov==0.||eye_bridge(camera.thing)<.5){return VertexOutput(camera.at,f,run,vec3f(),vec3f(),vec3f());}
 return VertexOutput(camera.at+rotate(p*.36,k),f,run,rotate(vec3f(1,0,0),k),rotate(vec3f(0,1,0),k),rotate(vec3f(0,0,1),k));
}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{discard;return vec4f();}
fn objectInk(c:VertexOutput)->vec4f{
 let b=berths[c.row];
 if(inspectingInk()){return spriteFrame(c.at,vec3f(c.unit-.5,frameWidth(c.at,.36*max(b.shape.x,b.shape.y))),select(0u,1u,b.tile.z<500.));}
 let grid=min(vec2u(c.unit*b.spin.yz),vec2u(b.spin.yz)-1u);
 let sampleAt=seatPixels[u32(b.spin.w)+grid.y*u32(b.spin.y)+grid.x];if(sampleAt.rgb==0u){discard;}
 let axes=mat3x3f(c.axisX,c.axisY,c.axisZ);let col=unpack4x8unorm(sampleAt.rgb);let t=col*col;
 let form=unpack4x8unorm(sampleAt.form)*2.-1.;let n=axes*form.xyz;let die=vec3f(form.w);
 let depthPair=unpack2x16unorm(sampleAt.range)*vec2f(2.,1.);let point=camera.at+(c.at-camera.at)*depthPair.x;
 let eyePos=berths[255].p.xyz;let h0=(point-camera.at)*axes/.36+vec3f(eyePos.xy,-eyePos.z);
 let gain=b.p.w*(.72+.28*smoothstep(.12,1.36,h0.y));let gauge=select(0.,1.,b.tile.z==420.);
 let dialUV=(vec2f(grid)+.5)/b.spin.yz-.5;
 let eyeRay=normalize(camera.at-point);let sun=sunDirection();
 // Intersect a solar ray with the two front lights, in metres in the cab.
 let h=h0;let d=sun*axes;
 let tx=(2.73-sign(d.x)*h.x)/max(.001,abs(d.x));
 let tz=select(100.,(2.01+h.z)/max(.001,-d.z),d.z<0.);
 let side=tx<tz;let hit=h+d*max(0.,min(tx,tz));
 let border= -cabPortEdge(hit.xy-vec2f(0.,1.46),u32(berths[255].p.w));
 let sunlit=select(1.,0.,side)*smoothstep(-.045,.05,border);
 let radial=depthPair.y;let glass=gauge*(1.-smoothstep(.341,.35,radial));
 let metal=smoothstep(.013,.19,t.r-t.b*.73)*(1.-glass);
 let r=reflect(-eyeRay,n);let ndv=saturate(dot(n,eyeRay));
 let occlusion=(.65+.35*smoothstep(-.4,.48,die.x))*(.52+.48*smoothstep(.04,.66,h.y))*(1.-.31*smoothstep(2.04,2.64,abs(h.x)));
 let skyMask=smoothstep(.32,1.72,h.y)*(1.-smoothstep(2.32,2.93,h.y));
 let fill=mix(vec3f(.37,.235,.145),vec3f(.39,.56,.74),.5+.5*n.y)*(.68+.72*skyMask);
 let beam=sunlit*sunColor();let incidence=saturate(dot(n,sun));
 // The worn metal, glass and relief already share the instrument atlas grid.
 let gold=mix(vec3f(.036),t.rgb*.63,metal);
 let reflected=smoothstep(.02,.19,r.y)*(1.-smoothstep(.47,.78,r.y));
 let glint=gold*(beam*pow(saturate(dot(r,sun)),31.)*2.3+vec3f(.46,.67,.95)*reflected*(.18+.47*skyMask));
 let varnish=glass*vec3f(.27,.54,.73)*(.016+.13*reflected+.19*inkPower3(1.-ndv))*(.45+.55*smoothstep(-.3,.29,dialUV.y));
 let lip=1.-smoothstep(.0,.053,abs(radial-.382));
 let bezel=gauge*(lip*.46+.37*(1.-smoothstep(.0,.029,abs(radial-.321))));
 let saddle=1.-.33*smoothstep(.19,.49,radial)*gauge;
 let frameShade=.69+.31*smoothstep(.05,.37,die.x+.16);
 let ink=t.rgb*saddle*frameShade*(fill*occlusion+beam*incidence*.68)*(1.-glass*.66)+glint+varnish+vec3f(.94,.49,.14)*bezel*(.19+.81*saturate(-dialUV.y*3.));
 let markings=glass*smoothstep(.063,.39,max(t.r,t.g));
 let rgb=mix(ink,t.rgb*vec3f(1.14,1.34,1.25),markings);
 return printDepth(mix(rgb,t.rgb,smoothstep(1.25,1.8,gain))*gain,point);
}`


;$run.rule=2;$module("carriage.js",$m,{"game":true});
