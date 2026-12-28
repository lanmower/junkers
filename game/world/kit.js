import{canvas,page,pointer}from"../../spawn/device/device.mjs";import{changedAt as $changedAt,destroy,goneAt as $goneAt,havingAt as $havingAt,module as $module,on,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./kit.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("kit.js",18,0),$s1=$site("kit.js",19,1),$s2=$site("kit.js",20,2),$s3=$site("kit.js",21,3),$s4=$site("kit.js",22,4),$s5=$site("kit.js",23,5),$s6=$site("kit.js",24,6),$s7=$site("kit.js",25,7),$s8=$site("kit.js",26,8),$s9=$site("kit.js",52,9),$s10=$site("kit.js",53,10),$s11=$site("kit.js",56,11),$s12=$site("kit.js",72,12),$s13=$site("kit.js",73,13),$s14=$site("kit.js",74,14),$s15=$site("kit.js",75,15),$s16=$site("kit.js",78,16),$s17=$site("kit.js",80,17),$s18=$site("kit.js",108,18),$s19=$site("kit.js",144,19),$s20=$site("kit.js",149,20),$s21=$site("kit.js",175,21),$s22=$site("kit.js",208,22),$s23=$site("kit.js",225,23),$s24=$site("kit.js",234,24),$s25=$site("kit.js",299,25),$s26=$site("kit.js",378,26),$s27=$site("kit.js",406,27),$s28=$site("kit.js",414,28);import {reflect} from "./glints.js"
import {hasTrail,freightGuide,crownGuide} from "./guidance.js"
import {clearPickup,guidance,arrow,around,crewGoal} from "./bypass.js"
import {salute,grab} from "./chime.js"
import {seated} from "./tandem.js"
import {crewPay,receipt,posted,reach,deliver,job,ticket,loaded,total,packed} from "./freight.js"
import {take} from "./deck.js"
import {live,starterRadius,risingText,callLift} from "./signal.js"
import {market,descend,types,pay} from "./market.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
import {height} from "./land/land.js"
export const schema={postDay:"u32",stamps:"u16",haulAt:"time",crewCall:"time",crewDock:"time",dockSite:"u8",crown:"bool",paidLoads:"u8",freight:"bool",stops:"u8",requested:'u8',fitted:'u16[4]',shelf:'u16',reserve:'bool',brew:'f32',boilKey:'button',legKey:'button',deckKey:'button',benchKey:'button',frameKey:'button',frames:'u8',ordered:'u8',perks:'u8',draw:'u8',below:'u8',home:'position',thirst:'f32',jugs:'u16',valves:'u16',cells:'u16',gauges:'u16',flasks:'u16',coils:'u16',roll:'u16',round:'u16',deals:'u16',one:'button',two:'button',three:'button',four:'button',five:'button',leave:'button',pour:'button',kick:'button',jerky:'u16',use:'button',junk:'u16',sap:'u16',cans:'u16'}
export const starts={boilKey:['KeyZ','PadLB'],legKey:['KeyX','PadRB'],deckKey:['KeyB','PadRT'],benchKey:'KeyT',frameKey:'KeyC',thirst:100,one:'Digit1',two:'Digit2',three:'Digit3',four:'Digit4',five:'Digit5',leave:'KeyE',pour:'KeyR',kick:['KeyQ','PadB'],use:['KeyF','PadX']}
const basePanel=`position:absolute;bottom:calc(env(safe-area-inset-bottom) + 12px);left:50%;width:100%;pointer-events:none;transform:translateX(-50%);& > *{pointer-events:auto}display:flex;flex-direction:column;align-items:center;gap:4px;font:16px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";color:#ffdb89;white-space:nowrap;@media(max-width:580px){left:50%;font-size:14px;bottom:calc(env(safe-area-inset-bottom) + 172px);}&.off{display:none}`
const drivingPanel=basePanel.replace("left:50%;width:100%","left:12px;width:auto").replace("translateX(-50%)","none").replace("align-items:center","align-items:flex-start").replace("16px/20px","14px/20px")
const cabPanel=basePanel.replace('bottom:calc(env(safe-area-inset-bottom) + 12px)','top:calc(env(safe-area-inset-top) + 6px)').replace('bottom:calc(env(safe-area-inset-bottom) + 172px);','').replace('flex-direction:column','flex-direction:row;justify-content:center;flex-wrap:wrap;width:68%').replace('16px/20px','14px/18px')+` & > *{border:2px ridge #af7943;background:#171511ed;color:#ffdb96;} @media(max-width:720px){width:62%;font-size:12px;gap:1px;& > *{padding:3px}}`
const panel=$spawnAt($s0, {style:basePanel})
const counts=$spawnAt($s1, {text:'',style:'padding:5px 9px;background:#161d30ef;border-radius:2px;color:#ffe4af;white-space:normal;text-align:center;max-width:76vw;@media(max-width:580px){max-width:82vw}'})
const action=$spawnAt($s2, {press:{},text:'',style:'background:#ffcf64;color:#192033;padding:9px 14px;border-bottom:3px solid #a65b29;border-radius:2px;&.off{display:none}&.hint{background:#192033db;color:#9bffff;border:0;padding:7px}&:active{opacity:.8}'})
const boot=$spawnAt($s3, {text:'',press:{},style:'background:#192033;color:#ffcf64;padding:11px;border-radius:2px;&.off{display:none}'})
const tracker=$spawnAt($s4, {text:'',style:'background:#152437e8;color:#a2ffdf;padding:5px 9px;border-radius:2px;&.off{display:none}'})
const nav=$spawnAt($s5, {text:'',style:'color:#ffe0a1;background:#231d21db;border-radius:2px;padding:5px 9px'})
const pour=$spawnAt($s6, {press:{},text:'',style:'color:#142537;background:#9ee5e6;border-radius:2px;padding:9px;&.off{display:none}'})
const surfaceHUD=$spawnAt($s7, {class:'',style:'position:absolute;inset:0;z-index:1;pointer-events:none;&.underground{display:none}',children:[panel]})
const pocket=$spawnAt($s8, {press:{},text:'',class:'off',style:`pointer-events:auto;position:absolute;top:calc(env(safe-area-inset-top) + 6px);left:50%;transform:translateX(-50%);height:44px;display:flex;align-items:center;justify-content:center;background:#161e29ed;color:#ffe5ab;border:1px solid #a87947;border-radius:5px;border-bottom:3px solid #714328;white-space:nowrap;padding:0 10px;&.off{display:none}&.low{color:#ff9671}&:active{background:#734626}`})
const stripStyle=pocket.style
const fieldPanel=`position:absolute;inset:0;pointer-events:none;font:14px/18px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";display:flex;flex-direction:row-reverse;justify-content:flex-start;align-items:flex-end;padding:0 calc(env(safe-area-inset-right) + 8px) calc(env(safe-area-inset-bottom) + min(42vmin,184px)) 6px;gap:4px;
&.ride{padding-bottom:calc(env(safe-area-inset-bottom) + 73px)}
& > .tool{pointer-events:auto;min-height:46px;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px 11px;border-radius:5px;max-width:54vw;box-shadow:0 2px 3px #19142166}
& > .note{position:absolute;top:calc(env(safe-area-inset-top) + 98px);left:50%;transform:translateX(-50%);text-align:center;max-width:76%;white-space:normal}
&.ride > .note{top:calc(env(safe-area-inset-top) + 56px)}
& > .pack{position:absolute;top:calc(env(safe-area-inset-top) + 52px);left:50%;transform:translateX(-50%);padding:10px;z-index:5;width:72%;background:#161e29fa;border:1px solid #b7834a;line-height:22px}
& > .off{display:none}
@media(max-height:480px){padding-bottom:calc(env(safe-area-inset-bottom) + 9px);padding-right:calc(env(safe-area-inset-right) + 155px);&.ride{padding-bottom:calc(env(safe-area-inset-bottom) + 10px)}& > .note{left:18%;top:calc(env(safe-area-inset-top) + 12px);max-width:32%}&.ride > .note{left:74%}}
&.keys{padding-right:calc(env(safe-area-inset-right) + 12px);padding-bottom:calc(env(safe-area-inset-bottom) + 45px)}&.keys.ride{padding-right:112px;padding-bottom:12px}
&.keys > .note{top:calc(env(safe-area-inset-top) + 58px);left:50%;max-width:60%}
&.keys.foot > .note{top:calc(env(safe-area-inset-top) + 94px)}
&.keys > .tool{min-height:36px;font-size:13px}`
function compact(){return pointer.touch||canvas.width<760||canvas.height<480}
let opened=false
panel.children=[nav,pour,boot,tracker,action,counts,pocket]
let until=0,msg=''
function flash(text,clip){msg=text;until=time.now+1.1;sound(clip,null,{gain:.55})}



const kickBins=new Map()
let kicksReady=false
function nearbyStones(x,z){
 let invalid=!kicksReady
 for(const t of $changedAt($s9, 'quarry','at','size')){invalid=true;break}
 for(const t of $goneAt($s10, 'quarry')){invalid=true;break}
 if(invalid){
  kickBins.clear();kicksReady=true
  for(const t of $havingAt($s11, 'quarry','at','size')){
   const p=t.at,r=1.65+.48*(t.size.x+t.size.z)
   for(let u=Math.floor((p.x-r)/8);u<=Math.floor((p.x+r)/8);u++)for(let v=Math.floor((p.z-r)/8);v<=Math.floor((p.z+r)/8);v++){
    const key=u*65536+v
    let bucket=kickBins.get(key);if(!bucket){bucket=[];kickBins.set(key,bucket)}
    bucket.push(t)
   }
  }
 }
 return kickBins.get(Math.floor(x/8)*65536+Math.floor(z/8))||noStones
}
const noStones=[]
const stills=[],herbs=[]
let listsReady=false
function supplies(){
 let newTools=!listsReady,newHerbs=!listsReady
 for(const t of $changedAt($s12, 'salvage','at')){newTools=true;break}
 for(const t of $goneAt($s13, 'salvage')){newTools=true;break}
 for(const t of $changedAt($s14, 'thorn','at')){newHerbs=true;break}
 for(const t of $goneAt($s15, 'thorn')){newHerbs=true;break}
 if(newTools){
  stills.length=0
  for(const t of $havingAt($s16, 'salvage','at')){if(t.salvage.kind===3)stills.push(t);}
 }
 if(newHerbs){herbs.length=0;for(const t of $havingAt($s17, 'thorn','at'))if(t.thorn===4&&t.at.y> -45)herbs.push(t)}
 listsReady=true
}
function pickAloe(k,t,winch){
 t.regrow=time.now+60;t.thorn=3;$z(k.sap += $adds(1));if(!winch)flash('+1 ALOE',tape.scrub)
}
function pickPart(k,t,winch){
 const s=t.salvage,amount=!winch&&t.loose?1:k.perks&2?2:1
 s.ready=time.now+90;const line=take(k,s.kind,amount);if(!winch)flash(line,tape.seat);if(t.loose)destroy(t)
}

function watchLoop(p,run,t,a){
 if(!t||!run){p.orbitWatch=null;return}
 const d=Math.hypot(t.at.x-a.x,t.at.z-a.z)
 let w=p.orbitWatch
 if(!w||w.run!==run||w.load!==p.kit.junk+p.kit.sap||d<w.best-2){
  p.orbitWatch={t,run,load:p.kit.junk+p.kit.sap,best:d,x:a.x,z:a.z,path:0,start:time.now};return
 }
 w.t=t
 const step=Math.hypot(a.x-w.x,a.z-w.z)
 if(step<.12)return
 w.x=a.x;w.z=a.z;w.path+=step
 if(time.now-w.start>=5&&w.path>=12&&d<w.best+w.path*.65){
  p.loopSkip=t;p.skipUntil=time.now+30;p.skipRun=run;p.orbitWatch=null;p.searchGap=null
 }
}
function nearestPart(at,skip){
 let part=null,best=Infinity
 for(const t of $havingAt($s18, 'salvage','at')){
  const s=t.salvage
  if(t.at.space!==1||s.kind===3||s.kind===4||s.ready>time.now)continue
  const dx=t.at.x-at.x,dz=t.at.z-at.z
  const distance2=dx*dx+dz*dz
  if(t!==skip&&distance2<best){best=distance2;part=t}
 }
 return part
}
const boostSeconds=5,boostRange=36
function needsCoil(k){return k?.stops>=total&&!k.crown}
function summit(m,at,radius){return m.model===3&&radius<15&&at.y>21}
export function step(p,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;if(p.player===me&&p.kit.below)reflect(null,null)
 if(p.player!==me)return
 for(let i=0;i<4;i++)if(p.kit.fitted[i])p.kit.fitted[i]=0
 if(p.kit.shelf)p.kit.shelf=0
 if(p.kit.reserve)p.kit.reserve=false
 if(p.kit.brew)p.kit.brew=0
 if(surfaceHUD.class!==(p.kit.below?'underground':''))surfaceHUD.class=p.kit.below?'underground':'';if(market(p))return
 const b=riding(p)
 if(!b)return
 const m=b.drive,k=p.kit,ride=m.driver===me||p.walk.aboard,at=ride?b.at:p.at
const field=compact()
 const offset=field?3:ride&&mainCamera?.eye?.bridge?2:ride&&canvas.width>=760

 if(panel.small!==field){panel.small=field;pocket.style=field?stripStyle:"display:none"}
 if(field){if(panel.offsetHUD!==3){panel.offsetHUD=3;panel.style=fieldPanel}panel.class=(ride?"ride ":"foot ")+(pointer.touch?"":"keys");if(!p.walk.aboard&&pocket.press.pressed){opened=!opened;sound(tape.load,null,{gain:.32})}}else{panel.class="";pocket.class="off";counts.class=nav.class=""}
 if(offset===2&&panel.offsetHUD!==2){panel.offsetHUD=2;panel.style=cabPanel}
 if(panel.offsetHUD!==offset){panel.offsetHUD=offset;panel.style=offset?drivingPanel:basePanel}
 let part=null,pd=3.25,near=null,dist=2.65,goal=null,dest=Infinity,label='',hint=''
 let still=null,sd=Infinity,hole=null,hd=Infinity
 const range=t=>Math.hypot(t.at.x-at.x,t.at.z-at.z,t.at.y-at.y)
 supplies()
 if(!ride)for(const t of stills)if(t.at&&t.salvage?.kind===3){const d=range(t);if(d<sd){still=t;sd=d}}
 const run=job(k)
 const mate=m.passenger&&[...$havingAt($s19, 'walk','kit')].find(q=>seated(q,m))
 const readyHand=mate&&mate.kit.haulAt>=m.admit&&time.now-mate.kit.haulAt<boostSeconds
 if(p.walk.aboard)return navigatorSeat(p,m,at,field,readyHand,b)
 let depot=null,cargo=null,cd=Infinity
 let relay=null,first=null,refuge=null,rd=Infinity
 for(const t of $havingAt($s20, 'signal','at')){if(t.signal.site===10){relay=t;continue}const d=range(t);if(run&&t.signal.site===run.site)depot=t;if(t.signal.site===1&&d<starterRadius(k))first=t;if(d<rd){refuge=t;rd=d}if(d<hd&&live(t)){hole=t;hd=d}}
 const needPot=sd>24
 function consider(t,name,needed,ready){if(!needed&&(ride||!ready))return;const d=range(t);if(needed&&d<dest){goal=t;dest=d;hint=name}if(!ride&&ready&&d<dist){dist=d;near=t;label=name}}
 const skip=p.skipRun===run&&time.now<p.skipUntil?p.loopSkip:null
 let aloe=null,ad=Infinity
 if(!ride||!run||k.sap<run.sap)for(const t of herbs)if(t.thorn===4&&t.at&&t.at.y>-45){
 const dx=t.at.x-at.x,dz=t.at.z-at.z,dy=ride||run?0:t.at.y-at.y
 const squared=dx*dx+dz*dz+dy*dy
 if(t!==skip&&squared<ad){ad=squared;aloe=t}
 }
 ad=Math.sqrt(ad)
 if(!ride&&aloe)consider(aloe,'ALOE',!k.sap,true)
 if(run&&k.junk<run.junk){
  cargo=nearestPart(at,skip)
  if(cargo)cd=Math.hypot(cargo.at.x-at.x,cargo.at.z-at.z)
 }
 if(run&&!loaded(k,run)){
  const closest=k.sap<run.sap&&(!cargo||ad<cd)?aloe:cargo
  const next=ride?clearPickup(p,b,run,closest,skip,readyHand?boostRange:reach(k,m.model)):closest
  if(next!==closest){
   if(next.salvage){cargo=next;cd=Math.hypot(at.x-next.at.x,at.z-next.at.z);ad=Infinity}
   else{aloe=next;ad=Math.hypot(at.x-next.at.x,at.z-next.at.z);cd=Infinity}
  }
  if(!next&&skip)p.skipUntil=0
  watchLoop(p,run,next,at)
 }else p.orbitWatch=null
 if(!ride)for(const t of $havingAt($s21, 'salvage','at')){
 const s=t.salvage
 if(s.kind===4)continue
 if(t.loose&&time.now>=s.ready&&range(t)<pd){part=t;pd=range(t)}
 if(s.kind!==3){if(!ride&&(!needPot||k.junk>=3)&&(Math.abs(t.at.x-at.x)>dist||Math.abs(t.at.z-at.z)>dist))continue;if(time.now>=s.ready)consider(t,'TAKE '+types[s.kind>=5?s.kind-2:s.kind],needPot&&k.junk<3,true);continue}
 const boiling=s.batch&&time.now<s.ready
 consider(t,s.batch?boiling?'DISTILLING '+Math.ceil(s.ready-time.now)+'s':'TAKE SHINE':'DISTILL ALOE',s.batch||k.sap>0,s.batch||k.sap>0)
 }
 if(run&&ride&&m.driver===me&&!m.parked){
  const span=readyHand?boostRange:reach(k,m.model)
  if(!p.nextHaul||time.now>=p.nextHaul){
   const before=k.sap+k.junk,oldSap=k.sap
   if(k.sap<run.sap&&aloe&&ad<=span&&(!cargo||ad<=cd)){
    pickAloe(k,aloe,true);p.nextHaul=time.now+.65
   }else if(cargo&&cd<=span){
    pickPart(k,cargo,true);p.nextHaul=time.now+.65
   }
   const added=k.sap+k.junk-before
   if(added){m.grabKind=k.sap>oldSap?1:2;m.grabCount=added;m.grabAt=time.now;grab(m.grabKind,added)}
  }
  if(m.water<18&&k.jugs){$z(k.jugs -= $adds(1));$z(m.water+=$adds(50));flash('AUTO · BOILER +50',tape.valve)}
  if(m.fuel<18&&k.cans){$z(k.cans -= $adds(1));$z(m.fuel+=$adds(50));flash('AUTO · TANK +50',tape.load)}
 }
 let rock=null,best=1.65,animal=null,gap=16
 if(!ride){
 for(const t of nearbyStones(at.x,at.z)){
 if(!t.at||!t.quarry)continue
 const dx=at.x-t.at.x,dz=at.z-t.at.z,r=t.rotation.y
 const maxReach=best+.48*(t.size.x+t.size.z);if(dx*dx+dz*dz>maxReach*maxReach)continue
 const edge=Math.hypot(Math.max(0,Math.abs(dx*Math.cos(r)-dz*Math.sin(r))-t.size.x*.48),Math.max(0,Math.abs(dx*Math.sin(r)+dz*Math.cos(r))-t.size.z*.48))
 if(at.y<t.at.y-.25||at.y>t.at.y+t.size.y+2.1)continue
 if(edge<best){best=edge;rock=t}
 }
 for(const t of $havingAt($s22, 'skitter','at'))if(range(t)<gap&&time.now-t.skitter.born<9){gap=range(t);animal=t}
 }
 const catchable=animal&&gap<2.05&&time.now-animal.skitter.born>.45
 const pot=still&&sd<2.25
 const canKick=pot||rock&&!(rock.burrow>time.now)&&!animal
 if(!field)boot.class=canKick?'':'off';boot.text=(pointer.touch?'':'Q  ')+(pot?'KICK STILL':'KICK ROCK')
 if(canKick&&(k.kick.pressed||boot.press.pressed)){
 if(pot){
  const x=still.at.x,z=still.at.z,y=still.at.y,a=Math.atan2(x-at.x,z-at.z)
  const hot=still.salvage.batch
  still.brewSound?.stop(.08)
  if(hot)sound(tape.vent,[1,x,y,z],{gain:.45,rate:1.4})
  flash(hot?'BATCH SPILLED · 3 PARTS':'STILL BROKEN · 3 PARTS',tape.load)
  sound(tape.seat,[1,x,y,z],{rate:1.34,gain:.53})
  destroy(still)
  for(const [kind,angle,reach,lift,duration] of [[1,0,.94,.47,.48],[2,1.36,1.24,1.05,.68],[7,-1.49,1.12,.83,.56]]){
   const yaw=a+angle,scale=kind===1?1.32:kind===7?.65:1
   $spawnAt($s23, {at:[1,x,y+lift,z],rotation:[0,yaw,0],size:[scale,scale,scale],salvage:{kind,ready:time.now+duration+.21},loose:{x,y:y+lift,z,dx:reach*Math.sin(yaw),dz:reach*Math.cos(yaw),yaw,start:time.now,duration}})
  }
  return
 }
 rock.burrow=time.now+3
 const heading=Math.atan2(at.x-rock.at.x,at.z-rock.at.z),side=$random()<.5?-1:1
 const a=heading+side*1.53,x=at.x-.46*Math.sin(heading)-.62*Math.sin(a),z=at.z-.46*Math.cos(heading)-.62*Math.cos(a)
 flash('EMPTY ROCK',tape.stone);sound(tape.load,null,{gain:.25})
 if($random()<.55){const snake=$random()<.5
 $spawnAt($s24, {at:[1,x,height(1,x,z),z],size:[1,1,1],rotation:[0,a,0],skitter:{snake,born:time.now,heading:a},ends:time.now+10})
 flash(snake?'SNAKE!':'LIZARD!',tape.scrub);until=time.now+.42}
 }
 if(!ride&&ad<2.65){near=aloe;label='ALOE'}
 if(catchable){near=animal;label='CATCH '+(animal.skitter.snake?'SNAKE':'LIZARD')}

 if(part){near=part;label='TAKE '+types[part.salvage.kind>=5?part.salvage.kind-2:part.salvage.kind]+' · +1 JUNK'}
 if(run&&!ride&&k.sap<run.sap&&ad<9){near=aloe;label='TAKE ALOE'}
 if(run&&!ride&&cargo&&cd<12&&!(ad<cd&&k.sap<run.sap)){near=cargo;label=(cd>5?'HAUL ':'TAKE ')+types[cargo.salvage.kind>=5?cargo.salvage.kind-2:cargo.salvage.kind]}
 if(!ride&&(run&&hole===depot?Math.hypot(hole.at.x-at.x,hole.at.z-at.z)<5.5:hd<3.25)&&(!run||loaded(k,run)||!near)){near=hole;label='ENTER EXCHANGE'}
 const arrowTo=t=>arrow(at,t)
 let navigation=hd<5?'MIRROR LIFT':'WATCH FOR MIRROR FLASHES'
 if(ride&&offset!==2)navigation+=hd<5?' · EXIT TO TRADE':'  ·  '+Math.round(Math.abs(m.speed*3.6))+' km/h'
 if(!p.walk.aboard&&(p.walk.move.forward||p.walk.move.right))k.thirst=Math.max(0,k.thirst-dt*(ride?.24:.46)*(k.perks&1?.5:1))
 if(k.thirst<15&&k.jugs){$z(k.jugs -= $adds(1));k.thirst=100;flash('DRANK WATER',tape.valve)}
 if(!p.walk.aboard&&k.thirst<=0&&refuge){k.thirst=100;k.paidLoads=k.draw=k.perks=k.junk=k.valves=k.cells=k.gauges=k.flasks=k.coils=k.sap=k.cans=k.deals=0;k.roll=Math.floor($random()*3);if(ride){m.driver=null;m.speed=0;m.parked=true;m.exitAt=time.now-4;p.walk.hiddenCab=false}p.at=[1,refuge.at.x+2,refuge.at.y+1,refuge.at.z];flash('RESCUED · LOST PACK',tape.vent);until=time.now+3;return}

 const canPour=!p.walk.aboard&&k.jugs>0&&(ride||range(b)<7)&&m.water<=50
 if(!field){pour.class=canPour?'':'off';pour.text=(pointer.touch?'':'R  ')+'BOILER +50% WATER'}
 if(canPour&&(k.pour.pressed||pour.press.pressed)){$z(k.jugs -= $adds(1));m.water=Math.min(100,m.water+50);flash('BOILER FILLED',tape.valve)}
 const build=(!run||k.junk>=run.junk+3)&&!canKick&&!ride&&needPot&&k.junk>=3&&!near
 const fill=!p.walk.aboard&&!part&&k.cans>0&&(ride||range(b)<7)&&m.fuel<=50&&!near
 if(fill)label='ADD SHINE';else if(build)label='BUILD STILL · 3 JUNK'
 const canReturn=!ride&&p.at.space===1&&range(b)>=7&&(k.cans>0&&m.fuel<=50||run&&!m.driver&&(m.water<=0||m.fuel<=0))
 const returning=canReturn&&!near
 if(returning)label='RETURN TO WALKER'
 if(canReturn&&(beacon.press.pressed||(returning&&(k.use.pressed||action.press.pressed)))){
  if(m.driver){flash('WALKER OCCUPIED',tape.stone);return}
  const x=b.at.x-3.85*Math.sin(m.heading),z=b.at.z-3.85*Math.cos(m.heading)
  p.at=[1,x,height(1,x,z)+.95,z]
  p.motion.move.x=p.motion.move.y=p.motion.move.z=0
  p.velocity.x=p.velocity.y=p.velocity.z=0
  p.rotation.y=m.heading+Math.PI
  if(mainCamera?.eye){mainCamera.eye.look.turn=p.rotation.y;mainCamera.eye.look.tilt=.12}
  flash('REAR HATCH',tape.seat);return
 }
 const pilotAtDepot=run&&ride&&m.driver===me&&depot
 const distanceToLift=pilotAtDepot?Math.hypot(depot.at.x-at.x,depot.at.z-at.z):Infinity
 if(distanceToLift<60||mate&&mate.kit.crewCall>m.admit&&time.now-mate.kit.crewCall<5&&mate.kit.dockSite===run?.site&&distanceToLift<Infinity)callLift(depot.signal,true)
 const dock=distanceToLift<11&&loaded(k,run)&&live(depot)
 if(dock){label=(mate?'DELIVER · ':'DOCK · ')+run.name;if(action.press.pressed||k.use.pressed||mate&&mate.kit.crewDock>m.admit&&time.now-mate.kit.crewDock<1&&mate.kit.dockSite===run.site){
  if(mate){
   deliver(p,run,pay,m)
   until=0;return
  }
  if(m.passenger)return
  const x=b.at.x-3.85*Math.sin(m.heading),z=b.at.z-3.85*Math.cos(m.heading)
  m.driver=null;m.parked=true;m.speed=m.steer=0;m.exitAt=time.now-4;m.engaged=false;m.ignited=false;p.walk.hiddenCab=false;p.at=[1,x,height(1,x,z)+1,z];descend(p,depot);return
 }}
 const coil=needsCoil(k)&&relay
 const radius=coil?Math.hypot(at.x-relay.at.x,at.z-relay.at.z):Infinity
 const courier=coil&&m.driver===me&&m.model===3
 const install=courier&&summit(m,at,radius)
 if(install){
  label='FIT COIL'
  if(action.press.pressed||k.use.pressed||readyHand&&time.now-mate.kit.haulAt<1){
   lightCrown(p,m,mate,relay.signal)
   return
  }
 }
 const active=!!(install||dock||returning||near||fill||build)&&!(near?.salvage?.batch&&time.now<near.salvage.ready)
 if(active&&((build&&!fill?k.kick.pressed:k.use.pressed)||action.press.pressed)){
 if(near===hole&&hole){earn(p,"below","Found the hidden exchange");page.breather();hole.signal.pulled=time.now;descend(p,hole);return}
 else if(catchable&&!part){destroy(animal);$z(k.jerky += $adds(1));flash('+1 JERKY',tape.scrub)}
 else if(fill){$z(k.cans -= $adds(1));m.fuel=Math.min(100,m.fuel+50);flash('SHINE  '+Math.ceil(m.fuel)+'%',tape.valve)}
 else if(build){const a=mainCamera.rotation.y,x=at.x-1.55*Math.sin(a),z=at.z-1.55*Math.cos(a);pay(k,3);$spawnAt($s25, {salvage:{kind:3},at:[1,x,height(1,x,z),z],rotation:[0,a,0],size:[1,1,1]});earn(p,'still','A working still in the wild');flash('STILL BUILT',tape.seat)}
 else if(near.thorn===4){pickAloe(k,near,false)}
 else{const s=near.salvage
 if(s.kind<3||s.kind>=5){pickPart(k,near,false)}
 else if(s.batch){s.batch=false;$z(k.cans += $adds(1));flash('+1 SHINE',tape.valve)}
 else{$z(k.sap -= $adds(1));s.batch=true;s.ready=time.now+5;flash('BOILER LIT',tape.load);near.brewSound=sound('cdn/sfx-small-copper-kettle-bubbling-liquid-and-steam-whistle-five-seconds.mp3',near,{gain:.4})}
 }
 }
 if(run){
 
  const count=Math.floor(packed(k,run)/6)
  
  if(k.paidLoads>Math.floor((run.junk+run.sap)/6))k.paidLoads=0
  if(count>k.paidLoads){k.paidLoads=count;$z(k.jugs += $adds(1));$z(k.cans += $adds(1));flash('6 PACKED · +1 WATER +1 SHINE',tape.valve);until=time.now+1.65}
 }
 let supplyLine=(k.crown?'CROWN · ½ BOILER USE · ':'')+'DRINK '+Math.ceil(k.thirst)+'% · WATER '+k.jugs+' · SHINE '+k.cans+' · JUNK '+k.junk+(ride?'':' · ALOE '+k.sap)
 if(ride&&offset!==2)supplyLine+=' · TANK '+Math.ceil(m.fuel)+'% · BOILER '+Math.ceil(m.water)+'%'
 if(counts.lastSupply!==supplyLine){counts.lastSupply=supplyLine;counts.text=supplyLine.replace(/ (\d+)/g,'\u00a0$1')}
 let line=''
 if(goal&&!ride){const a=Math.atan2(goal.at.x-at.x,at.z-goal.at.z)+mainCamera.rotation.y;line='↑↗→↘↓↙←↖'[(Math.round(a*4/Math.PI)%8+8)%8]+' '+hint+'  '+Math.ceil(dest)+'m'}
 if(canReturn)line='RETURN TO WALKER'
 if(animal&&!catchable){const a=Math.atan2(animal.at.x-at.x,at.z-animal.at.z)+mainCamera.rotation.y;line='↑↗→↘↓↙←↖'[(Math.round(a*4/Math.PI)%8+8)%8]+(animal.skitter.snake?' SNAKE ':' LIZARD ')+Math.ceil(gap)+'m'}
 let route='',waypoint=null
 if(run&&depot){
  const guide=freightGuide(p,run,depot,at,ride,m.model,dock,aloe,ad,cargo,cd)
  route=guide.text;waypoint=guide.target
  if(run.day)route=route+' · DAILY '+(k.stamps<3?k.stamps+'/3':' +4m')
  if(!field)route+='  /  '+ticket(k,run)
  line=''
 }else if(first&&!live(first)&&range(first)<3.25){
  route=risingText(first.signal)
 }else if(first&&hd>=3.25){
  route=arrowTo(first)+'  '+(live(first)?'EXCHANGE':'LIFT RISING')+'  '+Math.ceil(range(first))+'m'
 }else if(ride&&hd<5)route='EXIT TO TRADE'
 if(coil){
  const guide=crownGuide(ride,courier,install,relay,at,radius)
  route=guide.text;waypoint=guide.target
 }else if(k.crown&&time.now<p.crownUntil)route='ALL WALKERS · 50% LESS WATER'
 else if(k.crown&&!run)route=posted(k)
 if(mate&&dock)route="CREW · READY TO DELIVER"
 else if(readyHand&&run)route=boostRange+"m · "+route
 if(ride&&m.driver===me){
  const {target,prompt:hint}=guidance(p,b,waypoint)
  route=hint||route
  reflect(b,hasTrail(run,courier)||mate?target:null,!!mate)
 }
 else reflect(b,null)
 if(route){navigation=route;if(!active)line=''}
 const showAloe=!route&&aloe&&(ride||near!==aloe)&&(ride||build||!k.sap||ad<15)
 if(!field){if(nav.text!==navigation)nav.text=navigation;tracker.class=showAloe?'':'off'}
 let mark=''
 if(showAloe){
 mark=arrowTo(aloe)+'  ALOE  '+Math.ceil(ad)+'m'+(ride&&ad<7?' · EXIT TO PICK':'')
 if(!field&&tracker.text!==mark)tracker.text=mark
 if(hint==='ALOE'&&!k.cans&&!animal)line=''
 }
 const prompt=time.now<until?msg:active?(pointer.touch?'':build&&!fill&&!returning?'Q  ':'F  ')+label:near?label:ride?(m.water<12?'NEED BOILER WATER':m.fuel<12?'NEED SHINE':''):line
 if(!field&&action.text!==prompt)action.text=prompt
 const promptClass=!prompt?'off':active?'':'hint'
 if(field){
  const cab=ride&&mainCamera?.eye?.bridge
  const low=k.thirst<20||ride&&(m.fuel<20||m.water<20)
  pocket.class=low?'low':''
  const read=(ride&&k.freight&&(m.water<=0||m.fuel<=0)?'CRAWL · ':'')+(ride?'TANK '+Math.ceil(m.fuel)+' · BOILER '+Math.ceil(m.water):'DRINK '+Math.ceil(k.thirst)+'%  ·  JUNK '+k.junk)+'   '+(opened?'−':'+')
  if(pocket.text!==read)pocket.text=read
  counts.class=opened?'pack':'off'
  if(opened)counts.text=(counts.lastSupply+'  ·  '+(run?ticket(k,run)+'  ·  ':'')+navigation).replace(/ (\d+)/g,'\u00a0$1')
  else if(counts.wasOpen)counts.lastSupply=''
  counts.wasOpen=opened
  nav.class='off'
  const flashNow=time.now<until
  const note=route&&ride?route:flashNow?msg:route?route:!active&&prompt?prompt:hd<5?navigation:showAloe?mark:ride&&!cab?Math.round(Math.abs(m.speed*3.6))+' km/h':''
  tracker.class=note&&!opened?'note':'off';if(tracker.text!==note)tracker.text=note
  action.class=active?'tool':'off';if(active)action.text=(pointer.touch?'':build&&!fill&&!returning?'Q  ':'F  ')+label
  pour.class=canPour?'tool':'off';pour.text=(pointer.touch?'':'R  ')+'BOILER +50'
  boot.class=canKick?'tool':'off'
 }else if(action.class!==promptClass)action.class=promptClass;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

const beacon=$spawnAt($s26, {press:{},text:'',style:`position:absolute;top:calc(env(safe-area-inset-top) + 19px);left:50%;transform:translateX(-50%);padding:5px 10px;background:#201c20ed;color:#ffd274;border:1px solid #e0ad52;border-radius:2px;white-space:nowrap;font:16px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";letter-spacing:0px;pointer-events:auto;&.off{display:none}`})
$run.rule=2;on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{
 const cam=mainCamera
 const p=cam?.eye?.own
 const b=riding(p)
 if(beacon.style===undefined)return
 $run.rule=2;if((compact()&&opened)||!b||!p?.kit||p.kit.below||p.walk.aboard||b.drive.driver===me){beacon.class='off';return}
 const close=Math.hypot(b.at.x-p.at.x,b.at.z-p.at.z)<10
 const x=b.at.x-(close?3.7*Math.sin(b.drive.heading):0),z=b.at.z-(close?3.7*Math.cos(b.drive.heading):0)
 const a=Math.atan2(x-cam.at.x,cam.at.z-z)+cam.rotation.y
 const angle=Math.atan2(Math.sin(a),Math.cos(a)),d=Math.ceil(Math.hypot(x-p.at.x,z-p.at.z))
 const span=Math.atan(Math.tan(cam.camera*.5)*canvas.width/canvas.height)
 const edge=Math.min(.95,Math.max(-.95,angle/span))
 const px=Math.round(canvas.width*.5+edge*Math.max(0,canvas.width*.5-(compact()?pointer.touch?124:174:104)))
 const arrow=Math.abs(angle)<.13?'▼':angle>0?'▶':'◀'
 const label=(close?'WALKER · HATCH ':'WALKER ')+d+'m'
 beacon.text=angle<-.13?arrow+'  '+label:label+'  '+arrow
 const key=(compact()?'hand':'pos')+px
 if(beacon.class!==key){beacon.class=key;beacon.style=`position:absolute;top:calc(env(safe-area-inset-top) + ${compact()?55:19}px);left:${px}px;transform:translateX(-50%);padding:5px 10px;background:#201c20ed;color:#ffd274;border:1px solid #e0ad52;border-radius:2px;white-space:nowrap;font:16px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";letter-spacing:0px;pointer-events:auto;&.off{display:none}`};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}})

