import{module as $module,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{adds as $adds,law as $law,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./footing.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {bumper} from "./contact.js"
import {houseSweep} from "./houseStop.js"
import {types as frames} from "./chassis.js"
import {gather} from "./legwork.js"
export const forwardCap=52/3.6
import {height as groundHeight} from "./land/land.js"


const probes=new Float64Array(4*256)
function height(space,x,z){
 const i=((Math.imul(Math.floor(97*x),127)^Math.imul(Math.floor(97*z),173))&255)*4
 const stamp=time.now+1
 if(probes[i]===stamp&&probes[i+1]===x&&probes[i+2]===z)return probes[i+3]
 const h=groundHeight(space,x,z)
 probes[i]=stamp;probes[i+1]=x;probes[i+2]=z;probes[i+3]=h
 return h
}
import {rocksAt} from "./stone.js"
const {sin,cos,hypot,abs,max,min,atan2,exp}=Math
export const clamp=(v,l,h)=>min(h,max(l,v))
const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x))
export function survey(t){
 const a=t.at,rock=rocksAt(a.x,a.y,a.z)
 return (x,z)=>rock(x,z,height(1,x,z))

}


export function crawl(t,dt,H){
 const a=t.at,m=t.drive
 const grip=m.legs===5&&m.braced,fan=m.legs===6?m.fan:0
 
 if(grip){
  const pivot=min(1,abs(m.steer)/frames[m.model].yaw)
  $z(m.heading+=$law(m.steer*dt*.27))
  m.speed*=exp(-dt*4*pivot)
 }
 let x=a.x,z=a.z
 const vx=sin(m.heading),vz=cos(m.heading)
 
 
 const sign=m.speed<0?-1:1
 const level=H(x,z),ahead=d=>H(x+d*sign*vx,z+d*sign*vz)
 const fall=max((level-ahead(3.6))/3.6,(level-ahead(1.85))/1.85,(ahead(-1.7)-level)/1.7)
 if(m.model===3&&fall>0){m.speed=sign*min(abs(m.speed),forwardCap-(forwardCap-5-3*fan)*smooth((fall-.64)/.58))}
 else if(fall>.42){
  const limit=forwardCap-(forwardCap-3.65-3*fan)*smooth((fall-.42)/.48)
  m.speed=sign*min(abs(m.speed),limit)
 }
 
 
 
 const ibex=m.model===3,reach=t.hydraulics?.ibexReach?.value??8.4
 if(ibex||m.model===2){
  let wall=max(ahead(4.6)-level,ahead(2.2)-level,level-ahead(-2))
  for(const side of [-1.32,1.32]){
   const X=x+vz*side,Z=z-vx*side
   wall=max(wall,H(X+vx*sign*3.6,Z+vz*sign*3.6)-level,H(X+vx*sign*1.8,Z+vz*sign*1.8)-level)
  }
  const gear=smooth((wall-1.4)/1.8)
  m.speed=sign*min(abs(m.speed),forwardCap+(4.72-forwardCap)*gear)
 }
 const startX=x,startZ=z
 const dist=m.speed*dt
 const wall=dist?houseSweep(t):null
 
 
 const low=smooth((m.speed*3.6-20)/4)
 const standard=2*(2.36-(2.36-((t.hydraulics?.gallopHeight?.value??1.32)-.61))*low)
 const tooth=grip?(ibex?reach+1.2:min(6.25,reach-.45)):0
 const riseLimit=tooth||(ibex?reach+(standard+1.04-reach)*low:m.model===2?standard+2.6*(1-low):standard)
 const steps=max(1,Math.ceil(abs(dist)/.14))
 for(let i=0;i<steps&&dist!==0;i++){
  const base=H(x,z),gx=(H(x+.47,z)-H(x-.47,z))/.94,gz=(H(x,z+.47)-H(x,z-.47))/.94
  const along=gx*vx+gz*vz
  let dx=vx*dist/steps/hypot(1,along),dz=vz*dist/steps/hypot(1,along)
  const dir=dist<0?-1:1
  let hit=0
  for(const lateral of [-.67,-.34,0,.34,.67]){
   const nose=1.06-.47*lateral*lateral
   const X=x+dx+dir*2*(vx*nose+dir*vz*lateral),Z=z+dz+dir*2*(vz*nose-dir*vx*lateral)
   const ridge=H(X,Z)-base
   const behind=H(X-dir*vx*.42,Z-dir*vz*.42)-base
   if((ridge>riseLimit && ridge>behind+.035)){
    hit=max(hit,abs(m.speed)*(1-.38*abs(lateral)))
   }
  }
  if(hit>0){
   if(!grip&&hit>4.85){
    m.impactAt=time.now;m.wrecked=true;m.force=dir*min(1,hit/8)
    m.steer=0
   }
   m.speed=0;break
  }
  for(let j=0;j<12;j++){
   const u=sin(j*Math.PI/6),v=cos(j*Math.PI/6)
   const dot=dx*u+dz*v
   if(dot<=0)continue
   const rise=H(x+1.92*u+dx,z+1.92*v+dz)-base
   
   if(rise<riseLimit)continue
   
   const X=x+1.92*u+dx,Z=z+1.92*v+dz
   let nx=H(X+.31,Z)-H(X-.31,Z),nz=H(X,Z+.31)-H(X,Z-.31)
   if(hypot(nx,nz)<.12){nx=u;nz=v}
   const k=(dx*nx+dz*nz)/(nx*nx+nz*nz)
   if((u*nx+v*nz)*k>0){dx-=nx*k;dz-=nz*k}
  }
  
  if(!ibex&&x< -190&&x> -308&&abs(z+20)<59){
   const radius=hypot(x+249,z+20)
   if(radius>=56&&hypot(x+249+dx,z+20+dz)<56){m.speed=0;break}
  }
  if(wall&&wall(x,z,dx,dz)){
   if(abs(m.speed)>4.85){m.impactAt=time.now;m.wrecked=true;m.force=dir*min(1,abs(m.speed)/8);m.steer=0}
   m.speed=0;break
  }
  ;[dx,dz]=bumper(t,x,z,dx,dz)
  const dh=H(x+dx,z+dz)-base
  if(dh<(ibex||grip||m.model===2?riseLimit:1.02+2.42*hypot(dx,dz))){x+=dx;z+=dz}
 }
 a.x=x;a.z=z
 
 const c=height(1,x,z),center=H(x,z)
 let mean=0,peak=c
 for(let j=0;j<8;j++){
  const y=H(x+1.42*sin(j*Math.PI/4),z+1.42*cos(j*Math.PI/4))
  mean+=clamp(y,c-1.32,c+1.32)/8
  if(y<c+1.5)peak=max(peak,y)
 }
 let deck=max(.52*c+.48*mean,peak-.62,center-.34)
 if(ibex||grip){
  
  
  for(const d of [-2.1,-1.4,-.7,.7,1.4,2.1]){
   const top=H(x+vx*d,z+vz*d)
   if(top-center<=(tooth||reach))deck=max(deck,top-.34-abs(d)*(tooth||reach)/2.35)
  }
 }
 const delta=deck-a.y
 
 
 if(fan>0&&delta<0)$z(a.y+=$adds(max(-(ibex?6:5)*dt-4*fan*dt,delta*(1-exp(-dt*22)))))
 else $z(a.y+=$adds((ibex||grip)&&abs(delta)<(tooth||reach)+1?clamp(delta*(1-exp(-dt*22)),-6*dt,7*dt):abs(delta)>8||delta>1.8?delta:max(-5*dt,delta*(1-exp(-dt*20)))))
 
 return dist!==0&&(m.speed===0||hypot(x-startX,z-startZ)<abs(dist)*.001)
}

