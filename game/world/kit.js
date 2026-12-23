import{changedAt as $changedAt,destroy,goneAt as $goneAt,havingAt as $havingAt,module as $module,on,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{canvas,pointer}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./kit.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("kit.js",12,0),$s1=$site("kit.js",13,1),$s2=$site("kit.js",14,2),$s3=$site("kit.js",15,3),$s4=$site("kit.js",16,4),$s5=$site("kit.js",17,5),$s6=$site("kit.js",18,6),$s7=$site("kit.js",19,7),$s8=$site("kit.js",30,8),$s9=$site("kit.js",31,9),$s10=$site("kit.js",34,10),$s11=$site("kit.js",50,11),$s12=$site("kit.js",51,12),$s13=$site("kit.js",52,13),$s14=$site("kit.js",53,14),$s15=$site("kit.js",56,15),$s16=$site("kit.js",58,16),$s17=$site("kit.js",80,17),$s18=$site("kit.js",91,18),$s19=$site("kit.js",109,19),$s20=$site("kit.js",126,20),$s21=$site("kit.js",135,21),$s22=$site("kit.js",174,22),$s23=$site("kit.js",203,23);import {take} from "./deck.js"
import {live} from "./signal.js"
import {market,descend,types,pay} from "./market.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
import {height} from "./land/land.js"
export const schema={requested:'u8',fitted:'u16[4]',shelf:'u16',reserve:'bool',brew:'f32',boilKey:'button',legKey:'button',deckKey:'button',benchKey:'button',frameKey:'button',frames:'u8',ordered:'u8',perks:'u8',draw:'u8',below:'u8',home:'position',thirst:'f32',jugs:'u16',valves:'u16',cells:'u16',gauges:'u16',flasks:'u16',coils:'u16',roll:'u16',round:'u16',deals:'u16',one:'button',two:'button',three:'button',four:'button',five:'button',leave:'button',pour:'button',kick:'button',jerky:'u16',use:'button',junk:'u16',sap:'u16',cans:'u16'}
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
panel.children=[nav,pour,boot,tracker,action,counts]
let until=0,msg=''
function flash(text,clip){msg=text;until=time.now+1.1;sound(clip,null,{gain:.55})}



const kickBins=new Map()
let kicksReady=false
function nearbyStones(x,z){
 let invalid=!kicksReady
 for(const t of $changedAt($s8, 'quarry','at','size')){invalid=true;break}
 for(const t of $goneAt($s9, 'quarry')){invalid=true;break}
 if(invalid){
  kickBins.clear();kicksReady=true
  for(const t of $havingAt($s10, 'quarry','at','size')){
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
 for(const t of $changedAt($s11, 'salvage','at')){newTools=true;break}
 for(const t of $goneAt($s12, 'salvage')){newTools=true;break}
 for(const t of $changedAt($s13, 'thorn','at')){newHerbs=true;break}
 for(const t of $goneAt($s14, 'thorn')){newHerbs=true;break}
 if(newTools){
  stills.length=0
  for(const t of $havingAt($s15, 'salvage','at')){if(t.salvage.kind===3)stills.push(t);}
 }
 if(newHerbs){herbs.length=0;for(const t of $havingAt($s16, 'thorn','at'))if(t.thorn===4&&t.at.y> -45)herbs.push(t)}
 listsReady=true
}
export function step(p,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(p.player!==me)return
 $run.rule=2;for(let i=0;i<4;i++)if(p.kit.fitted[i])p.kit.fitted[i]=0
 if(p.kit.shelf)p.kit.shelf=0
 if(p.kit.reserve)p.kit.reserve=false
 if(p.kit.brew)p.kit.brew=0
 if(surfaceHUD.class!==(p.kit.below?'underground':''))surfaceHUD.class=p.kit.below?'underground':'';if(market(p))return
 const b=riding(p)
 if(!b)return
 const m=b.drive,k=p.kit,ride=m.driver===me||p.walk.aboard,at=ride?b.at:p.at
 const offset=ride&&mainCamera?.eye?.bridge?2:ride&&canvas.width>=760
 if(offset===2&&panel.offsetHUD!==2){panel.offsetHUD=2;panel.style=cabPanel}
 if(panel.offsetHUD!==offset){panel.offsetHUD=offset;panel.style=offset?drivingPanel:basePanel}
 let part=null,pd=3.25,near=null,dist=2.65,goal=null,dest=Infinity,label='',hint=''
 let still=null,sd=Infinity,hole=null,hd=Infinity
 const range=t=>Math.hypot(t.at.x-at.x,t.at.z-at.z,t.at.y-at.y)
 supplies()
 if(!ride)for(const t of stills)if(t.at&&t.salvage?.kind===3){const d=range(t);if(d<sd){still=t;sd=d}}
 let refuge=null,rd=Infinity
 for(const t of $havingAt($s17, 'signal','at')){const d=range(t);if(d<rd){refuge=t;rd=d}if(d<hd&&live(t)){hole=t;hd=d}}
 const needPot=sd>24
 function consider(t,name,needed,ready){if(!needed&&(ride||!ready))return;const d=range(t);if(needed&&d<dest){goal=t;dest=d;hint=name}if(!ride&&ready&&d<dist){dist=d;near=t;label=name}}
 let aloe=null,ad=Infinity
 for(const t of herbs)if(t.thorn===4&&t.at&&t.at.y>-45){
 const dx=t.at.x-at.x,dz=t.at.z-at.z,dy=ride?0:t.at.y-at.y
 const squared=dx*dx+dz*dz+dy*dy
 if(squared<ad){ad=squared;aloe=t}
 }
 ad=Math.sqrt(ad)
 if(!ride&&aloe)consider(aloe,'ALOE',!k.sap,true)
 if(!ride)for(const t of $havingAt($s18, 'salvage','at')){
 const s=t.salvage
 if(s.kind===4)continue
 if(t.loose&&time.now>=s.ready&&range(t)<pd){part=t;pd=range(t)}
 if(s.kind!==3){if(!ride&&(!needPot||k.junk>=3)&&(Math.abs(t.at.x-at.x)>dist||Math.abs(t.at.z-at.z)>dist))continue;if(time.now>=s.ready)consider(t,'TAKE '+types[s.kind>=5?s.kind-2:s.kind],needPot&&k.junk<3,true);continue}
 const boiling=s.batch&&time.now<s.ready
 consider(t,s.batch?boiling?'DISTILLING '+Math.ceil(s.ready-time.now)+'s':'TAKE SHINE':'DISTILL ALOE',s.batch||k.sap>0,s.batch||k.sap>0)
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
 for(const t of $havingAt($s19, 'skitter','at'))if(range(t)<gap&&time.now-t.skitter.born<9){gap=range(t);animal=t}
 }
 const catchable=animal&&gap<2.05&&time.now-animal.skitter.born>.45
 const pot=still&&sd<2.25
 const canKick=pot||rock&&!(rock.burrow>time.now)&&!animal
 boot.class=canKick?'':'off';boot.text=(pointer.touch?'':'Q  ')+(pot?'KICK STILL':'KICK ROCK')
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
   $spawnAt($s20, {at:[1,x,y+lift,z],rotation:[0,yaw,0],size:[scale,scale,scale],salvage:{kind,ready:time.now+duration+.21},loose:{x,y:y+lift,z,dx:reach*Math.sin(yaw),dz:reach*Math.cos(yaw),yaw,start:time.now,duration}})
  }
  return
 }
 rock.burrow=time.now+3
 const heading=Math.atan2(at.x-rock.at.x,at.z-rock.at.z),side=$random()<.5?-1:1
 const a=heading+side*1.53,x=at.x-.46*Math.sin(heading)-.62*Math.sin(a),z=at.z-.46*Math.cos(heading)-.62*Math.cos(a)
 flash('EMPTY ROCK',tape.stone);sound(tape.load,null,{gain:.25})
 if($random()<.55){const snake=$random()<.5
 $spawnAt($s21, {at:[1,x,height(1,x,z),z],size:[1,1,1],rotation:[0,a,0],skitter:{snake,born:time.now,heading:a},ends:time.now+10})
 flash(snake?'SNAKE!':'LIZARD!',tape.scrub);until=time.now+.42}
 }
 if(!ride&&ad<2.65){near=aloe;label='ALOE'}
 if(catchable){near=animal;label='CATCH '+(animal.skitter.snake?'SNAKE':'LIZARD')}

 if(part){near=part;label='TAKE '+types[part.salvage.kind>=5?part.salvage.kind-2:part.salvage.kind]+' · +1 JUNK'}
 if(!ride&&hd<3.25){near=hole;label='PULL LATCH · DESCEND'}
 const arrowTo=t=>['↑','↗','→','↘','↓','↙','←','↖'][((Math.round((Math.atan2(t.at.x-at.x,at.z-t.at.z)+mainCamera.rotation.y)*4/Math.PI)%8)+8)%8]
 let navigation=hd<5?'MIRROR LIFT':'WATCH FOR MIRROR FLASHES'
 if(ride&&offset!==2)navigation+=hd<5?' · EXIT TO TRADE':'  ·  '+Math.round(Math.abs(m.speed*3.6))+' km/h'
 if(!p.walk.aboard&&(p.walk.move.forward||p.walk.move.right))k.thirst=Math.max(0,k.thirst-dt*(ride?.24:.46)*(k.perks&1?.5:1))
 if(k.thirst<15&&k.jugs){$z(k.jugs -= $adds(1));k.thirst=100;flash('DRANK WATER',tape.valve)}
 if(!p.walk.aboard&&k.thirst<=0&&refuge){k.thirst=100;k.draw=k.perks=k.junk=k.valves=k.cells=k.gauges=k.flasks=k.coils=k.sap=k.cans=k.deals=0;k.roll=Math.floor($random()*3);if(ride){m.driver=null;m.speed=0;m.parked=true;m.exitAt=time.now-4;p.walk.hiddenCab=false}p.at=[1,refuge.at.x+2,refuge.at.y+1,refuge.at.z];flash('RESCUED · LOST PACK',tape.vent);until=time.now+3;return}
 if(nav.text!==navigation)nav.text=navigation
 const canPour=!p.walk.aboard&&k.jugs>0&&(ride||range(b)<7)&&m.water<=50
 pour.class=canPour?'':'off';pour.text=(pointer.touch?'':'R  ')+'BOILER +50% WATER'
 if(canPour&&(k.pour.pressed||pour.press.pressed)){$z(k.jugs -= $adds(1));m.water=Math.min(100,m.water+50);flash('BOILER FILLED',tape.valve)}
 const build=!canKick&&!ride&&needPot&&k.junk>=3&&!near
 const fill=!p.walk.aboard&&!part&&k.cans>0&&(ride||range(b)<7)&&m.fuel<=50&&!near
 if(fill)label='ADD SHINE';else if(build)label='BUILD STILL · 3 JUNK'
 const canReturn=!ride&&p.at.space===1&&range(b)>=7&&k.cans>0&&m.fuel<=50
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
 const active=!!(returning||near||fill||build)&&!(near?.salvage?.batch&&time.now<near.salvage.ready)
 if(active&&((build&&!fill?k.kick.pressed:k.use.pressed)||action.press.pressed)){
 if(near===hole&&hole){hole.signal.pulled=time.now;descend(p,hole);return}
 else if(catchable&&!part){destroy(animal);$z(k.jerky += $adds(1));flash('+1 JERKY',tape.scrub)}
 else if(fill){$z(k.cans -= $adds(1));m.fuel=Math.min(100,m.fuel+50);flash('SHINE  '+Math.ceil(m.fuel)+'%',tape.valve)}
 else if(build){const a=mainCamera.rotation.y,x=at.x-1.55*Math.sin(a),z=at.z-1.55*Math.cos(a);pay(k,3);$spawnAt($s22, {salvage:{kind:3},at:[1,x,height(1,x,z),z],rotation:[0,a,0],size:[1,1,1]});flash('STILL BUILT',tape.seat)}
 else if(near.thorn===4){near.regrow=time.now+60;near.thorn=3;$z(k.sap += $adds(1));flash('+1 ALOE',tape.scrub)}
 else{const s=near.salvage
 if(s.kind<3||s.kind>=5){const amount=near.loose?1:k.perks&2?2:1;s.ready=time.now+90;flash(take(k,s.kind,amount),tape.seat);if(near.loose)destroy(near)}
 else if(s.batch){s.batch=false;$z(k.cans += $adds(1));flash('+1 SHINE',tape.valve)}
 else{$z(k.sap -= $adds(1));s.batch=true;s.ready=time.now+5;flash('BOILER LIT',tape.load);near.brewSound=sound('cdn/sfx-small-copper-kettle-bubbling-liquid-and-steam-whistle-five-seconds.mp3',near,{gain:.4})}
 }
 }
 let supplyLine='DRINK '+Math.ceil(k.thirst)+'% · WATER '+k.jugs+' · SHINE '+k.cans+' · JUNK '+k.junk+(ride?'':' · ALOE '+k.sap)
 if(ride&&offset!==2)supplyLine+=' · TANK '+Math.ceil(m.fuel)+'% · BOILER '+Math.ceil(m.water)+'%'
 if(counts.lastSupply!==supplyLine){counts.lastSupply=supplyLine;counts.text=supplyLine.replace(/ (\d+)/g,'\u00a0$1')}
 let line=''
 if(goal&&!ride){const a=Math.atan2(goal.at.x-at.x,at.z-goal.at.z)+mainCamera.rotation.y;line='↑↗→↘↓↙←↖'[(Math.round(a*4/Math.PI)%8+8)%8]+' '+hint+'  '+Math.ceil(dest)+'m'}
 if(canReturn)line='RETURN TO WALKER'
 if(animal&&!catchable){const a=Math.atan2(animal.at.x-at.x,at.z-animal.at.z)+mainCamera.rotation.y;line='↑↗→↘↓↙←↖'[(Math.round(a*4/Math.PI)%8+8)%8]+(animal.skitter.snake?' SNAKE ':' LIZARD ')+Math.ceil(gap)+'m'}
 const showAloe=aloe&&(ride||near!==aloe)&&(ride||build||!k.sap||ad<15)
 tracker.class=showAloe?'':'off'
 if(showAloe){
 const bearing=Math.atan2(aloe.at.x-at.x,at.z-aloe.at.z)+mainCamera.rotation.y
 const arrow=['↑','↗','→','↘','↓','↙','←','↖'][((Math.round(bearing*4/Math.PI)%8)+8)%8]
 tracker.text=arrow+'  ALOE  '+Math.ceil(ad)+'m'+(ride&&ad<7?' · EXIT TO PICK':'')
 if(hint==='ALOE'&&!k.cans&&!animal)line=''
 }
 const prompt=time.now<until?msg:active?(pointer.touch?'':build&&!fill&&!returning?'Q  ':'F  ')+label:near?label:ride?(m.water<12?'NEED BOILER WATER':m.fuel<12?'NEED SHINE':''):line
 if(action.text!==prompt)action.text=prompt
 const promptClass=!prompt?'off':active?'':'hint'
 if(action.class!==promptClass)action.class=promptClass;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

const beacon=$spawnAt($s23, {press:{},text:'',style:`position:absolute;top:calc(env(safe-area-inset-top) + 19px);left:50%;transform:translateX(-50%);padding:5px 10px;background:#201c20ed;color:#ffd274;border:1px solid #e0ad52;border-radius:2px;white-space:nowrap;font:16px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";letter-spacing:0px;pointer-events:auto;&.off{display:none}`})
$run.rule=2;on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{
 const cam=mainCamera
 const p=cam?.eye?.own
 const b=riding(p)
 if(beacon.style===undefined)return
 $run.rule=2;if(!b||!p?.kit||p.kit.below||p.walk.aboard||b.drive.driver===me){beacon.class='off';return}
 const close=Math.hypot(b.at.x-p.at.x,b.at.z-p.at.z)<10
 const x=b.at.x-(close?3.7*Math.sin(b.drive.heading):0),z=b.at.z-(close?3.7*Math.cos(b.drive.heading):0)
 const a=Math.atan2(x-cam.at.x,cam.at.z-z)+cam.rotation.y
 const angle=Math.atan2(Math.sin(a),Math.cos(a)),d=Math.ceil(Math.hypot(x-p.at.x,z-p.at.z))
 const span=Math.atan(Math.tan(cam.camera*.5)*canvas.width/canvas.height)
 const edge=Math.min(.95,Math.max(-.95,angle/span))
 const px=Math.round(canvas.width*.5+edge*Math.max(0,canvas.width*.5-104))
 const arrow=Math.abs(angle)<.13?'▼':angle>0?'▶':'◀'
 const label=(close?'WALKER · HATCH ':'WALKER ')+d+'m'
 beacon.text=angle<-.13?arrow+'  '+label:label+'  '+arrow
 const key='pos'+px
 if(beacon.class!==key){beacon.class=key;beacon.style=`position:absolute;top:calc(env(safe-area-inset-top) + 19px);left:${px}px;transform:translateX(-50%);padding:5px 10px;background:#201c20ed;color:#ffd274;border:1px solid #e0ad52;border-radius:2px;white-space:nowrap;font:16px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";letter-spacing:0px;pointer-events:auto;&.off{display:none}`};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}})

import {riding} from "./personalRigs.js";$run.rule=3;

;$run.rule=2;$module("kit.js",$m,{"step":"each","game":true});
