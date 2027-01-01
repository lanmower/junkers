import{mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{page,pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./workshop.js";$run.rule=3;const $s0=$site("workshop.js",7,0),$s1=$site("workshop.js",8,1),$s2=$site("workshop.js",10,2),$s3=$site("workshop.js",15,3),$s4=$site("workshop.js",19,4),$s5=$site("workshop.js",22,5),$s6=$site("workshop.js",39,6),$s7=$site("workshop.js",75,7),$s8=$site("workshop.js",78,8);import {medallions} from "./modArt.js"
import {types,ownsFrame,nextFrame} from "./chassis.js"
import {labels,fees,sockets,start,finish,tags,readPart,insert,fitCab} from "./catalogue.js"
import {present,clearStand} from "./turntable.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
const text=(style)=>$spawnAt($s0, {text:'',style})
const button=(style)=>$spawnAt($s1, {text:'',press:{},style:style+';&:hover{border-color:#ffe3a1}&:active{background:#996438;color:#fff}&.hide{display:none}'})
const brass='background:#2b2630;color:#ffdf97;border:1px solid #996239;text-align:center;padding:8px 5px;'
const row=(children)=>$spawnAt($s2, {style:'display:flex;gap:4px;align-items:stretch;',children})
const frame=button(brass+'flex:1;'),leave=button(brass+'background:#53342e;'),flip=button(brass)
const tabs=sockets.map(()=>button(brass+'flex:1;&.hot{background:#ffd57a;color:#211923}'))
const choices=[0,1,2,3].map(()=>button('text-align:left;padding:6px 8px;border:1px solid #4c4c53;color:#ebdebf;background:#212833;&.chosen{background:#523328;border-color:#ffd074;color:#ffdc8c}@media(max-height:520px){padding:3px 5px}'))
const copy=text('color:#a7ddd5;flex:1;align-self:center;white-space:normal;')
const portrait=$spawnAt($s3, {style:'display:none'})
const apply=button(brass+'color:#191725;background:#ffcf68;flex:1;border-bottom:3px solid #a65b29;')
const pack=text('color:#ffde94;text-align:center;align-self:center;padding:0 5px')
const line=text('text-align:center;color:#ffda8a;')
const drawer=$spawnAt($s4, {scroll:{},style:`max-height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 14px);overflow-y:auto;& > *{flex-shrink:0}@media(max-width:580px){max-height:calc(100% - 182px - env(safe-area-inset-top) - env(safe-area-inset-bottom))}position:absolute;display:flex;flex-direction:column;gap:5px;top:50%;transform:translateY(-50%);right:calc(env(safe-area-inset-right) + 14px);width:314px;padding:9px;background:#141823f5;border:2px solid #a36434;box-shadow:0 4px 0 #17141e;font:15px/18px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";&.hide{display:none}@media(max-width:800px){width:266px;font-size:13px;line-height:15px;padding:6px;gap:3px;right:calc(env(safe-area-inset-right) + 6px)}@media(max-width:580px){top:auto;right:calc(env(safe-area-inset-right) + 6px);left:6px;bottom:calc(env(safe-area-inset-bottom) + 172px);width:auto;font-size:12px;line-height:14px;transform:none;}@media(max-height:520px){font-size:12px;line-height:14px;gap:2px;padding:4px;& > *{min-height:0}}right:calc(env(safe-area-inset-right) + 76px);@media(max-width:580px){right:calc(env(safe-area-inset-right) + 68px)} `,class:'hide',children:[row([frame,flip,leave]),row(tabs),...choices,row([portrait,copy]),row([pack,apply]),line]})
const tour=button('position:absolute;top:calc(env(safe-area-inset-top) + 14px);left:50%;transform:translateX(-50%);font:15px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";'+brass)
tour.class='hide'
const shutter=$spawnAt($s5, {style:'position:absolute;inset:0;&.closed{display:none}',class:'closed',children:[drawer]})
let stowed=false,here=false,open=true,model=0,slot=0,sel=1,yaw=0,rotateTo=.6,until=0
function select(k){stowed=false;sel=readPart(k,model,slot)||start[slot];rotateTo=slot===2?-1.2:slot===1?.56:1.14;until=0}
function settle(p){const $r=$run.rule,$t=$run.thing;try{p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;p.rotation.y=0;$run.rule=2;if(mainCamera?.eye){mainCamera.eye.look.turn=0;mainCamera.eye.look.tilt=0};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
export function enterShop(p){
 const k=p.kit
 p.at=[2,24,2.26,9.95];settle(p);here=false
}
function setMessage(t){line.text=t;until=time.now+1.45}
export function shop(p,pay){const $r=$run.rule,$t=$run.thing;try{
 const k=p.kit
 $run.rule=2;if(!k.below||p.at.space!==2||p.at.x<10){
  shutter.class='closed';tour.class='hide';p.shopActive=false
  if(here){clearStand();drawer.class=tour.class='hide';here=false}
  return false
 }
 if(!here){here=true;slot=0;open=true;model=k.requested?k.requested-1:k.ordered||0;yaw=.18
  if(!k.requested&&!k.ordered)for(const t of $havingAt($s6, 'drive'))if(t.player===me&&ownsFrame(k,t.drive.model))model=t.drive.model
  select(k)
 }
 if(k.leave.pressed||leave.press.pressed){p.at=[2,2.2,.91,-.03];settle(p);p.shopActive=false;shutter.class='closed';drawer.class=tour.class='hide';clearStand();here=false;sound(tape.seat);return true}
 if(k.benchKey.pressed||tour.press.pressed||flip.press.pressed){open=!open;sound(tape.seat);if(open)select(k)}
 shutter.class=open?'':'closed';drawer.class='';tour.class=open?'hide':'';tour.text=pointer.touch?'OPEN BENCH':'T  BENCH   /   E  MARKET'
 p.shopActive=open
 if(mainCamera?.eye&&!pointer.touch)mainCamera.eye.look.locked=!open
 if(open){
  if(frame.press.pressed||k.frameKey.pressed){model=nextFrame(k,model);select(k);sound(tape.load);if(!model&&!(k.frames&14))setMessage('BRAM SELLS MORE FRAMES')}
  frame.text=(pointer.touch?'':'C  ')+types[model].name+'  ›';leave.text=(pointer.touch?'':'E  ')+'MARKET';flip.text=(pointer.touch?'':'T  ')+'WALK'
  for(let i=0;i<3;i++)if(tabs[i].press.pressed||k[['boilKey','legKey','deckKey'][i]].pressed){slot=i;select(k);sound(tape.seat)}
  for(let i=0;i<3;i++){tabs[i].class=i===slot?'hot':'';tabs[i].text=(pointer.touch?'':['Z  ','X  ','B  '][i])+sockets[i]+(readPart(k,model,i)?'+':'')}
  const current=readPart(k,model,slot)
  for(let i=0;i<4;i++){
   const id=start[slot]+i,c=choices[i]
   if(id>finish[slot]){c.class='hide';continue}
   if(c.press.pressed||k[['one','two','three','four'][i]].pressed){stowed=false;sel=id;until=0;sound(tape.seat,null,{rate:.92+i*.11})}
   c.text=(sel===id?'› ':'')+(pointer.touch?'':(i+1)+'  ')+labels[id]+'   '+(current===id?'FITTED':k.shelf&(1<<id)?'OWNED':fees[id]+' JUNK')
   c.class=sel===id?'chosen':''
  }
  const refill=sel===10&&!k.reserve&&(k.shelf&(1<<10))&&current===10
  const cost=refill?1:k.shelf&(1<<sel)?0:fees[sel]
  if(portrait.lastIcon!==sel){portrait.lastIcon=sel;portrait.style='width:64px;height:55px;flex-shrink:0;background:center/contain no-repeat url("'+medallions[sel]+'");image-rendering:pixelated;@media(max-height:520px){width:47px;height:36px}'}
  copy.text=pointer.touch?tags[sel].replace(/^[ZXB] · /,''):tags[sel];pack.text=k.junk+' JUNK'
  const missing=cost-k.junk
  apply.text=(pointer.touch?'':'F  ')+(missing>0?'NEED '+missing+' MORE':refill?'REFILL · 1 JUNK':current===sel?'REMOVE':cost?'BUY + FIT':'FIT')
  if(k.use.pressed||apply.press.pressed){
   if(missing>0){setMessage('SALVAGE JUNK AT WRECKS');sound(tape.stone)}else{
    if(cost)pay(k,cost)
    if(sel===10&&cost)k.reserve=true
    k.shelf|=1<<sel
    stowed=!refill&&current===sel
    if(!refill)insert(k,model,slot,current===sel?0:sel)
    p.shopBolt=time.now;p.shopSlot=slot;
    if(p.filingsHot?.at)destroy(p.filingsHot)
    p.filingsHot=$spawnAt($s7, {at:[2,20.12,1.36,2.74],filings:{hot:0},passable:true,ends:time.now+1.29})
    if(!refill&&current!==sel&&readPart(k,model,0)&&readPart(k,model,1)&&readPart(k,model,2)&&!p.outfitted){page.moment('Three mounts on my '+types[model].name,5,3);p.outfitted=true}k.ordered=model;k.requested=model+1
    setMessage(refill?'RESERVE SEALED':current===sel?'STOWED IN TOOL CHEST':'FITTED · BOARD TO DRIVE')
    for(const b of $havingAt($s8, 'drive')){$run.thing=b;if(b.player===me&&!b.drive.driver&&b.drive.model===model)fitCab(b.drive,k);};$run.thing=$t;
   }
  }
  if(time.now>=until)line.text='THE COPPERWORKS   /   '+(stowed?'STOWED':sel===current?'INSTALLED':'PREVIEW')
 }
 if(p.filingsHot?.filings)p.filingsHot.filings.hot=time.now-p.shopBolt
 const now=time.now,dt=Math.min(.1,Math.max(0,now-(p.lastShow??now)));p.lastShow=now
 yaw+=Math.atan2(Math.sin(rotateTo-yaw),Math.cos(rotateTo-yaw))*(1-Math.exp(-dt*5))
 present(p,model,yaw,open&&!stowed?sel:0,slot)
 return true
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("workshop.js",$m,{"game":true});
