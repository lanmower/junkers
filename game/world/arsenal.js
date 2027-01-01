import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{haptic,page,pointer}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./arsenal.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("arsenal.js",5,0),$s1=$site("arsenal.js",6,1),$s2=$site("arsenal.js",11,2),$s3=$site("arsenal.js",31,3);import {obstruction} from "./obstruction.js"
import {banks} from "./batteries.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
const trigger=$spawnAt($s0, {press:{},text:'',class:'off',style:`position:absolute;left:10px;top:calc(env(safe-area-inset-top) + 204px);background:linear-gradient(#a43920,#622016);color:#fff2c7;border:2px solid #ffc05e;border-radius:6px;box-shadow:0 3px #301821;font:bold 12px/17px monospace;white-space:pre;text-align:center;padding:3px;width:142px;height:61px;z-index:6;&:active{background:#de7331}&.off{display:none}@media(max-height:480px){top:calc(env(safe-area-inset-top) + 6px);left:calc(env(safe-area-inset-left) + 90px)}}`})
const aim=$spawnAt($s1, {text:'',class:'off',style:`position:absolute;top:44%;max-width:65%;white-space:pre;text-align:center;pointer-events:none;@media(max-width:580px){top:50%}left:50%;transform:translateX(-50%);font:bold 13px monospace;background:#211818db;color:#ffdf96;padding:5px 9px;border-bottom:2px solid #ec9e42;&.off{display:none}`})
function live(m){return m.driver&&!m.parked&&!m.rising&&!m.wrecked&&time.now>=Math.max(m.downUntil,m.safeUntil)}
function sight(t,w){const $r=$run.rule,$t=$run.thing;try{
 const s=Math.sin(t.drive.heading),c=Math.cos(t.drive.heading)
 let block=null,foe=null,score=Infinity,warning='',nearest=Infinity,meters=0
 for(const o of $havingAt($s2, 'drive','at')){let $g0=$run.rule=$runs($run.thing=o);
 if(o===t||o.at.space!==1)continue
 const x=o.at.x-t.at.x,z=o.at.z-t.at.z,d=Math.hypot(x,z),side=Math.abs(x*c-z*s)
 if(x*s+z*c<0||side>3+d*w[3])continue
 if(!live(o.drive)||d>w[2]){
 if(d<nearest&&d<w[2]+55){nearest=d;warning=Math.ceil(d)+'m · '+(d>w[2]?'OUT OF RANGE':!o.drive.driver||o.drive.parked?'PARKED · SAFE':'SHIELDED')}
 continue
 }
 if(side+.06*d<score){
 const hit=obstruction(t,o.at.x,o.at.y+3.4,o.at.z)
 if(hit){if(d<nearest){nearest=d;warning='COVER · '+Math.ceil(d)+'m';block=hit}continue}
 foe=o;score=side+.06*d;meters=d}
 };$run.rule=$r;$run.thing=$t;
 return {foe,warning,meters,block}
}finally{$run.rule=$r;$run.thing=$t}}
export function salvo(t,p){const $r=$run.rule,$t=$run.thing;try{
 const now=time.now,m=t?.drive,active=t?.player===me&&m?.driver===me&&!m.parked&&!m.rising&&!m.wrecked&&t.at.space===1&&!p.kit.below
 $run.rule=2;trigger.class=active?'':'off';aim.class='off'
 if(!active){if(t){t.reloadJ=null;t.trackJ=null}return}
 
 for(const o of $havingAt($s3, 'drive','at')){$run.thing=o;if(o!==t){
 const r=o.drive
 for(const i of [0,1]){
 const at=i?r.pullAt:r.blastAt,victim=i?r.arcVictim:r.boltVictim,stamp=i?'tookArc':'tookBolt'
 const kind=i?r.pullKind:r.blastKind,w=banks[kind][i],age=now-at-w[7]
 if(!at||victim!==me||age<0)continue
 if(o[stamp]!==at){o[stamp]=at;o[stamp+'Count']=0}
 const hits=kind===0&&!i?Math.min(3,1+Math.floor(age/.115)):1,n=hits-o[stamp+'Count']
 if(n<=0)continue
 o[stamp+'Count']=hits
 if(!live(m)||at<m.boardAt||at<m.safeUntil)continue
 m.hitPower=n*((i?r.arcPower:r.shotPower)||w[5]);m.hitAt=now
 const impulse=(m.hitPower*.19+(kind===2?2.4:0))*(m.model===2?.67:m.model===1?1.25:1)*(m.braced?.4:1)
 t.knockX=(t.knockX||0)-Math.sin(Math.atan2(o.at.x-t.at.x,o.at.z-t.at.z))*impulse
 t.knockZ=(t.knockZ||0)-Math.cos(Math.atan2(o.at.x-t.at.x,o.at.z-t.at.z))*impulse
 m.striker=o.player;m.coldHit=kind===3||kind===0&&i===1||kind===1&&i===1
 m.hitAngle=Math.atan2(o.at.x-t.at.x,o.at.z-t.at.z);$z(m.damage+=$adds(m.hitPower))
 if(w[6])m.shortUntil=Math.max(m.shortUntil,now+w[6])
 sound(tape.load,null,{gain:1,rate:.62});haptic('heavy')
 if(m.damage>=100){m.damage=0;m.downUntil=now+3;m.safeUntil=now+6;m.defeatedBy=o.player;m.speed=m.steer=0;page.moment('Hull breached',4,2)}
 }
 if(r.striker===me&&r.hitAt&&o.readHit!==r.hitAt&&now-r.hitAt<1.5){
  o.readHit=r.hitAt
  t.dealt=(t.lastFoe===o&&now-t.readAt<.8?t.dealt:0)+r.hitPower
  t.readAt=now;t.lastFoe=o;t.remain=r.downUntil>now?0:100-r.damage
 }
 if(r.defeatedBy===me&&r.downUntil>now&&o.scored!==r.downUntil){o.scored=r.downUntil;$z(m.wins += $adds(1));t.winAt=now;page.moment('Walker knockout',5,2);sound(tape.seat,null,{rate:1.5})}
 };};$run.thing=$t;
 const w=banks[m.model][0],ready=live(m),{foe,warning,meters,block}=sight(t,w)
 t.trackJ=foe?{foe,until:now+.15}:null
 const cooldown=banks[m.blastKind][0][4],left=m.blastAt?cooldown-(now-m.blastAt):0
 const safe=m.downUntil>now?'DOWN '+Math.ceil(m.downUntil-now)+'s':!ready?'SHIELD '+Math.ceil(m.safeUntil-now)+'s':''
 const impact=now-t.winAt<2?'KNOCKOUT +1':now-t.readAt<.88?'−'+t.dealt+' · '+t.remain+' HP':m.hitAt&&now-m.hitAt<1?'HIT −'+m.hitPower+' · HULL '+(100-m.damage):''
 const msg=safe||impact||(foe?'LOCK '+Math.ceil(meters)+'m · '+(100-foe.drive.damage)+' HP':warning)
 aim.text=msg;aim.class=msg?'':'off'
 const key=p.walk.blast,held=key.held||trigger.press.held,slot=t.reloadJ??(t.reloadJ={until:0})
 if(!ready)slot.until=0
 else if(key.pressed||trigger.press.pressed||held&&!slot.held)slot.until=now+.25
 slot.held=held
 const power=w[5]+(m.model===2&&foe&&meters<=15?16:0)
 if(ready&&(held||slot.until>now)&&left<=0){
 slot.until=0;m.blastAt=now;m.boltVictim=foe?.player||null;m.blastKind=m.model;m.shotPower=power
 m.bx=foe?.at.x??t.at.x+w[2]*Math.sin(m.heading);m.bz=foe?.at.z??t.at.z+w[2]*Math.cos(m.heading);m.by=(foe?.at.y??t.at.y)+3.4
 if(!foe){const stop=block||obstruction(t,m.bx,m.by,m.bz);if(stop){m.bx=stop[0];m.by=stop[1];m.bz=stop[2]}}
 sound(w[8],null,{rate:[1,1.22,.81,1.05][m.model],gain:.72});haptic(m.model===2?'heavy':'medium')
 }
 trigger.text=w[0]+' · '+(100-m.damage)+' HP\n'+w[2]+'m · '+(m.model===0?'3×':'')+power+' DMG\n'+(safe|| (left>0?'LOAD '+left.toFixed(1)+'s':(pointer.touch?'FIRE':'J FIRE')+' · '+w[4]+'s'));$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("arsenal.js",$m,{"game":true});