import {riding} from "./personalRigs.js"

import {earn} from "./feats.js"


function navigatorSeat(p,m,at,field,readyHand,b){const $r=$run.rule,$t=$run.thing;try{
  const k=p.kit
  const pilot=[...$havingAt($s27, 'walk','kit')].find(q=>q.player===m.driver)
  const bag=pilot?.kit,r=bag&&job(bag),high=needsCoil(bag)
  const target=crewGoal(b)
  $run.rule=2;reflect(b,hasTrail(r,high)?target:null)
  const distance=high?Math.hypot(at.x+254,at.z+15):Infinity,crest=high&&summit(m,at,distance)
  const hauling=r&&!loaded(bag,r)
  const loadedSeat=r&&!hauling
  let lift=null
  if(loadedSeat)for(const t of $havingAt($s28, 'signal','at'))if(t.signal.site===r.site)lift=t
  const meters=lift?Math.hypot(at.x-lift.at.x,at.z-lift.at.z):Infinity
  const dockNow=lift&&meters<11&&live(lift)
  if(lift&&(action.press.pressed||k.use.pressed)){
   k.dockSite=r.site
   if(dockNow)k.crewDock=time.now
   else k.crewCall=time.now
   sound(tape.load)
  }
  const enabled=crest||hauling
  if(enabled&&(action.press.pressed||k.use.pressed)&&time.now-k.haulAt>.4){k.haulAt=time.now;sound(tape.load)};$run.rule=$r;
  if(m.grabAt>m.admit&&m.grabAt!==p.seenGrab&&time.now-m.grabAt<1){
   p.seenGrab=m.grabAt
   grab(m.grabKind,m.grabCount)
  }
  const mark=crewPay(p,m)
  if(mark!==null){
   if(mark)msg=mark
   else flash('CREW · +1 WATER +1 SHINE',tape.valve)
   until=time.now+3
  }
  const status=target?.bypass?around(at,target):target?.at&&r?arrow(at,target)+" "+seatStatus(bag,r,hauling,crest,distance):(time.now<until?msg:seatStatus(bag,r,hauling,crest,distance))
  $run.rule=2;tracker.class=field?'note':'off';$run.rule=$r;
  nav.class=field?'off':''
  $run.rule=2;tracker.text=status
  nav.text=status
  counts.class=boot.class=pour.class='off'
  pocket.class=field?'':'off';$run.rule=$r;
  if(field){$run.rule=2;pocket.text='CREW · WATER '+k.jugs+' · SHINE '+k.cans;$run.rule=$r;}
  let label='WINCH '+boostRange+'m'
  if(lift)label=dockNow?'DELIVER':time.now-k.crewCall<5?'CALLED · '+Math.ceil(meters)+'m':live(lift)?'HOLD LIFT':'CALL LIFT'
  else if(crest)label='FIT COIL'
  else if(readyHand)label=boostRange+'m · '+Math.ceil(boostSeconds-time.now+k.haulAt)+'s'
  $run.rule=2;action.class=(enabled||lift)?(field?'tool':''):'off'
  action.text=(pointer.touch?'':'F  ')+label;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function seatStatus(bag,r,hauling,crest,distance){
 if(r){
  if(!hauling)return r.name+' · LOAD READY'
  const junk=Math.min(bag.junk,r.junk)+'/'+r.junk+' JUNK'
  const aloe=Math.min(bag.sap,r.sap)+'/'+r.sap+' ALOE'
  return (r.day?'DAILY ':'')+r.name+' · '+junk+' · '+aloe
 }
 if(crest)return 'POWER THE MIRROR'
 if(needsCoil(bag))return 'CROWN · '+Math.ceil(distance)+'m'
 return bag?.crown?'CROWN LIT':'NAVIGATOR · NO FREIGHT'
}

function lightCrown(p,m,mate,signal){
 if(mate)receipt(m)
 m.prizeId=4
 salute('CROWN',4,0)
 p.kit.crown=true
 m.water=100
 m.fuel=100
 signal.pulled=time.now
 signal.up=time.now
 signal.down=time.now+3600
 earn(p,'crown','Ibex lit the Crown above Flint')
 page.breather()
 flash('CROWN LIT · FULL TANK & BOILER',tape.seat)
 until=time.now+3
 p.crownUntil=time.now+13
};$run.rule=3;

;$run.rule=2;$module("kit.js",$m,{"step":"each","game":true});
