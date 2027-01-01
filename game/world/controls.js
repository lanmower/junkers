import{pointer}from"../../spawn/device/device.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{havingAt as $havingAt,module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./controls.js";$run.rule=3;const $s0=$site("controls.js",7,0),$s1=$site("controls.js",8,1),$s2=$site("controls.js",9,2),$s3=$site("controls.js",23,3);import {deckStep,deckHint} from "./deck.js"
import {legStep,legHint} from "./legwork.js"
import {pressure,boilerHint} from "./power.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
const keys=['Z','X','B'],taps=['boilKey','legKey','deckKey'],modes=['boiler','legs','deck'],hints=[boilerHint,legHint,deckHint]
const plates=keys.map((key,i)=>$spawnAt($s0, {class:'off',text:'',press:{},style:`background:#121b29eb;color:${['#ffdb86','#9de1db','#ffe2be'][i]};padding:9px 10px;border-left:3px solid ${['#e69e41','#57bfb4','#d87545'][i]};border-bottom:2px solid #493139;&.off{display:none}&:active{background:#9b502b}@media(max-width:600px){padding:9px 6px}` }))
const report=$spawnAt($s1, {text:'',class:'off',style:'background:#ffce72;color:#131d32;padding:6px;text-align:center;&.off{display:none}'})
const rack=$spawnAt($s2, {class:'off',children:[...plates,report],style:`position:absolute;right:calc(env(safe-area-inset-right) + 14px);bottom:calc(env(safe-area-inset-bottom) + 75px);display:flex;align-items:flex-end;flex-direction:column;gap:5px;&.bridge{z-index:2;bottom:calc(21% + 4px);height:max-content;right:calc(env(safe-area-inset-right) + 10px);top:auto;gap:2px;& > *{border:3px ridge #be874d;background:#211c18ed;padding:5px 9px;}& > *:active{background:#785332}}font:14px/18px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";&.off{display:none}@media(max-width:650px){top:calc(env(safe-area-inset-top) + 8px);right:10px;bottom:auto;font-size:12px;}@media(max-height:470px){gap:2px;bottom:62px;top:auto}`})
const normalRack=rack.style,phoneRack=`position:absolute;display:flex;flex-direction:column;z-index:4;top:202px;right:65px;gap:4px;font:11px/13px monospace;& > *{width:136px;height:40px;text-align:center;padding:3px;display:grid;place-items:center}& > .off{display:none}@media(max-height:480px){top:98px;right:calc(env(safe-area-inset-right) + 132px)}`
export function showRack(on){const $r=$run.rule,$t=$run.thing;try{
 const mode=on&&pointer.touch?'phone':on?(mainCamera?.eye?.bridge?'bridge':''):'off'
 $run.rule=2;if(mode!==rack.class){rack.style=mode==='phone'?phoneRack:normalRack;rack.class=mode};$run.rule=$r;
 if(!on){
  for(const btn of plates)if(btn.class!=='off')btn.class='off'
  if(report.class!=='off')report.class='off'
 }
}finally{$run.rule=$r;$run.thing=$t}}


$run.rule=2;on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{
 if(!me)return
 for(const t of $havingAt($s3, 'drive'))if(t.drive.driver===me&&!t.drive.parked&&mainCamera?.at.space===1)return
 $run.rule=2;showRack(false);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}})
export function controls(t,p,dt,H){const $r=$run.rule,$t=$run.thing;try{
 const m=t.drive,k=p.kit
 function note(text,key){report.text=text;report.until=time.now+1.42;if(tape[key])sound(tape[key],null,{gain:.65})}
 function hit(i){return !!m[modes[i]]&&(plates[i].press.pressed||k[taps[i]].pressed)}
 showRack(true)
 $run.rule=2;deckStep(t,p,dt,hit(2),note)
 const hanging=legStep(t,p,dt,H,hit(1),note)
 if(!hanging&&!m.rising&&!m.wrecked)pressure(t,p,dt,hit(0),note)
 const pinned=time.now<m.deckUntil&&m.deck!==9;$run.rule=$r;
 if(pinned){m.speed=0;m.steer=0;m.engaged=true}
 for(let i=0;i<3;i++){$run.rule=$r;
  const button=plates[i],active=m[modes[i]]
  button.class=active?'':'off'
  if(active){$run.rule=2;const label=(pointer.touch?'':keys[i]+'  ')+hints[i](t,p);if(button.text!==label)button.text=label;$run.rule=$r;}
 };$run.rule=$r;
 report.class=report.until>time.now?'':'off'
 $run.rule=2;if(report.mobile!==pointer.touch){report.mobile=pointer.touch;report.style='background:#ffce72;color:#131d32;padding:5px;text-align:center;&.off{display:none}'+(pointer.touch?';position:absolute;top:210px;right:0;pointer-events:none;@media(max-height:480px){top:88px;right:150px}':'')}
 return hanging||pinned
}finally{$run.rule=$r;$run.thing=$t}};$run.rule=3;

;$run.rule=2;$module("controls.js",$m,{"game":true});
