import{me,room}from"../../spawn/net/players.mjs";import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{canvas,pointer}from"../../spawn/device/device.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./drive.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("drive.js",11,0),$s1=$site("drive.js",14,1),$s2=$site("drive.js",20,2),$s3=$site("drive.js",26,3),$s4=$site("drive.js",34,4),$s5=$site("drive.js",42,5),$s6=$site("drive.js",48,6);import {controlsFor} from "./personalRigs.js"
import {tandem} from "./tandem.js"
import {sticks} from "./console.js"
import {fitCab} from "./catalogue.js"
import {controls,showRack} from "./controls.js"
import {types as frames,ownsFrame,nextFrame} from "./chassis.js"
import {dismount} from "./landing.js"
import {crawl,forwardCap} from "./footing.js"
export const schema={postReceipt:"u32",grabAt:"time",grabKind:"u8",grabCount:"u8",prizeId:"u8",prizeQty:"u8",prizeSite:"u8",receipt:"time",paidAt:"time",hitPower:"u8",hitAngle:"f32",striker:"player",coldHit:"bool",shotPower:"u8",arcPower:"u8",blastKind:"u8",pullKind:"u8",damage:"u8",wins:"u16",hitAt:"time",safeUntil:"time",shortUntil:"time",downUntil:"time",defeatedBy:"player",boltVictim:"player",arcVictim:"player",bx:"f32",by:"f32",bz:"f32",blastAt:"time",pullAt:"time",pullHit:"bool",px:"f32",py:"f32",pz:"f32",assigned:"bool",nest:'position',bearing:'f32',breakTurn:'f32',dodge:'bool',raid:'time',raidNext:'time',prey:'u8',escape:'u8',repel:'time',boiler:'u8',legs:'u8',deck:'u8',lungs:'bool',charge:'f32',boostUntil:'time',brew:'f32',braced:'bool',launchAt:'time',fan:'f32',deckAt:'time',deckUntil:'time',aimX:'f32',aimY:'f32',aimZ:'f32',reserve:'bool',tried:'bool',jammed:'bool',sputterAt:'time',model:"u8",water:"f32",fuel:"f32",parked:'bool',exitAt:'time',rising:'bool',boardAt:'time',coastUntil:'time',engaged:'bool',wrecked:'bool',impactAt:'time',force:'f32',passenger:'player',ticket:'time',admit:'time',driver:'player',heading:'f32',speed:'f32',steer:'f32',used:'bool',fired:'time',ignited:'bool'}
export const starts={water:85,fuel:75}
export const pilot=$spawnAt($s0, {press:{},text:'PILOT  [E]',style:'position:absolute;z-index:2;right:calc(env(safe-area-inset-right) + 10px);max-width:136px;text-align:center;bottom:calc(env(safe-area-inset-bottom) + 5px);@media(max-height:480px){font-size:13px;padding:8px 6px};background:#ffce59;color:#192033;padding:11px 12px;border-radius:2px;font:16px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";border-bottom:3px solid #ac592b;&.off{display:none}'})
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
const fit=$spawnAt($s1, {class:'off',press:{},text:'',style:`position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 58px);height:max-content;@media(max-width:620px){top:calc(env(safe-area-inset-top) + 117px);font-size:12px;padding:6px;}transform:translateX(-50%);background:#1c202eed;color:#ffde98;padding:9px;border:1px solid #af733e;font:14px/18px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";white-space:nowrap;@media(max-width:620px){top:calc(env(safe-area-inset-top) + 154px)}@media(max-height:480px){top:calc(env(safe-area-inset-top) + 103px);font-size:12px;padding:6px}&.off{display:none}&.cab{height:auto;top:calc(env(safe-area-inset-top) + 154px);left:50%;transform:translateX(-50%);@media(max-height:480px){top:calc(env(safe-area-inset-top) + 57px)}z-index:3;font-size:12px;padding:5px;background:#231b16;border:3px ridge #b28352}&:active{background:#633824}&.shoulder{top:calc(env(safe-area-inset-top) + 76px);left:12px;transform:none;font-size:12px;padding:5px}`})
let previewUntil=0,previewModel=-1
export function command(t,dt,H){const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 const m=t.drive
 $run.rule=2;if(t.player===me&&!m.assigned){
  let i=0
  for(const q of $havingAt($s2, 'drive')){if(q===t)break;i++}
  const x=i===0?0:(i%2?1:-1)*Math.ceil(i/2)*12,z=-9.4
  if(!m.used){
   let berth=x
   for(let n=0;n<64;n++){
    let occupied=false
    for(const b of $havingAt($s3, 'drive','at'))if(b!==t&&b.drive.assigned&&Math.hypot(b.at.x-berth,b.at.z-z)<10)occupied=true
    if(!occupied)break
    berth=(n%2?1:-1)*12*(1+Math.floor(n/2))
   }
   t.at=[1,berth,H(berth,z),z]
  }
  m.heading=m.used?m.heading:Math.PI;m.assigned=true
 }
 let user=null;for(const q of $havingAt($s4, 'walk','player'))if(q.player===me)user=q
 if(!user)return
 if(t.player!==me&&!user.walk.aboard&&!m.driver)return
 let fitClass='off'
 if(t.player===me&&!m.used&&!m.driver&&Math.abs(m.heading-Math.PI)>.001)m.heading=Math.PI
 let tandemLabel=''
 let board='REAR HATCH'
 let present=false
 for(const p of $havingAt($s5, 'walk','player'))if(p.player===m.driver)present=true
 if(!present&&m.driver){m.driver=null;m.speed=0;m.steer=0}
 if((!m.driver||m.parked)&&m.passenger)m.passenger=null
 if(!m.driver&&m.launchAt>0){m.launchAt=0;t.at.y=H(t.at.x,t.at.z);m.speed=0;t.jackFlight=null}
 if(!me||m.driver!==me||m.parked)showRack(false)
 const locked=m.launchAt>0||m.deckUntil>time.now
 for(const p of $havingAt($s6, 'walk','player')){$run.thing=p;if(p.player===me){

 if(p.ridingBike||p.kit?.below||p.noBoardUntil>time.now){fit.class=pilot.class='off';continue}
 const sn=Math.sin(m.heading),cs=Math.cos(m.heading),dx=p.at.x-t.at.x,dz=p.at.z-t.at.z
 const rear=-dx*sn-dz*cs,side=dx*cs-dz*sn
 const distance=Math.hypot(rear-3.7,side)
 const inReach=(pointer.touch&&p.kit.freight?Math.hypot(dx,dz)<=7:distance<=1.9&&Math.abs(side)<=1.45)&&p.at.space===t.at.space&&Math.abs(p.at.y-.9-t.at.y)<3.4
 const boarding=inReach&&p.motion.move.stands&&!p.walk.jump.held
 const role=tandem(t,p,H,boarding,inReach,locked,pilot)
 if(m.driver===me&&m.parked){dismount(t,p,H);continue}
 if(role!=='pilot'&&role!=='accept'){tandemLabel=role;continue}
 const canFit=locked?false:m.driver===me?!m.rising&&!m.parked&&!m.wrecked&&Math.abs(m.speed)<.04&&Math.abs(m.steer)<.08:!m.driver&&boarding
 const dev=!locked&&room.build&&me.builds&&(!m.driver||m.driver===me)&&p.kit&&p.at.space===t.at.space
 
 
 const kf=p.kit
 const request=kf.requested>0&&ownsFrame(kf,kf.requested-1)
 const order=request?kf.requested-1:kf.ordered&&ownsFrame(kf,kf.ordered)?kf.ordered:0
 const next=request?order:order||nextFrame(kf,m.model)
 const direct=dev?(p.kit.one.pressed?0:p.kit.two.pressed?1:p.kit.three.pressed?2:p.kit.four.pressed?3:-1):-1
 if(direct>=0){
  m.model=direct;previewModel=direct;kf.requested=0;kf.ordered=0;previewUntil=time.now+1.35
  sound(tape.load,undefined,{rate:frames[direct].tone,gain:.81})
 }else if(canFit&&(next!==m.model||order)&&(p.walk.refit.pressed||fit.press.pressed)){
  m.model=next;kf.requested=0;kf.ordered=0;previewModel=-1;sound(tape.load,t,{rate:frames[m.model].tone,gain:.81})
 }
 if(!m.driver&&(direct>=0||canFit&&(p.walk.refit.pressed||fit.press.pressed)))fitCab(m,kf)
 if(dev&&time.now<previewUntil&&!canFit&&!mainCamera?.eye?.bridge){fitClass='';fit.text='DEV  '+(m.model+1)+' / '+frames[m.model].name+' / '+frames[m.model].role}
 if(canFit){
  const refit=next!==m.model||order
  fitClass=pointer.touch&&!refit?'off':mainCamera?.eye?.bridge?(refit?'cab':'off'):'';fit.text=frames[m.model].name+(refit?(pointer.touch?'  →  ':'  [C] →  ')+frames[next].name:' · FRAMES AT BRAM')
 }
 const spec=frames[m.model]
 const bearing=Math.atan2(-dx-3.7*sn,dz+3.7*cs)+(mainCamera?.rotation?.y||0)
 board=boarding?(pointer.touch?'BOARD':'BOARD  [E]'):inReach?'LAND TO BOARD':['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(bearing*4/Math.PI)+8)%8]+' REAR HATCH  '+Math.ceil(distance)+'m'
 pilot.class=m.driver===me||inReach?'':'off'
 if(!locked&&(pilot.press.pressed||role!=='accept'&&p.walk.pilot.pressed)){
 if(m.driver===me){showRack(false);m.tried=false;m.jammed=false;m.passenger=null;m.parked=true;m.exitAt=time.now;m.speed=0;m.steer=0;m.engaged=false;m.wrecked=false;m.ignited=false;dismount(t,p,H);continue}
 else if(!m.driver&&boarding){
  if(request||order||(!ownsFrame(kf,m.model)&&!(dev&&previewModel===m.model))){m.model=order||0;sound(tape.load,t,{rate:frames[m.model].tone})}
  kf.requested=0;kf.ordered=0;previewModel=-1
  earn(p,'pilot','My walker wakes up');m.rising=m.parked;m.parked=false;m.boardAt=time.now;p.walk.hiddenCab=true;m.driver=me;m.tried=false;m.jammed=false;m.ignited=m.fuel>0&&m.water>0;if(m.ignited)m.fired=time.now;if(!m.used)m.heading=Math.PI;m.used=true}
 }
 if(m.driver===me){
 fitCab(m,kf)
 if(controls(t,p,dt,H))continue
 if(m.downUntil>time.now||m.shortUntil>time.now){m.speed=m.steer=0;m.engaged=false;continue}
 const [go,steering]=sticks(p)
 const pushing=Math.abs(go)>.04
 const inputActive=pushing||Math.abs(steering)>.04
 
 const freightCrawl=(m.water<=0||m.fuel<=0)&&p.kit.freight
 if(!freightCrawl&&(m.water<=0||m.fuel<=0)){
  if(inputActive&&!m.tried)m.sputterAt=time.now
  m.tried=inputActive;m.ignited=false;m.engaged=false;m.speed=0;m.steer=0;m.jammed=false
  if(m.rising&&time.now-m.boardAt>=1.08)m.rising=false
  continue
 }
 if(m.rising&&time.now-m.boardAt<1.08)continue
 m.rising=false
 const fresh=pushing&&!m.tried
 m.tried=pushing
 if(m.engaged&&!inputActive)m.coastUntil=time.now+4
 m.engaged=inputActive
 if(m.wrecked){
  if(time.now-m.impactAt<1.25)continue
  m.wrecked=false
 }
 const k=1-Math.exp(-(pointer.touch?Math.max(11,spec.response):spec.response)*dt)
 
 const throttle=go
 const miles=Math.abs(m.speed)*dt*spec.burn
 m.fuel=Math.max(0,m.fuel-miles/20)
 m.water=Math.max(0,m.water-miles/13*(kf.crown?.5:1)*(m.lungs?.5:1))
 if(!freightCrawl&&(m.water<=0||m.fuel<=0)){m.tried=inputActive;m.ignited=false;m.jammed=false;m.speed=0;m.steer=0;m.engaged=false;continue}
 const cap=freightCrawl?3:m.lungs||m.braced?5.25:forwardCap
 const target=time.now<m.boostUntil&&throttle>=0?cap:Math.abs(throttle)<.04?0:throttle*(throttle>0?cap:Math.min(cap,20/3.6))
 const v=m.speed
 const starting=v===0&&target!==0&&(!m.ignited||time.now-m.fired>1.15)
 const goal=target*v<0?0:target
 const ramp=t.hydraulics?.runUpSeconds?.value||5
 const change=pointer.touch&&!pushing?dt*9:dt*(20/3.6)/ramp*spec.acc*(m.boiler===3&&kf.sap>0&&Math.abs(goal)>Math.abs(v)?.72:1)*(m.boostUntil>time.now?4:1)*(v>0&&target<0?2.5*spec.brake:1)
 m.speed=Math.abs(goal-v)<=change?goal:v+Math.sign(goal-v)*change
 if(m.boiler===2&&v>0&&m.speed<v&&m.boostUntil<=time.now)m.charge=Math.min(1,m.charge+(v-m.speed)/8)
 if(freightCrawl||m.lungs||m.braced)m.speed=Math.max(-cap,Math.min(cap,m.speed))
 $z(m.steer+=$adds((-steering*spec.yaw*(m.legs===6?.78-.22*m.fan:m.braced?1.25:1)-m.steer)*k))
 $z(m.heading+=$adds(m.steer*dt))
 const blocked=crawl(t,dt,H)
 if(blocked){
  if(!m.wrecked&&pushing&&(!m.jammed||fresh))m.sputterAt=time.now
  m.jammed=true;m.ignited=false
 }else if(Math.abs(m.speed)>.001||Math.abs(m.steer)>.04){
  m.jammed=false
  if(starting){m.ignited=true;m.fired=time.now}
 }
 }
 };};$run.thing=$t;
 if(fitClass===''&&m.driver===me&&!mainCamera?.eye?.bridge&&canvas.height<=480&&canvas.width>620)fitClass='shoulder'
 if(!fit.originalSkin)fit.originalSkin=fit.style
 if(fit.class!==fitClass){fit.class=fitClass;fit.style=fitClass==='shoulder'?'position:absolute;top:calc(env(safe-area-inset-top) + 76px);left:calc(env(safe-area-inset-left) + 12px);background:#1c202eed;color:#ffde98;white-space:nowrap;border:1px solid #af733e;font:bold 12px/18px monospace;padding:6px;':fit.originalSkin}
 pilot.text=tandemLabel||(m.driver===me&&m.parked?'CLIMBING OUT':m.driver===me?(m.passenger?'2/2 · ':'')+(pointer.touch||tandemLabel||pilot.waiting?'EXIT':'E  EXIT'):m.driver?'PILOTED':board);$run.rule=$r;
}finally{$run.rule=$q;$run.thing=$t}}


import {earn} from "./feats.js"

;$run.rule=2;$module("drive.js",$m,{"game":true});
