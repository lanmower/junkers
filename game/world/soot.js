import{havingAt as $havingAt,module as $module,on,time}from"../../spawn/core/world.mjs";import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{canvas}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./soot.js";$run.rule=3;const $s0=$site("soot.js",29,0);import {seatPages,seatCount} from "./carriage.js"
import {attachmentPasses} from "./mounts.js"

import {ironPasses} from "./detailYard.js"
import {stonePasses} from "./relief.js"
import {casts as coachPasses} from "./forge.js"
import {windCount} from "./straw.js"
import {patinaCount} from "./flora.js" 
export const schema='f32'
export const local=true


export const textures={
 thingsRGBZ:{format:'rgba16float',size:1},
 thingsZ:{format:'depth32float',size:1},
 reliefPlate:{format:'rgba8unorm',size:.5},
 cloudBank:{format:'rgba16float',size:1},
 amberShafts:{format:"rgba16float",size:1/6},
}

const steamField=new Float32Array(36),old=new Float32Array(steamField.length)
const lips=new Float32Array(17)
const idlePeriod=16/30
let then=-1,nextAir=-1,wasMoving=false,wasPuff=false,wasLifting=false
let liftTail=-1,driveTail=-1,puffTail=-1,lastPeriod=0
let airWrite=false,airCold=false
$run.rule=2;on('frame',()=>{
 let plume=null,rank=Infinity
 for(const rig of $havingAt($s0, 'drive','at')){
 const a=mainCamera?.at;if(!a)continue
 const d=(rig.drive.driver===me||rig.drive.passenger===me)?-1:Math.hypot(a.x-rig.at.x,a.z-rig.at.z)+(rig.drive.driver?0:40)
 if(d<rank){rank=d;plume=rig}
 }
 if(plume){const b=plume
  const vents=b.stackJets
  if(!vents?.[2]?.at)return
  const moving=Math.abs(b.drive.speed)>.001||Math.abs(b.drive.steer)>.001
  b.airFrames=(b.airFrames||0)+1
  
  const now=time.now,d=b.drive
  const puff=!moving&&((d.sputterAt>0&&now-d.sputterAt<2)||(d.parked&&now-d.exitAt<2)||(d.ignited&&now-d.fired<2)||(d.impactAt>0&&now-d.impactAt<2))
  
  
  
  const lifting=d.rising&&!d.parked&&now-d.boardAt<1.08
  
  
  if(now<then-.0001){liftTail=driveTail=puffTail=-1;wasMoving=wasLifting=wasPuff=false}
  const hold=b.hydraulics?.smokeCoast?.value??.8
  if(wasLifting&&!lifting)liftTail=now+hold
  if(wasMoving&&!moving)driveTail=now+hold
  if(wasPuff&&!puff)puffTail=now+hold
  const period=lifting||now<liftTail||moving||now<driveTail?2/30:puff||now<puffTail?idlePeriod/2:idlePeriod
  b.smokePeriod=period
  wasMoving=moving;wasPuff=puff;wasLifting=lifting
  const cold=!d.driver&&!d.parked||d.parked&&now-d.exitAt>=4
  airCold=!!cold
  if(cold&&b.airAsleep&&steamField[11]===0&&then>=0)return
  if(b.airAsleep){nextAir=-1;then=-1}
  b.airAsleep=cold
  if(cold)nextAir=-1
  if(period!==lastPeriod||nextAir<0||now<then-.0001){nextAir=now;lastPeriod=period}
  if(now+.0001<nextAir)return
  const t=now-nextAir>=period?now:nextAir
  nextAir=t+period
  const dt=cold||then<0||t<=then?.1:Math.min(period>.4?.54:.4,t-then);then=t
  if(dt<=0)return
  
  for(let j=0;j<2;j++){
   const v=vents[j],a=v.axis||[0,1,0]
   lips.set([v.at.x,v.at.y,v.at.z,d.model===0?.184:d.model===3?.15:.133,a[0],a[1],a[2],Math.min(4,v.jet.smoke*.83)],8*j)
  }
  lips[16]=b.hydraulics?.smokeTaper?.value??1.36
  gpu.writeBuffer(lips)
  old.set(steamField)
  const x0=(vents[0].at.x+vents[1].at.x)*.5-8,y0=vents[0].at.y-1.2,z0=(vents[0].at.z+vents[1].at.z)*.5-8
  steamField[0]=x0;steamField[1]=y0;steamField[2]=z0;steamField[3]=t%3600
  const dx=(x0-old[0])*2.5,dy=(y0-old[1])*2.5,dz=(z0-old[2])*2.5
  
  const weather= (i,k)=>{const v=Math.sin(i*73.21+k*37.47)*43758.5453;return v-Math.floor(v)}
  const clock=t*.29+.14*Math.sin(t*.87),slot=Math.floor(clock),f=clock-slot
  const blend=f*f*(3-2*f),angle=weather(slot,1)*Math.PI*2,delta=weather(slot+1,1)*Math.PI*2-angle
  const heading=angle+blend*Math.atan2(Math.sin(delta),Math.cos(delta))
  const peak=(f-.29-.42*weather(slot,2))/(.105+.17*weather(slot,3))
  const gust=Math.exp(-peak*peak)*(.55+1.46*weather(slot,4))
  const breeze=.28+.85*((1-blend)*weather(slot,5)+blend*weather(slot+1,5))+gust
  const speed=(b.hydraulics?.smokeWind?.value??1)*breeze
  const drift=5*speed*Math.cos(heading),cross=5*speed*Math.sin(heading)
  b.windAngle=heading;b.windSpeed=speed
  const curl=b.hydraulics?.turbulence?.value??1.75
  steamField.set([dx,dy,dz,dt,drift,cross,curl,cold?0:Math.exp(-dt*1.95)],4)
  for(let j=0;j<3;j++){
   const e=vents[j],v=e.jet
   steamField.set([(e.at.x-x0)*2.5,(e.at.y-y0)*2.5,(e.at.z-z0)*2.5,(.32+v.out*.042-(lifting?.098*Math.min(1,Math.max(0,(1.08-now+d.boardAt)*3)):0))*(d.model===2&&j<2?1.14:1),v.push.x,v.push.z,v.smoke*(d.model===2&&j<2?1.22:1),j===2?(d.model===2?1:0):t],12+8*j)
  }
  airWrite=true;gpu.writeBuffer(steamField)
  b.airSteps=(b.airSteps||0)+1
 }
})
const beat=new Uint32Array([1]);let skyTick=-1;$run.rule=3;
on('frame',()=>{
 const tick=mainCamera?.at?.space===1?Math.floor((time.now+.0001)/idlePeriod):-1
 const draw=tick>=0&&tick!==skyTick?1:0
 if(draw)mainCamera.cloudTick=tick
 skyTick=tick
 if(beat[0]!==draw){beat[0]=draw;gpu.writeBuffer(beat)}
})
export const buffers={sootSun:()=>112*112*8+16,shaftSteps:()=>36*16,skyAngles:()=>1656*8,skyBeat:beat,vapourStamp:()=>1536*120*4,stackLips:lips,steamParams:steamField,steamNext:()=>57600*4,steamGrid:()=>(57604+900)*4,steamCells:()=>512*320*32}
let growFrames=4
on('gpu',()=>{growFrames=4})
export const grovePass={label:'Cache shared surface frames',shader:'growAxes',count:()=>growFrames>0?(growFrames--,1846):0}
let washWarm=2
on('gpu',()=>{washWarm=2})
export const passes=[grovePass,...attachmentPasses,{label:'Bake wash and strata curves',shader:'washTable',count:()=>washWarm>0?(washWarm--,16385):0},{label:"Stamp fresh copper",shader:"stampPatina",count:()=>patinaCount()},{label:'Meadow wind and shadow orientation',shader:'bendMeadow',count:()=>windCount()},...ironPasses,...stonePasses,...coachPasses,
 {label:"Weld changed joint views",shader:"cacheLinkCorners",count:()=>mainCamera?.eye?.bridge?0:4096},
 {label:"Publish joint views",shader:"commitLinkCorners",count:64},
 {label:'Prepare pilot shadows',shader:'sandReceivers',count:()=>mainCamera?.at?.space===2?0:65},
 {label:"Hold sun silhouette",shader:"holdPilot",count:()=>mainCamera?.eye?.onFoot&&mainCamera.at.space===1?24336:0},
 {label:'Light market and wheel prints',shader:'shadeMillRows',count:()=>mainCamera?.at?.space===2?256*512:0},
 {label:"Resolve scene branches",shader:"resolveBranches",count:()=>mainCamera?.at?.space===2?146:mainCamera?.eye?.bridge?336:81},
 {label:'Weld near mirror lift depth',shader:'seatLiftGrid',count:()=>mainCamera?.at?.space===1?81*64:0},
 {label:"Expand changed cab plates",shader:"spreadSeats",count:seatPages},
 {label:"Seat perspective sprites",shader:"seatCapture",count:seatCount},
 {label:'Wind and stack pressure',shader:'steamAdvect',count:()=>airWrite?57600:1},
 {label:'Hold stepped steam',shader:'steamCommit',count:()=>airWrite?57604:1},
 {label:'Steam occupancy',shader:'steamBlocks',count:()=>airWrite?900:0},
 {label:'Stack smoke solar extinction',shader:'castPlume',count:()=>{if(!airWrite)return 0;airWrite=false;return 12544}},
 {label:'Live steam projection',shader:'stampSteam',count:()=>{if(airCold||mainCamera?.at?.space===2)return 0;const x=canvas.width,y=canvas.height,pitch=Math.max(3,Math.ceil(Math.sqrt(x*y/161000)));return Math.min(512*320,Math.ceil(x/pitch)*Math.ceil(y/pitch))}},
 {label:'Idle smoke cadence cumulus',shader:'printVapour',count:()=>beat[0]?1536*120:0},
 {label:'Sky over the plain',shader:'plainSky',target:'cloudBank'},
 {label:'Savannah full detail',shader:'objectInk',target:['thingsRGBZ','thingsZ'],pipeline:{cullMode:'none',depthWriteEnabled:true}},
 {label:'Valve vapour',shader:'reliefInk',target:'reliefPlate',pipeline:{cullMode:'none'}},
 {label:'Acacia and steam sun shafts',shader:'shaftPlate',target:'amberShafts'},
]
export const shader=`
fn projectRods(i:u32){lineTransform(i);}
fn captureRods(i:u32){lineCapture(i);}
fn packRods(i:u32){linePack(i);}
fn publishRods(i:u32){linePublish(i);}
fn stampPatina(i:u32){freshPatina(i);}
fn bendMeadow(i:u32){freshWind(i);}
var<storage,read_write> shaftSteps:array<vec4f>;
fn growAxes(i:u32){
 if(i<36u){let f=(f32(i)+.5)/36.;shaftSteps[i]=vec4f(.03+.87*f,.48+f,.034+.026*(1.-f),0.);}
 if(i>=1846u){return;}
 if(i<1656u){let a=select((f32(i)+.5)/1536.*6.2831853,(f32(i)-1535.5)/224.,i>=1536u);skyAngles[i]=vec2f(sin(a),cos(a));}
 if(i>=1834u){
  let j=f32(i-1834u);let angle=j*2.399963;
  groveAxes[i]=mat3x3f(vec3f(cos(angle),sin(angle),.06+.19*fract(j*.618+.18)),vec3f(.22+.38*fract(.36+j*.415),.24+.33*fract(.21+j*.618),0.),vec3f());return;
 }
 if(i>=1665u){
  let b=i-1665u;let uv=vec2f(vec2u(b%13u,b/13u))-6.;
  let y=6.-abs(uv.x)-abs(uv.y);let xz=select(uv,(6.-abs(uv.yx))*sign(uv),y<0.);
  let f=normalize(vec3f(xz.x,y,xz.y));let u=normalize(select(vec3f(f.z,0.,-f.x),vec3f(1,0,0),abs(f.y)>.9999));
  groveAxes[i]=mat3x3f(u,cross(f,u),f);return;
 }
 if(i>=1473u){
  let t=i-1473u;let a=f32(t%24u)*6.2831853/24.;let e=(f32(t/24u)/7.-.5)*3.14159265;
  let axis=vec3f(sin(a)*cos(e),sin(e),cos(a)*cos(e));let right=vec3f(cos(a),0.,-sin(a));
  groveAxes[i]=mat3x3f(right,cross(axis,right),axis);return;
 }
 let view=select(i,i+640u,i>=384u);
 let a=f32(view%32u)*.19634954;let e=(f32(view/32u)/11.-.5)*3.14159265;
 var axis=vec3f(sin(a)*cos(e),sin(e),cos(a)*cos(e));var right=vec3f(cos(a),0.,-sin(a));
 if(view>=1024u){let k=view-1024u;let q=vec2f(f32(k%33u),f32(k/33u))-16.;let y=16.-abs(q.x)-abs(q.y);let xz=select(q,sign(q)*(16.-abs(q.yx)),y<0.);axis=normalize(vec3f(xz.x,y,xz.y));right=normalize(select(vec3f(axis.z,0.,-axis.x),vec3f(1,0,0),abs(axis.y)>.9999));}
 groveAxes[i]=mat3x3f(right,cross(right,axis),axis);
}
fn computeWalkerSun(i:u32){projectLinkSun(i);}
fn cacheLinkCorners(i:u32){weldParts(i);}
fn commitLinkCorners(i:u32){publishWeld(i);}
fn seatLiftGrid(i:u32){liftCorners(i);}
fn spreadSeats(i:u32){expandSeatPages(i);}
fn seatCapture(i:u32){fillCabPixel(i);}
fn shadeMillRows(i:u32){lampPlate(i);}
fn washTable(i:u32){stampWash(i);}
fn sandReceivers(i:u32){prepSand(i);}
fn holdPilot(i:u32){cacheSelfShadow(i);}
fn resolveBranches(i:u32){
 if(camera.space==2){solveLoft(i);return;}
 if(i<81u){solveLift(i);}else if(eye_bridge(camera.thing)>.5){solveBerth(i-81u);}
}

// Positive depths leave red's sign free for the actual visibility bit.
// Negative depths belong to the motion shutter and keep all three signs.
// Normal atlas adapters decode in the sprite basis; every opaque print uses
// this common frame, material lighting and RGBZ resolve. Never flip backfaces
// toward the camera: the held view is independent of the lighting frame.
// Inspection uses the original held basis and the original depth pass.
// One quad per sheet; a transparent centre exposes the plates behind it.
fn inspectingInk()->bool{return eye_wire(mainCamera.thing)>.5&&camera.fov>0.;}
fn frameCorner(i:u32)->vec2f{return array<vec2f,6>(vec2f(-.5),vec2f(.5,-.5),vec2f(.5),vec2f(-.5),vec2f(.5),vec2f(-.5,.5))[i%6u];}
fn frameWidth(center:vec3f,size:f32)->f32{
 return clamp(4.7*max(.05,dot(center-camera.at,camera.forward))*tan(.5*camera.fov)/max(1.,size*camera.resolution.y),.0004,.135);
}
fn spriteFrame(at:vec3f,edge:vec3f,tintId:u32)->vec4f{
 let p=.5-abs(edge.xy);
 let d=min(p.x,p.y)/min(.064,max(edge.z,.0004));
 if(d>1.32){discard;}
 let color=array<vec3f,5>(vec3f(.05,2.8,3.4),vec3f(4.,1.37,.12),vec3f(.21,2.6,.73),vec3f(2.65,.52,2.88),vec3f(.62,1.23,3.9))[tintId];
 let corner=max(p.x,p.y)<min(.084,max(.03,edge.z*1.44));
 let rgb=select(select(vec3f(.007,.012,.024),color,d<.8),vec3f(3.4,3.7,3.8),corner);
 return vec4f(rgb,distance(camera.at,at));
}
fn printNormal(raw:vec3f)->vec3f{
 return raw*inverseSqrt(max(1.e-8,dot(raw,raw)));
}
fn printLighting(surface:Lit)->vec3f{
 return lit(surface).rgb;
}
fn printDepth(rgb:vec3f,p:vec3f)->vec4f{
 return shadePrint(vec4f(rgb,distance(camera.at,p)));
}
fn shadePrint(ink:vec4f)->vec4f{
 if(ink.a<=0.){return ink;}
 let blocked=printBlocked();
 return vec4f(select(abs(ink.r),-max(.00001,abs(ink.r)),blocked),ink.gba);
}
struct SteamCell { ink:vec4f, span:vec4f }
var<storage,read_write> steamCells:array<SteamCell>;
var<storage,read_write> steamGrid:array<f32>;
var<storage,read_write> steamNext:array<f32>;
var<storage,read> stackLips:array<f32>;
var<storage,read> steamParams:array<f32>;
struct SmokeShadow { center:vec4f, rays:array<vec2f> }
var<storage,read_write> sootSun:SmokeShadow;
fn plumeBasis(s:vec3f)->mat3x3f{
 let u=normalize(cross(s,vec3f(0.,1.,0.)));
 return mat3x3f(u,cross(s,u),s);
}
fn castPlume(i:u32){
 if(i>=12544u){return;}
 let sun=normalize(lightNow.toSun);let base=vec3f(steamGrid[0],steamGrid[1],steamGrid[2]);
 let center=base+vec3f(7.8,7.,7.8);
 let activeSmoke=steamParams[11]>0.&&sun.y>.05;
 if(i==0u){sootSun.center=vec4f(center,select(0.,1.,activeSmoke));}
 if(!activeSmoke){return;}
 let plane=(vec2f(vec2u(i%112u,i/112u))-55.5)*.25;
 let rel=center-base+plumeBasis(sun)*vec3f(plane,0.);
 let a=-rel/sun;let b=(vec3f(15.58,13.98,15.58)-rel)/sun;
 let lo=min(a,b);let hi=max(a,b);let end=min(hi.x,min(hi.y,hi.z));
 var sum=0.;var moment=0.;
 for(var d=max(lo.x,max(lo.y,lo.z))+.14;d<end;d+=.28){
  let q=rel+d*sun;let p=q*2.5;let cell=vec3u(p*.25);
  if(p.y>=8.5&&steamGrid[57604u+cell.x+10u*cell.z+100u*cell.y]<.00025){continue;}
  let edge=min(p,vec3f(39.,35.,39.)-p);
  var rho=swell(p)*smoothstep(0.,6.,min(edge.x,min(35.-p.y,edge.z)));
  if(p.y<8.5){rho=max(throat(base+q,0u,rho),throat(base+q,8u,rho));}
  sum+=rho;moment+=rho*d;
 }
 sootSun.rays[i]=vec2f(.84*(1.-exp(-sum*.86)),moment/max(sum,.0001));
}
fn plumeLight(at:vec3f)->f32{
 let h=sootSun.center;
 if(h.w==0.||camera.space!=1u){return 1.;}
 let q=(at-h.xyz)*plumeBasis(normalize(lightNow.toSun));let uv=q.xy*4.+55.5;
 if(any(uv<vec2f())||any(uv>=vec2f(111.))){return 1.;}
 let j=u32(uv.x)+112u*u32(uv.y);let f=fract(uv);
 let ray=mix(mix(sootSun.rays[j],sootSun.rays[j+1u],f.x),mix(sootSun.rays[j+112u],sootSun.rays[j+113u],f.x),f.y);
 return 1.-ray.x*smoothstep(-.55,1.1,ray.y-q.z);
}
fn steamAdvect(i:u32){
 if(i>=57600u||steamParams[3]==steamGrid[3]){return;}
 let p=vec3f(f32(i%40u),f32(i/1600u),f32((i/40u)%40u));
 let t=steamParams[19];let dt=steamParams[7];let lift=min(1.,.42+.055*p.y);let eddy=steamParams[10]*lift;
 let row=sin(p.y*.46-t*3.1);let wx=sin(p.x*.59+t*1.6);let wz=sin(p.z*.59+t*1.6);
 let flow=vec3f(steamParams[8]*lift+eddy*(2.5*row+2.*wz)+(p.x-22.)*.26,9.+eddy*(2.*wz-2.*wx)+min(10.,steamGrid[i+4u]*3.),steamParams[9]*lift+eddy*(2.8*wx-1.8*row)+(p.z-20.)*.26);
 let fromCell=p+vec3f(steamParams[4],steamParams[5],steamParams[6])-dt*flow;
 var density=0.;if(all(fromCell>=vec3f(0.))&&all(fromCell<vec3f(39,35,39))){density=fogValue(fromCell)*steamParams[11];}
 if(p.y<10.&&all(p.xz>=vec2f(12.))&&all(p.xz<vec2f(29.))){
  for(var j=12u;j<28u;j+=8u){
   let h=p.y-steamParams[j+1u];let r=steamParams[j+3u];
   let offset=p.xz-vec2f(steamParams[j],steamParams[j+2u])-vec2f(steamParams[j+4u],steamParams[j+5u])*h*.24;
   let f=max(0.,1.-(dot(offset,offset)+.38*(h-1.)*(h-1.))/(25.*r*r));
   density=min(7.,density+smoothstep(.45,1.8,h)*f*f*steamParams[j+6u]*dt*2.2);
  }
 }
 steamNext[i]=density;
}
fn steamCommit(i:u32){if(i<4u){steamGrid[i]=steamParams[i];}else if(i<57604u){steamGrid[i]=steamNext[i-4u];}}
fn fogValue(p:vec3f)->f32{
 let q=vec3u(p);let i=4u+q.x+40u*q.z+1600u*q.y;
 let f=fract(p);
 let a=mix(mix(steamGrid[i],steamGrid[i+1u],f.x),mix(steamGrid[i+40u],steamGrid[i+41u],f.x),f.z);
 let j=i+1600u;
 let b=mix(mix(steamGrid[j],steamGrid[j+1u],f.x),mix(steamGrid[j+40u],steamGrid[j+41u],f.x),f.z);
 return mix(a,b,f.y);
}
fn steamStep(res:vec2f)->f32{return max(3.,ceil(sqrt(res.x*res.y/161000.)));}
fn ashGrain(q:vec3f)->f32{
 let i=vec3i(floor(q));let f=smoothstep(vec3f(0.),vec3f(1.),fract(q));
 let base=u32(i.x)*3191u+u32(i.y)*4877u+u32(i.z)*7717u;
 let a=hash(base,1789u).x;let b=hash(base+3191u,1789u).x;
 let c=hash(base+4877u,1789u).x;let d=hash(base+8068u,1789u).x;
 let e=hash(base+7717u,1789u).x;let g=hash(base+10908u,1789u).x;
 let h=hash(base+12594u,1789u).x;let j=hash(base+15785u,1789u).x;
 return mix(mix(mix(a,b,f.x),mix(c,d,f.x),f.y),mix(mix(e,g,f.x),mix(h,j,f.x),f.y),f.z);
}
fn swell(p:vec3f)->f32{
 let q=clamp(p,vec3f(.01),vec3f(38.98,34.98,38.98));
 let rise=q.y+steamGrid[1]*2.5-steamGrid[3]*9.6;
 let v=vec3f(q.x,rise,q.z);
 let curl=sin(v.yzx*1.06+sin(v.zxy*.91))+cos(v.zxy*1.38+v.xyz*.63);
 let shape=sin(v.y*1.53+.85*curl.x+.32*q.x)+.68*cos(v.x*1.81+.85*curl.z)+.55*sin(v.z*2.17+.77*curl.y);
 let warp=.36*curl+.12*sin(v.xyz*3.3+curl.zxy);
 return fogValue(clamp(q+warp,vec3f(.01),vec3f(38.98,34.98,38.98)))*(.99+.41*shape);

}
// Sub-cell pressure jet, confined to the actual lip at the exit plane.
// Only the first metre is constrained; free smoke retains its own drift.
fn throat(world:vec3f,j:u32,cloud:f32)->f32{
 let rel=world-vec3f(stackLips[j],stackLips[j+1u],stackLips[j+2u]);
 let up=vec3f(stackLips[j+4u],stackLips[j+5u],stackLips[j+6u]);
 let h=dot(up,rel);
 if(h< -0.045){return 0.;}
 let free=smoothstep(.08,stackLips[16],h);
 let axis=rel-h*up;
 let lip=stackLips[j+3u];
 let radius=lip+h*(.114+.098*h);
 let core=1.-smoothstep(.12*radius*radius,radius*radius,dot(axis,axis));
 // Dilute the jet as its cross-section expands; let the simulated curls
 // break its silhouette before it can form a solid flared cone.
 let jet=stackLips[j+7u]*lip*lip/(radius*radius);
 return mix(core*max(jet,cloud),cloud,free*(1.38-.38*free));
}
// A four-cell block plus a one-cell negative and two-cell positive halo
// covers all 8 trilinear taps after the maximum .84 voxel curl displacement.
fn steamBlocks(i:u32){
 if(i>=900u){return;}
 let a=vec3i(i%10u,i/100u,i/10u%10u)*4;
 let lo=max(a-1,vec3i());let hi=min(a+5,vec3i(39,35,39));
 var peak=0.;
 for(var y=lo.y;y<=hi.y;y++){
  for(var z=lo.z;z<=hi.z;z++){
   let row=4+y*1600+z*40;
   for(var x=lo.x;x<=hi.x;x++){peak=max(peak,steamGrid[row+x]);}
  }
 }
 steamGrid[57604u+i]=peak;
}
fn stampSteam(i:u32){
 if(mainCamera.space!=1u){return;}
 let res=mainCamera.display;let pitch=steamStep(res);let cols=u32(ceil(res.x/pitch));
 let uv=min(vec2f(f32(i%cols),f32(i/cols))*pitch+.5*pitch,res-.5)/res;
 let lens=(uv-.5)*vec2f(2.*res.x/res.y,-2.)*tan(.5*mainCamera.fov);
 let ray=normalize(mainCamera.forward+mainCamera.right*lens.x+mainCamera.up*lens.y);
 let origin=mainCamera.at-vec3f(steamGrid[0],steamGrid[1],steamGrid[2]);
 let a=-origin/ray;let b=(vec3f(15.58,13.98,15.58)-origin)/ray;
 let l=min(a,b);let h=max(a,b);
 var d=max(.95,max(l.x,max(l.y,l.z)))+.066;let end=min(h.x,min(h.y,h.z));
 let sun=normalize(lightNow.toSun);
 let skyNormal=normalize(vec3f(0.,1.,0.)+.59*sun);
 let day=smoothstep(-.06,.22,sun.y);
 var sum=0.;var moment=0.;var shade=0.;var faceWeight=0.;
 for(var k=0;k<92&&d<end&&sum<.99;k++){
  let p=(origin+ray*d)*2.5;let edge=min(p,vec3f(39.,35.,39.)-p);var rho=0.;
  let cell=vec3u(p*.25);
  // A curl amplifies by at most 1.905; still evaluate the separate jet below.
  if(p.y<8.5||steamGrid[57604u+cell.x+10u*cell.z+100u*cell.y]>.00025){
   rho=swell(p)*smoothstep(0.,6.,min(edge.x,min(35.-p.y,edge.z)));
  }
  if(p.y<8.5){
   let world=mainCamera.at+ray*d;
   let mid=.5*(vec3f(stackLips[0],stackLips[1],stackLips[2])+vec3f(stackLips[8],stackLips[9],stackLips[10]));
   let side=vec3f(stackLips[0],stackLips[1],stackLips[2])-mid;
   rho=throat(world,select(8u,0u,dot(world-mid,side)>0.),rho);
  }
  if(rho>.0005){
   let w=(1.-sum)*(1.-exp(-rho*.31))*smoothstep(.95,4.05,d);
   var column=.24*rho;
   for(var j=0;j<7;j++){
    let tap=p+sun*(.83+1.28*f32(j));
    if(any(tap<vec3f(0.))||any(tap>vec3f(38.9,34.9,38.9))){break;}
    column+=.6*fogValue(tap);
   }
   let dx=vec3f(.48,0.,0.);let dy=dx.yxz;let dz=dx.zyx;
   let grad=vec3f(swell(p-dx)-swell(p+dx),swell(p-dy)-swell(p+dy),swell(p-dz)-swell(p+dz));
   let n=normalize(grad-.013*ray);
   let sunlit=sunReach(mainCamera.at+ray*d)*day;
   let facing=dot(n,skyNormal);
   let value=facing+.19*dot(n,sun)-.17*saturate(column*.65)-.57*(1.-sunlit);
   let fw=w*exp(-sum*10.);
   shade+=fw*value;faceWeight+=fw;
   sum+=w;moment+=w*d;
  }
  d+=select(.28,.105,p.y>1.7&&p.y<4.65&&abs(p.x-20.)<6.&&abs(p.z-20.)<6.);
 }
 let center=moment/max(.0001,sum);
 var grain=.5;
 if(sum>.026 && sum<.09){
  let q=(origin+ray*center)*2.5-vec3f(0.,steamGrid[3]*9.6,0.);
  grain=.58*ashGrain(q*2.9)+.42*ashGrain(q*7.3);
 }
 steamCells[i]=SteamCell(vec4f(shade/max(faceWeight,.00001),grain,0.,sum),vec4f(center-.72,center+.72,1.,0.));
}
fn plainSky(p:Pixel)->vec4f{
 if(mainCamera.space==2u){return vec4f(.012,.009,.016,1.);}
 let q=(p.uv-.5)*vec2f(2.,-2.);
 let aspect=mainCamera.resolution.x/mainCamera.resolution.y;
 let ray=normalize(mainCamera.forward+tan(.5*mainCamera.fov)*(q.x*aspect*mainCamera.right+q.y*mainCamera.up));
 return vec4f(skyPrint(ray,ray),1.);
}
fn shutterInk(q:vec2i,end:vec2i,base:vec4f)->vec4f{
 if(base.a>=0.){return vec4f(abs(base.rgb),base.a);}
 let axis=select(0u,1u,base.r<0.)+select(0u,2u,base.g<0.);
 let stride=array<vec2f,4>(vec2f(1,0),vec2f(.70710678),vec2f(0,1),vec2f(-.70710678,.70710678))[axis]*select(1.35,2.75,base.b<0.)*vec2f(end+1)/mainCamera.display;
 var sum=abs(base.rgb)*4.;var weights=4.;
 for(var j=-3;j<=3;j++){
  if(j==0){continue;}
  let pixel=clamp(q+vec2i(round(f32(j)*stride)),vec2i(0),end);
  let t=textureLoad(thingsRGBZ,pixel,0);
  if(t.a>0.&&t.a< -base.a-.12){continue;}
  let weight=f32(4-abs(j))*select(.38,1.,t.a<0.);
  var rgb=abs(t.rgb);
  if(t.a==0.){rgb=textureLoad(cloudBank,pixel,0).rgb;}
  sum+=weight*rgb;weights+=weight;
 }
 return vec4f(sum/weights,-base.a);
}
// A single projected puff sample per mosaic tile. Do not snap the scene depth.
fn steamTile(uv:vec2f)->SteamCell{
 let res=mainCamera.display;let pitch=steamStep(res);
 let cell=vec2u(uv*res/pitch);
 return steamCells[min(163839u,cell.x+cell.y*u32(ceil(res.x/pitch)))];
}
fn post(c:vec3f,uv:vec2f)->vec3f{
 let end=vec2i(textureDimensions(thingsRGBZ))-1;
 var q=min(vec2i(uv*vec2f(end+1)),end);var raw=textureLoad(thingsRGBZ,q,0);
 var sampleUV=uv;
 if(mainCamera.space==1u&&raw.a>68.){
  let ray=mainCamera.forward+tan(.5*mainCamera.fov)*((1.-2.*uv.y)*mainCamera.up+(2.*uv.x-1.)*(mainCamera.display.x/mainCamera.display.y)*mainCamera.right);
  let layer=smoothstep(68.,135.,raw.a)*(1.-smoothstep(.025,.17,ray.y))*smoothstep(-.38,-.11,ray.y);
  if(layer>.025){
   let t=mainCamera.time;let w=uv.x*49.+t*.78;let h=uv.y*392.+t*4.3;
   let gust=sin(h*.31+sin(w*.45+t))*sin(w*.29-t*.61);
   let wave=sin(h+2.*sin(w+t*.51)+gust*3.)+.63*sin(h*1.63-w*.72+t)+gust;
   let off=vec2f(.46*gust,wave)*layer*.0026;
   let nearQ=clamp(vec2i((uv+off)*vec2f(end+1)),vec2i(),end);
   let bent=textureLoad(thingsRGBZ,nearQ,0);
   if(bent.a>68.&&abs(bent.a-raw.a)<max(2.,raw.a*.065)&&bent.b*raw.b>0.){raw=vec4f(mix(raw.rgb,bent.rgb,.56),raw.a);sampleUV=uv+off*.48;}
  }
 }
 var tile=shutterInk(q,end,raw);
 // Use the smoke footprint on tagged ground only. Keep actual receiver
 // depth and never bring a foreground object into a terrain square.
 if(mainCamera.space==1u&&raw.a>0.&&raw.b<0.){
  let pitch=steamStep(mainCamera.display);
  let centre=(floor(sampleUV*mainCamera.display/pitch)+.5)*pitch/mainCamera.display;
  let ground=textureLoad(thingsRGBZ,min(vec2i(centre*vec2f(end+1)),end),0);
  if(raw.a<68.&&ground.a>0.&&ground.b<0.&&abs(ground.a-raw.a)<max(.38,.13*raw.a)){
   tile=vec4f(abs(ground.rgb),raw.a);
  }
 }
 if(raw.a==0.){tile=vec4f(textureLoad(cloudBank,q,0).rgb,60000.);}
 let exposure=eyeOpen_();
 if(mainCamera.space==2u){
  // Thin mineral haze separates galleries from the inspection pit. Shade
  let mist=smoothstep(4.,26.,tile.a)*.37;
  return looked(mix(max(tile.rgb,vec3f()),vec3f(.037,.045,.066),mist)*exposure);
 }
 let spray=textureSampleLevel(reliefPlate,linearSampler,uv,0.);
 let rgb=mix(looked(max(tile.rgb,vec3f())*exposure),spray.rgb,spray.a);
 let d=abs(raw.a);
 let shaft=textureSampleLevel(amberShafts,linearSampler,uv*mainCamera.display/(6.*vec2f(textureDimensions(amberShafts))),0.).rgb*select(smoothstep(1.8,8.,d),1.,d==0.);
 if(steamParams[11]<=0.){return rgb+shaft;}
 let plume=steamTile(uv);
 let visibility=plume.span.z;
 if(plume.ink.a<=.001){return rgb+shaft;}
 let density=plume.ink.a;
 let tone=plume.ink.r;
 let ash=select(vec3f(.101,.091,.126),vec3f(.19,.178,.222),tone>-.46);
 let coal=select(select(vec3f(.009,.008,.013),vec3f(.031,.028,.037),tone>-.46),vec3f(.112,.102,.119),tone>.275);
 let sootColor=select(select(ash,vec3f(.381,.347,.429),tone>.275),coal,steamParams[35]>.5);
 let filament=clamp(plume.ink.g,0.,1.);
 let edge=.048+.017*filament;let strength=smoothstep(edge-.012,edge+.012,density)*smoothstep(.95,3.7,plume.span.y);
 let first=smoothstep(plume.span.x,plume.span.y,tile.a);
 let block=first*smoothstep(.95,3.7,plume.span.y)*smoothstep(.05,.23,density);
 return mix(rgb,sootColor,strength*visibility*first)+shaft*(1.-.94*block);
}
// Integrate the open sky along a spoke towards the projected sun. Read
// from the same full-res depth as the sprites; fixed stations, no temporal grain.
// Use the same projected volume, depth and noise threshold as the printed puffs.
fn shaftGap(q:vec2f,dims:vec2f,res:vec2f,pitch:f32)->f32{
 if(textureLoad(thingsRGBZ,vec2i(q*dims),0).a!=0.){return 0.;}
 if(steamParams[11]<=0.){return 1.;}
 let cell=vec2u(q*res/pitch);
 let plume=steamCells[min(163839u,cell.x+cell.y*u32(ceil(res.x/pitch)))];
 let edge=.048+.017*saturate(plume.ink.g);
 let veil=smoothstep(.95,3.7,plume.span.y)*smoothstep(.42*edge,1.65*edge,plume.ink.a);
 return 1.-veil;
}
fn shaftPlate(p:Pixel)->vec4f{
 let res=mainCamera.display;
 let uv=(vec2f(p.px)*6.+3.)/res;
 let sun=normalize(lightNow.toSun);let front=dot(sun,mainCamera.forward);
 if(front<.43||mainCamera.space==2u){return vec4f();}
 let stretch=vec2f(res.x/res.y,-1.);
 let origin=.5+vec2f(dot(sun,mainCamera.right),dot(sun,mainCamera.up))/(2.*front*tan(.5*mainCamera.fov)*stretch);
 let delta=origin-uv;let r=length(delta*stretch);
 let fall=(1.-smoothstep(.19,.71,r))*smoothstep(.028,.145,r)*smoothstep(.43,.86,front);
 if(fall<.001){return vec4f();}
 let dims=vec2f(textureDimensions(thingsRGBZ));
 let tangent=vec2f(-delta.y*stretch.y,delta.x*stretch.x)/max(.001,r)/stretch;
 let pitch=steamStep(res);
 var light=0.;var weight=0.;var contrast=0.;
 for(var j=0;j<36;j++){
   let kernel=shaftSteps[j];let q=uv+delta*kernel.x;
   if(any(q<vec2f(0.))||any(q>=vec2f(1.))){break;}
   let w=kernel.y;let gap=shaftGap(q,dims,res,pitch);
   let off=tangent*kernel.z;
   let a=shaftGap(clamp(q+off,vec2f(0.),vec2f(.9999)),dims,res,pitch);
   let b=shaftGap(clamp(q-off,vec2f(0.),vec2f(.9999)),dims,res,pitch);
   light+=gap*w;weight+=w;contrast+=w*(gap-.5*(a+b));
 }
 let open=light/max(weight,1.);let beam=max(0.,contrast/max(weight,1.));
 let power=fall*(.065*open*open+.68*beam);
 return vec4f(vec3f(1.,.675,.27)*power,1.);
}
`

;$run.rule=2;$module("soot.js",$m,{"game":true});