export function frame(yaw,pitch,roll){
 const c=cos(yaw),s=sin(yaw),a=cos(pitch),b=sin(pitch),d=cos(roll),e=sin(roll)
 return (x,y,z)=>{
  const u=x*d-y*e,v=x*e+y*d,w=b*v+a*z
  return [u*c+w*s,a*v-b*z,w*c-u*s]
 }
}
function slope(gx,gz,yaw,limit){
 const co=cos(yaw),si=sin(yaw),k=min(1,limit/max(.001,hypot(gx,gz)))
 const X=(gx*co-gz*si)*k,Z=(gx*si+gz*co)*k
 return {pitch:-Math.atan(Z),roll:atan2(X,hypot(1,Z))}
}


function plant(H,x,z,yaw,baseX,baseZ,baseY,gx,gz,reach){
 function test(X,Z){
  const h=H(X,Z),land=height(1,X,Z)
  const expected=baseY+gx*(X-baseX)+gz*(Z-baseZ)
  const rel=h-expected
  
  
  if(reach){
   
   
   if(abs(h-baseY)>reach*.72||abs(rel)>reach*.66||h-land>reach)return null
  }else if(rel>1.02 || rel< -1.32 || h-land>1.36 || Math.abs(h-baseY)>2.32)return null
  const ax=(H(X+.16,Z)-H(X-.16,Z))/.32,az=(H(X,Z+.16)-H(X,Z-.16))/.32
  const {pitch,roll}=slope(ax,az,yaw,2.25),F=frame(yaw,pitch,roll)
  let top=h,low=h
  for(const [u,v] of [[-.115,-.113],[.115,-.113],[-.115,.16],[.115,.16],[-.116,.378],[.116,.378]]){
   const [dx,dy,dz]=F(2*u,0,2*v),ground=H(X+dx,Z+dz)-dy
   top=max(top,ground);low=min(low,ground)
  }
  if(top-low>.39 || (reach?top-land>reach:top-expected>1.08 || top-land>1.41))return null
  return {x:X,z:Z,y:top-.006,yaw,pitch,roll,cost:hypot(X-x,Z-z)*.58+max(0,abs(top-expected)-.34)*1.8+(top-low)*1.7}
 }
 let best=test(x,z)
 if(!best||best.cost>.31){
  for(const r of [.34,.7,1.06,1.42]){
   for(let k=0;k<8;k++){
    const q=test(x+r*sin(k*.785398),z+r*cos(k*.785398))
    if(q&&(!best||q.cost<best.cost))best=q
   }
   if(best&&best.cost<r*.58+.19)break
  }
 }
 
 if(!best){
  for(let j=1;j<=6&&!best;j++){
   const u=j/6
   best=test(x+(baseX-x)*u,z+(baseZ-z)*u)
  }
 }
 return best
}
let stride=0
export function gait(t,dt,H,paused){
 const legs=t.footLegs??=[]
 let {prev=null,beat=0,sx=0,sz=0,settle=0,bound=0}=t.footState||{}
 const m=t.drive,a=t.at,x=a.x,z=a.z,turn=m.heading,cs=cos(turn),sn=sin(turn)
 const spec=frames[m.model],ibexReach=t.hydraulics?.ibexReach?.value??8.4
 const grip=m.legs===5&&m.braced
 const reach=m.model===3?ibexReach+(grip?1.2:0):grip?min(6.25,ibexReach-.45):0
 const jumping=m.legs===4&&m.launchAt>0,age=jumping?time.now-m.launchAt:0
 const air=age>gather,flight=age-gather,landed=!jumping&&prev?.jumping
 const anchor=(m.deck===7||m.deck===8)&&time.now<m.deckUntil
 const brace=anchor?smooth((time.now-m.deckAt)/.34)*smooth((m.deckUntil-time.now)/.28):0
 const reset=prev?.model!==m.model||!prev||hypot(x-prev.x,z-prev.z)>2||abs(turn-prev.turn)>1.5
 const demo=!m.driver&&!m.used
 const footTravel=reset?0:hypot(x-prev.x,z-prev.z,a.y-prev.y)+3.94*abs(turn-prev.turn)
 const speed=footTravel/max(dt,.001),moving=speed>.025
 const damping=reset?1:1-exp(-dt*16)
 const c=a.y
 let gx=0,gz=0
 
 for(let j=0;j<8;j++){
  const u=sin(j*.78539816),v=cos(j*.78539816)
  let h=H(x+u,z+v)-c
  if(abs(h)>2.48)h=height(1,x+u,z+v)-c
  gx+=u*clamp(h,-2.6,2.6)*.25;gz+=v*clamp(h,-2.6,2.6)*.25
 }
 if(air){gx=0;gz=0}
 sx+=(gx-sx)*damping;sz+=(gz-sz)*damping
 const incline=hypot(sx,sz),r=1/hypot(1,incline)
 
 
 if(reset){legs.length=0;beat=0;settle=0;bound=0}
 
 
 const forward=reset?0:((x-prev.x)*sn+(z-prev.z)*cs)/max(.001,dt)
 const want=m.legs===6&&m.fan>.15?0:smooth((m.speed*3.6-20)/4)*smooth((forward-2.2)/2.4)
 if(!paused)bound+=clamp(want-bound,-dt*2,dt*1.75)
 const trot=demo?1.23:1.42+.68*speed+.23*min(1,incline)
 const rate=spec.pace*.5*(trot+(3.46+.21*(speed-5.55)+.17*abs(m.steer)-trot)*bound)
 if(moving||demo)settle=Math.ceil(beat)+2
 if(!paused&&(demo||moving||beat<settle))beat=min(settle,beat+dt*rate)
 if(jumping||landed||anchor){beat=0;bound=0;settle=0}
 const n=Math.floor(beat),u=beat-n,side=n%2?1:-1
 const pump=t.hydraulics?.legPump?.value??1
 const pressure=t.hydraulics?.stickiness?.value??.85
 const start=.035+.075*pressure,end=.964-.056*pressure
 const vel=reset||!moving?0:1/max(.001,dt)
 const vx=(x-(prev?.x??x))*vel,vz=(z-(prev?.z??z))*vel,spin=(turn-(prev?.turn??turn))*vel
 const catchAge=landed?0:(prev?.catchAge??1)+dt
 prev={model:m.model,x,y:c,z,turn,jumping,catchAge}
 function target(sign,f,lead){
  const yaw=turn+spin*lead,co=cos(yaw),si=sin(yaw)
  
  
  let dx=sign*spec.track*co+f*spec.base*si,dz=f*spec.base*co-sign*spec.track*si
  const offset=(dx*sx+dz*sz)*r*r/(1+r)
  dx-=sx*offset;dz-=sz*offset
  const X=x+vx*lead+dx,Z=z+vz*lead+dz
  const BX=x+vx*lead,BZ=z+vz*lead
  const floor=height(1,BX,BZ),deck=floor+clamp(c-height(1,x,z),0,reach||.83)
  return plant(H,X,Z,yaw+sign*.28,BX,BZ,deck,sx,sz,reach)
 } 
 function rest(sign,f){
  const pad=target(sign,f,0)
  if(pad)return pad
  const X=x+sign*cs*.89+f*sn*.63,Z=z-sign*sn*.89+f*cs*.63
  const orient=slope(sx,sz,turn,2.25)
  return {x:X,z:Z,y:clamp(height(1,X,Z),c-1.32,c+1.02),yaw:turn,...orient}
 }
 const cycle=beat*.5,phase=cycle-Math.floor(cycle)
 let i=0,stroke=0,activity=0,strike=0
 for(const sign of [-1,1])for(const f of (m.model===1?[0]:m.model===2?[-1,0,1]:[-1,1])){
  const l=legs[i++]??={sign,f,p:air?null:rest(sign,f),id:-1,air:false,lift:0}
  if(jumping||landed||anchor){
   
   
   
   const curl=air?smooth(flight/.26)*(1-smooth((flight-.84)/.4)):0
   if(air){
    const side=spec.track*sign*(1-.15*curl),along=f*spec.base*(1-.24*curl)+.27*curl
    l.p={x:x+side*cs+along*sn,y:c+curl*(1.35+.13*f),z:z-side*sn+along*cs,yaw:turn+sign*.28,pitch:.39*curl,roll:sign*.12*curl}
   }else if(landed||l.air||l.id!==-3||moving)l.p=rest(sign,f)
   l.air=air;l.lift=curl;l.lock=curl;l.pump=air?curl:jumping?smooth((age-(1-f)*.055)/.23):brace
   l.ram=landed?1:0;l.fire=air?smooth((flight-.87)/.29):0;l.id=-3
   stroke=max(stroke,l.pump)
   continue
  }
  if(l.id===-3){l.lock=0;l.pump=0;l.fire=0;l.ram=0;l.id=-4}
  
  
  const pair=(f===0?-sign:m.model===2?sign:sign*f)===-1?0:.5
  const walkOff=(m.model===3?(f>0?.5:0)+(sign>0?.18:0):pair)+start*.5
  const gallopOff=m.model===1||m.model===2?pair:m.model===3?(f>0?.5:0):f<0?(sign<0?.29:.405):(sign<0?-.22:-.105)
  const off=walkOff+(gallopOff-walkOff)*bound
  const swing=(end-start)*.5*(1-bound)+((m.model===2?.52:m.model===1?.64:.716)+.026*(1-pressure))*bound
  const id=Math.floor(cycle-off),elapsed=cycle-off-id
  const active=elapsed<swing && (moving||demo||beat<settle)
  if(l.air&&(!active||l.id!==id)){
   l.p=l.to;l.air=false;l.lift=0;l.pump=0;l.ram=0;l.lock=0;l.fire=0
   if(bound>.35)strike=f
  }
  if(!active)continue
  const w=elapsed/swing
  const lead=(swing-elapsed+(1-swing)*.48)*2/rate
  if(l.id!==id){
   l.id=id
   const to=target(sign,f,lead)??rest(sign,f)
   const d=hypot(to.x-l.p.x,to.z-l.p.z)
   if(d<.055&&!demo&&abs(to.y-l.p.y)<.05&&abs(to.yaw-l.p.yaw)<.1)continue
   l.from=l.p;l.to=to;l.air=true
   let obstacle=0
   for(let j=1;j<8;j++){
    const k=j/8
    const X=l.from.x*(1-k)+to.x*k,Z=l.from.z*(1-k)+to.z*k
    const h=H(X,Z)-(l.from.y*(1-k)+to.y*k)
    if(h<(reach||1.14))obstacle=max(obstacle,h)
   }
   l.arc=min(reach?2.1:1.64,(demo?.86:clamp(.34+.12*d,.38,.92))+obstacle+.12*abs(to.y-l.p.y))
  }
  if(!l.air)continue
  
  
  if(bound>.1&&w<.58&&abs(spin)>.04){
   const aim=target(sign,f,lead)
   if(aim&&hypot(aim.x-l.to.x,aim.z-l.to.z)<.85&&abs(aim.y-l.to.y)<.38)l.to=aim
  }
  const snap=bound*(t.hydraulics?.gallopSnap?.value??.94)
  const glide=smooth((w-.16+.08*bound)/(.68+.16*bound))
  
  
  const v=clamp((w-.19)/.59,0,1)
  const sweep=(v<.16?v*v/.32:v>.84?.84-(1-v)*(1-v)/.32:v-.08)/.84
  const k=glide+(sweep-glide)*snap
  
  
  const soft=smooth(w/.33)*(1-smooth((w-.68)/.32))
  const hard=smooth(w/.225)*(1-smooth((w-.756)/.244))
  const ordinary=soft+(hard-soft)*min(1,pump)
  const latch=smooth(w/.155)*(1-smooth((w-.825)/.175))
  const lift=ordinary+(latch-ordinary)*snap
  l.lock=snap*smooth(w/.145)*(1-smooth((w-.735)/.135))
  l.fire=snap*smooth((w-.735)/.14)*(1-smooth((w-.875)/.125))
  l.pump=pump*smooth(w/.19)*(1-smooth((w-.63)/.33))
  l.ram=pump*smooth((w-.58)/.21)*(1-smooth((w-.79)/.21))
  const mix=name=>l.from[name]+(l.to[name]-l.from[name])*k
  const X=mix('x'),Z=mix('z')+(demo?.21*lift*(2*k-1):0)
  const tuck=bound*lift
  const clearance=tuck>.01?min(.36,max(0,H(X,Z)-mix('y')))*tuck:0
  
  const stepUp=reach?max(0,l.to.y-l.from.y-.45)*(smooth(w/.44)-k):0
  l.p={x:X,z:Z,y:mix('y')+stepUp+lift*(spec.lift*l.arc+pump*(.47-.19*bound))+tuck*(f>0?.52:.32)+clearance,yaw:mix('yaw'),pitch:mix('pitch')+.15*l.lock-.18*l.fire+pump*lift*(.21-.38*k)*(1-bound)+tuck*(.35-.68*k),roll:mix('roll')}
  l.lift=lift;stroke=max(stroke,lift);activity=1
 }
 const power=jumping||landed||anchor?0:demo?1:max(activity,min(1,speed*.7))
 const load=power*(1-smooth(u/.28)),impact=power*smooth((u-end+.055)/.055)*(1-smooth((u-end)/.08))
 
 
 const angle=6.2831853*phase
 const heave=-cos(2*(angle-1.05)),rock=sin(angle+.42)
 const sway=power*side*.068*(2*smooth(u/.49)-1)*(1-bound)+.048*bound*sin(angle-.45)
 const yaw=sway*.55+(demo?.15*sin(beat*.73):0)
 const bank=slope(sx,sz,turn+yaw,2.18)
 const bounce=t.hydraulics?.gallopBounce?.value??.33
 const crashAge=m.wrecked?max(0,time.now-m.impactAt):2
 const jolt=m.force*sin(crashAge*15)*exp(-4.2*crashAge)
 const compress=jumping?smooth(age/.32)*(1-smooth((age-.34)/.14)):0
 const pitch=bank.pitch+.12*compress+(air?.15*clamp((flight-.58)*2,-1,1):0)+.10*brace+.52*jolt-.14*bound*rock*bounce,roll=bank.roll+(m.model===1?.18*m.steer*min(1,abs(m.speed)/5):0)-sway*.65+.023*bound*sin(2*angle)*bounce
 
 const high=t.hydraulics?.walkHeight?.value??1.86,low=t.hydraulics?.gallopHeight?.value??1.32
 const ride=spec.height+high+(low-high)*smooth(bound)
 const suspension=2*((.085*stroke-.064*load-.085*impact)*(1-bound)+bound*.173*heave*bounce)
 const sink=1.26*compress+.58*sin(min(1,catchAge/.33)*Math.PI)+brace*(m.deck===8?1.28:.67)+(grip?.22:0)
 const lean=2.12*r,level=2*ride-sink-.86*abs(jolt)+suspension-2*min(.57,ride-.96)*(1-r)
 t.footState={prev,beat,sx,sz,settle,bound};if(m.driver===me||m.passenger===me)stride=beat
 return {suspension,legs,stroke,bound,strike,heave,sway:2*sway,yaw,pitch,roll,x:x-.29*jolt*sn+cs*2*sway-sx*lean,y:c+level+(m.model===1?(t.hydraulics?.swiftWalk?.value??1)*(1-smooth(bound))+(t.hydraulics?.swiftRise?.value??1.30)*smooth(bound):0),z:z-.29*jolt*cs-sn*2*sway-sz*lean}
}

export function strideIndex(){return Math.floor(stride)}

;$run.rule=2;$module("footing.js",$m,{"game":true});
