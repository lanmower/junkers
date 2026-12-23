import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{haptic}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./concussion.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("concussion.js",3,0),$s1=$site("concussion.js",14,1),$s2=$site("concussion.js",19,2);import {sound} from "./sound/sound.js"
const crack='cdn/sfx-violent-metal-armor-impact-heavy-crunch-ringing-debris-scatter.mp3',bass='cdn/sfx-deep-muffled-sub-bass-explosion-thump.mp3',snap='cdn/sfx-electrical-transformer-arc-explosive-snap-sizzle.mp3'
const shock=$spawnAt($s0, {class:'off',style:`position:absolute;inset:0;pointer-events:none;&.off{display:none}&.hot{box-shadow:inset 0 0 8vmin 1vmin #ff652084}&.cold{box-shadow:inset 0 0 8vmin 1vmin #51f8ff85}`})
export function strike(t,b){const $r=$run.rule,$t=$run.thing;try{
 const m=t.drive,age=time.now-m.hitAt
 if(!m.hitAt||age<0||age>.45||t.lastHullHit===m.hitAt)return
 t.lastHullHit=m.hitAt
 const x=Math.sin(m.hitAngle),z=Math.cos(m.hitAngle),power=.65+m.hitPower/45,ko=m.downUntil>time.now
 const at=[1,b.x+x*1.64,b.y+.4,b.z+z*1.64]
 const local=m.driver===me||m.passenger===me||m.striker===me
 $run.rule=2;sound(m.coldHit?snap:crack,local?null:at,{gain:.54*power,rate:1.26-power*.24})
 sound(bass,local?null:at,{gain:ko?1:.44*power,rate:ko?.65:1})
 if(m.striker===me){t.confirmed=time.now;haptic('medium')};$run.rule=$r;
 for(let i=0;i<(ko?5:1);i++)$spawnAt($s1, {at,bleed:{axis:[x+Math.cos(i*2.4),.31+i*.1,z+Math.sin(i*2.4)],outward:[x,.48,z],age:0,force:power*(ko?3:1.36),salt:i%4},passable:true,ends:time.now+.69})
}finally{$run.rule=$r;$run.thing=$t}}
export function kick(cam){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;if(shock.class!=='off'&&time.now>=shock.until)shock.class='off'
 if(!cam?.eye||cam.at.space!==1)return;$run.rule=$r;
 for(const t of $havingAt($s2, 'drive')){let $g0=$run.rule=$runs($run.thing=t);
 const m=t.drive;if(m.driver!==me&&m.passenger!==me||m.parked)continue
 const a=time.now-m.hitAt,b=time.now-Math.max(m.blastAt,m.pullAt)
 $run.rule=2;if(m.hitAt&&a>=0&&a<.125){shock.class=m.coldHit?'cold':'hot';shock.until=m.hitAt+.125}
 const hit=m.hitAt&&a>=0&&a<.37?Math.sin(51*a)*Math.exp(-10*a)*(.022+m.hitPower*.001):0
 const recoil=(m.blastAt||m.pullAt)&&b>=0&&b<.24?Math.sin(27*b)*Math.exp(-14*b)*[.018,.012,.04,.024][m.model]:0
 $z(cam.rotation.x+=$adds(hit+recoil));$z(cam.rotation.y+=$adds(hit*Math.sin(m.hitAngle-m.heading)*.72))
 return
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("concussion.js",$m,{"game":true});
