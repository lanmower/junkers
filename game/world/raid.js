import{destroy,havingAt as $havingAt,module as $module,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{page,pointer}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./raid.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("raid.js",5,0),$s1=$site("raid.js",12,1),$s2=$site("raid.js",52,2);import {nest,hunt} from "./hunt.js"
import {labels,readPart,insert,socket,fitCab} from "./catalogue.js"
import {sound} from "./sound/sound.js"
const cry='cdn/sfx-two-short-harsh-hawk-cries.mp3',rush='cdn/sfx-large-bird-diving-wing-flutter-swoosh.mp3',horn='cdn/sfx-short-steam-train-whistle-blast.mp3',rip='cdn/sfx-metal-bolts-snap-and-clatter.mp3'
const warning=$spawnAt($s0, {class:'off',press:{},text:'',style:`position:absolute;top:35%;max-width:55%;text-align:center;left:50%;transform:translateX(-50%);z-index:7;background:#231924ec;color:#ffda93;border:2px ridge #dd9852;padding:8px 12px;text-align:center;white-space:pre;font:15px/19px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";&.off{display:none}&.fire{background:#ad3721;color:white;border-color:#ffdf82}&:active{background:#196365}@media(max-width:650px){font-size:12px;padding:5px;top:62%}`})
let flock=[],heard=0,stage=0,own=false
function hide(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(own)warning.class='off';;$run.rule=$r;for(const bird of flock)destroy(bird);flock.length=0}finally{$run.rule=$r;$run.thing=$t}}
export function raid(t,dt,H){const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 flock=t.birds;own=t.player===me
 const m=t.drive,now=time.now,us=me&&m.driver===me
 if(!m.driver||m.parked){$run.rule=2;if(m.raid)m.raid=0;if(flock.length||warning.class!=='off')hide();return}
 $run.rule=2;if(us){for(const p of $havingAt($s1, 'walk','kit','player')){$run.thing=p;if(p.player===me){
  const k=p.kit
  if(!m.raid){
   if(now<m.raidNext||now-m.boardAt<7||Math.abs(m.speed)<.45)break
   const picks=[m.boiler,m.legs,m.deck].filter(Boolean);if(!picks.length)break
   nest(t,m);m.breakTurn=0;m.dodge=false;m.prey=picks[Math.floor($random()*picks.length)];m.raid=now;m.escape=0;m.repel=0;m.raidNext=now+70+$random()*45
  }
  const age=now-m.raid,id=m.prey,slot=socket(id)
  if(!m.escape){
   if(readPart(k,m.model,slot)!==id){m.raid=0;break}
   const lead=flock[0]?.at
   const caught=lead&&Math.hypot(lead.x-t.at.x,lead.z-t.at.z,lead.y-t.at.y-4.28)<3.85
   if(age>=3)$z(m.breakTurn+=$adds(dt*m.steer))
   if(age>=3&&(p.walk.whistle.pressed||warning.press.pressed||Math.abs(m.breakTurn)>.96||age>=7&&!caught)){
    m.dodge=!(p.walk.whistle.pressed||warning.press.pressed);m.escape=1;m.repel=now;page.moment(m.dodge?'Shook the Brasswings off my tail':'Whistled the Brasswings off my walker',5,3)
   }else if(age>=7&&caught){
    m.escape=2;k.shelf&=~(1<<id)
    for(let frame=0;frame<4;frame++)if(readPart(k,frame,slot)===id)insert(k,frame,slot,0)
    if(id===10)k.reserve=false
    if(id===3)k.brew=0
    fitCab(m,k);page.moment('Brasswings stripped my '+labels[id],6,4)
   }
  }
  if(age>12)m.raid=0
 };};$run.thing=$t;}
 if(!m.raid){if(flock.length||warning.class!=='off')hide();return}
 const a=now-m.raid,run=m.escape===1,flight=run?now-m.repel:Math.max(0,a-7),dive=Math.min(1,(run?m.repel-m.raid:a)/6),id=labels[m.prey]
 if(us){
  warning.class=flight>4?'off':!m.escape&&a>=3?'fire':''
  const attacker=flock[0]?.at,dx=attacker?attacker.x-t.at.x:0,dz=attacker?attacker.z-t.at.z:0
  const flank=dx*Math.cos(m.heading)-dz*Math.sin(m.heading),range=Math.ceil(Math.hypot(dx,dz))
  const call=range?((flank>0?'◀ LEFT':'RIGHT ▶')+' · '+range+'m'):'BRASSWINGS'
  warning.text=m.escape===2?id+' STOLEN FOR PARTS\nREPLACE AT COPPERWORKS':run?(m.dodge?'OUTMANEUVERED · ':'FLOCK SCATTERED · ')+id+' SAFE':a<3?'BRASSWINGS · '+call+'\nAFTER '+id:(pointer.touch?'TAP':'G')+'  WHISTLE OR TURN HARD · '+(7-a).toFixed(1)+'s\n'+call+' · '+id
 }else if(own)warning.class='off'
 if(heard!==m.raid){heard=m.raid;stage=0;sound(cry,t,{gain:.78})}
 if(a>=3&&!stage){stage=1;sound(rush,t,{gain:.8})}
 if(m.escape&&stage<2){stage=2;sound(run?m.dodge?rush:horn:rip,t,{gain:.93})}
 if(flight>5){if(flock.length)hide();return}
 for(let i=0;i<3;i++){
  let b=flock[i]
  if(!b){const n=m.nest,s=i===0?0:i===1?-5:5;b=flock[i]=$spawnAt($s2, {brasswing:{scout:i>0},at:[1,n.x+s*Math.cos(m.bearing),n.y+i*.75,n.z-s*Math.sin(m.bearing)],rotation:[0,0,0],passable:true})}
  hunt(t,m,b,i,dt,a,flight)

 };$run.rule=$r;
}finally{$run.rule=$q;$run.thing=$t}}

;$run.rule=2;$module("raid.js",$m,{"game":true});
