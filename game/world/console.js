import{mainCamera}from"../../spawn/draw/gpu.mjs";import{canvas,pointer}from"../../spawn/device/device.mjs";import{module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./console.js";$run.rule=3;const $s0=$site("console.js",5,0);import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
let detent=0,spinRate=0
import {cabin,stowCab} from "./carriage.js"
function pad(left,top,w,h,label){return $spawnAt($s0, {text:label,press:{},style:`pointer-events:auto;position:absolute;left:${left}%;top:${top}%;width:${w}%;height:${h}%;display:flex;align-items:center;justify-content:center;color:#ffdd97;text-shadow:1px 2px 2px black;font:bold 15px monospace;&:active{color:#a3fffb}`})}
const L=pad(0,18,48,60,'◀'),R=pad(52,18,48,60,'▶'),F=pad(-14,0,128,43,'▲'),B=pad(-14,51,128,49,'▼')
export function sticks(p){const on=!!mainCamera?.eye?.bridge;return [on&&F.press.held?1:on&&B.press.held?-1:p.walk.move.forward,on&&R.press.held?1:on&&L.press.held?-1:p.walk.move.right]}
let turn=0,gas=0,padsOpen=true
const pads=[L,R,F,B]
export function cockpit(on,m,p,x,y,z,dt,pan,pitch){const $r=$run.rule,$t=$run.thing;try{
 if(!on){stowCab();if(padsOpen)for(const b of pads)if(b.style)b.style='display:none';padsOpen=false;return}
 padsOpen=true
 const [f,r]=p.walk.aboard?[Math.sign(m.speed),-m.steer*.6]:sticks(p),k=1-Math.exp(-dt*12);const notch=Math.round(f)
 $run.rule=2;if(notch!==detent){sound(tape.load,null,{gain:.24,rate:notch===0?1.52:1.14});detent=notch}
 const target=-r*1.36+m.steer*.34
 for(let left=Math.min(dt,.1);left>0;left-=.01){const h=Math.min(.01,left);spinRate+=((target-turn)*235-spinRate*22)*h;turn+=spinRate*h}
 gas+=(f-gas)*k
 if(Math.abs(gas-f)<1e-6)gas=f
 cabin(m,x,y,z,gas,turn)
 const lens=canvas.height*.5/Math.tan(mainCamera.camera*.5);$run.rule=$r;
 for(let i=0;i<4;i++){$run.rule=$r;
  const a=[-1.18,-.76,-.346,-.346][i]-x,h=[.499,.499,.594,.425][i]-y,d=[.812,.812,1.088,.952][i]-z
  const b=d*Math.cos(pan)-a*Math.sin(pan),depth=b*Math.cos(pitch)+h*Math.sin(pitch),scale=lens/Math.max(.2,depth)
  const u=canvas.width*.5+scale*(a*Math.cos(pan)+d*Math.sin(pan)),v=canvas.height*.5-scale*(h*Math.cos(pitch)-b*Math.sin(pitch))
  const padY=pointer.touch&&Math.abs(pan)<1.1?Math.min(v,canvas.height-(i===2?122:i===3?60:91)):v;const box=pads[i];if(box.text)box.text='';
  
  const w=Math.max(39,(i<2?.37:.28)*scale),hpad=Math.max(40,(i<2?.54:.22)*scale)
  const unit=Math.min(canvas.width,canvas.height)
  const edge=pointer.touch&&padY+hpad*.5>canvas.height-.5*unit?Math.min(184,.45*unit):0
  const cut=edge?Math.max(0,edge-u+w*.5):0
  
  const touchBlocked=pointer.touch&&(Math.abs(pan)>.38||Math.abs(pitch+.23)>.32||padY-hpad*.5<150||u+w*.5>canvas.width*.65||padY+hpad*.5>canvas.height-8)
  const css=touchBlocked||p.walk.aboard||depth<.15||cut>=w?'display:none':`position:absolute;left:${u+cut*.5}px;top:${padY}px;transform:translate(-50%,-50%);width:${w-cut}px;height:${hpad}px;pointer-events:auto;`
  $run.rule=2;if(box.style!==css)box.style=css;$run.rule=$r;
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("console.js",$m,{"game":true});
