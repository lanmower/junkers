import{canvas,pointer}from"../../spawn/device/device.mjs";import{me}from"../../spawn/net/players.mjs";import{module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./bridge.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("bridge.js",6,0),$s1=$site("bridge.js",7,1),$s2=$site("bridge.js",8,2);import {cockpit} from "./console.js"
import {types} from "./chassis.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
const font='"cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf"'
const selector=$spawnAt($s0, {press:{},class:'off',text:'',style:`position:absolute;z-index:4;left:10px;top:calc(env(safe-area-inset-top) + 10px);font:14px/20px ${font};color:#ffecb5;background:#221b19;border:3px ridge #d89c59;padding:8px;&.off{display:none}@media(max-width:650px){padding:5px;font-size:12px;left:3px}`})
const seats=$spawnAt($s1, {press:{},class:'off',text:'',style:`position:absolute;z-index:4;left:10px;top:calc(env(safe-area-inset-top) + 56px);font:13px/18px ${font};color:#ffd898;background:#211818;border:2px ridge #ad8043;padding:5px;&.off{display:none}`})
const status=$spawnAt($s2, {class:'off',text:'',style:`position:absolute;bottom:4px;left:50%;transform:translateX(-50%);font:13px/16px ${font};background:#150f10dd;color:#ffe1a0;white-space:nowrap;padding:3px;&.off{display:none}`})
let station=0
let cab=true,last=false,seat=0,lean=0,pan=0,nod=0,tilt=0,bank=0,lastKey='',angle0=0,tilt0=0
function text(b,v){if(b.text!==v)b.text=v}
export function bridge(eye,t,p,drive,dt){const $r=$run.rule,$t=$run.thing;try{
 const m=t.drive,l=eye.eye.look
 const mate=p?.walk?.aboard?m.driver:m.passenger
 $run.rule=2;if(!drive||!cab){if(seats.class!=="off")seats.class=status.class="off"};$run.rule=$r;
 if(!drive){cockpit(false);if(last){selector.class='off';eye.eye.bridge=false;last=false}return false}
 const flip=p?.walk?.portrait.pressed||selector.press.pressed
 $run.rule=2;if(flip){cab=!cab;sound(tape.seat,null,{gain:.48})}
 const enter=!last||flip
 last=true;;$run.rule=$r;selector.class='';$run.rule=2;text(selector,(pointer.touch?'':'V  ')+(cab?'CHASE':'CAB'))
 eye.eye.bridge=cab
 if(!cab){seats.class=status.class='off';cockpit(false);return false}
 const q=t.windshield,a=m.heading,i=m.model,short=canvas.width<700,vertical=canvas.width<canvas.height
 const factor=enter?1:1-Math.exp(-dt*8)
 if(enter){station=p.walk.aboard?2:0;pan=nod=0;angle0=l.turn;tilt0=l.tilt}
 if(!enter&&Math.abs(l.turn-angle0)<.00001&&Math.abs(l.tilt-tilt0)<.00001&&station!==1&&Math.abs(m.speed)>1){pan*=Math.exp(-dt*1.55);nod*=Math.exp(-dt*1.55)}
 pan+=l.turn-angle0;nod=Math.min(1.48,Math.max(-1.1,nod+l.tilt-tilt0));l.turn=angle0;l.tilt=tilt0
 const calm=me.reduceMotion?0:1
 seat+=((q?.y??t.at.y+3)+[.23,.08,.59,1.25][i]-seat)*factor
 lean+=((q?.side||0)*.3*calm-lean)*factor
 tilt+=((q?.tilt||0)*.65-tilt)*factor;bank+=(((q?.bank||0)*.38+m.steer*.022)*calm-bank)*factor
 const f=[1.66,3.39,1.77,2.04][i]
 eye.at.x=t.at.x+Math.sin(a)*f+Math.cos(a)*lean;eye.at.z=t.at.z+Math.cos(a)*f-Math.sin(a)*lean;eye.at.y=Math.max(seat,t.at.y+1.12)
 eye.rotation.z=bank
 if(seats.class!=='')seats.class='';status.class=pointer.touch?'off':''
 if(mate&&station===(p.walk.aboard?0:2)){station=p.walk.aboard?2:0;pan=nod=0}
 if(p.walk.perch.pressed||seats.press.pressed){station=mate?(station===1?(p.walk.aboard?2:0):1):(station+1)%3;pan=station===1?(mate?(p.walk.aboard?2.52:-2.52):Math.PI):0;nod=0;sound(tape.seat,null,{gain:.38})}
 text(seats,(pointer.touch?'':'H  ')+(mate&&station===1?'SEAT':['AISLE','NAV','PILOT'][station]))
 const sx=[-.97,0,.97][station]-.16*Math.sin(pan),sy=[1.59,1.94,1.59][station]+.065*Math.sin(nod),sz=[.03,1.28,.03][station]
 $z(eye.at.x-=$adds(Math.cos(a)*sx*.36));$z(eye.at.z+=$adds(Math.sin(a)*sx*.36))
 eye.rotation.y=a+Math.PI+pan;eye.rotation.x=(station===1?-.38:-.23)-tilt+nod
 eye.camera=vertical?1.6:1.22
 const e=eye.eye
 e.mate=mate;e.cabYaw=a+Math.PI
 e.seatX=(p.walk.aboard?-.97:.97)-sx;e.seatY=.69-sy;e.seatZ=sz+.055
 cockpit(true,m,p,sx,sy,sz,dt,pan,eye.rotation.x)
 const d=(Math.round(-a*180/Math.PI)+180+36000)%360
 const speed=Math.abs(m.speed)*3.6
 const stat=m.wrecked?'CRASH':m.jammed?'STALL':!m.water?'DRY':!m.fuel?'EMPTY':m.rising?'LIFT':m.launchAt?'JACK':m.boostUntil>time.now?'BOOST':m.speed<0?'REV':speed>20?'RUN':speed>.1?'WALK':'IDLE'
 text(status,(p.walk.aboard?'NAV  ':'')+(short?'':types[i].name+'   '+d+'°   ')+stat+'   '+Math.round(speed)+' KM/H   W '+Math.ceil(m.water)+'   S '+Math.ceil(m.fuel)+'   A '+p.kit.sap+'   J '+p.kit.junk)
 return true
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("bridge.js",$m,{"game":true});
