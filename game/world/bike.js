import{destroy,goneAt as $goneAt,havingAt as $havingAt,module as $module,nearAt as $nearAt,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{pointer}from"../../spawn/device/device.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./bike.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("bike.js",9,0),$s1=$site("bike.js",10,1),$s2=$site("bike.js",21,2),$s3=$site("bike.js",22,3),$s4=$site("bike.js",54,4),$s5=$site("bike.js",65,5);import {height} from "./land/land.js"
import {mounts} from "./mounts.js"
import {rocksAt} from "./stone.js"
import {houseSweep} from "./houseStop.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
export const schema={angle:'f32',lean:'f32',speed:'f32',started:'bool',mounted:'bool',key:'button'}
export const starts={key:'KeyB'}
const button=$spawnAt($s0, {press:{},class:'off',text:'',style:`position:absolute;top:calc(env(safe-area-inset-top) + 162px);left:calc(env(safe-area-inset-left) + 9px);background:#11474b;color:#ffda83;border:2px solid #edaa4a;border-radius:5px;padding:9px;font:bold 13px/16px monospace;white-space:pre;z-index:5;&.off{display:none}&:active{background:#853820}@media(max-height:480px){left:16%;top:calc(env(safe-area-inset-top) + 106px)}`})
const dash=$spawnAt($s1, {text:'',class:'off',style:`position:absolute;top:calc(env(safe-area-inset-top) + 9px);left:50%;transform:translateX(-50%);background:#201923e8;color:#91fff5;border-bottom:2px solid #ffae49;padding:6px;font:bold 13px/16px monospace;text-align:center;white-space:pre;pointer-events:none;&.off{display:none}`})
const {sin,cos,hypot,abs}=Math
function park(p,t){
 const m=t.bike,a=t.at;m.mounted=false;m.speed=m.lean=0;p.ridingBike=null;p.recoveredLens=false
 const x=a.x+2.55*cos(m.angle),z=a.z-2.55*sin(m.angle)
 p.at=[1,x,height(1,x,z)+.94,z];p.parkLook=m.angle+1.57;p.rotation.y=p.parkLook;p.noBoardUntil=time.now+.4
 t.motor?.stop(.18);t.motor=null
}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 const m=t.bike,a=t.at
 let p,b
 for(const o of $havingAt($s2, 'walk'))if(o.player===t.player)p=o
 for(const o of $havingAt($s3, 'drive'))if(o.player===t.player)b=o
 if(!p||!b)return
 $run.rule=2;if(t.player===me){
 if(!t.awake){t.awake=true
 if(!m.started){m.started=true;m.angle=2.16;a.x=p.at.space===1?p.at.x:0;a.z=p.at.space===1?p.at.z-3.05:-3;a.y=height(1,a.x,a.z)}
 if(m.mounted)park(p,t)}
 const free=!p.ridingBike?.trike&&p.at.space===1&&!p.kit.below&&!p.walk.aboard&&!p.walk.hiddenCab&&b.drive.driver!==me
 const dist=hypot(a.x-p.at.x,a.z-p.at.z),close=dist<4.3
 if(m.mounted&&!free){m.mounted=false;p.ridingBike=null;m.speed=0;t.motor?.stop(.1);t.motor=null}
 if(free&&(m.key.pressed||button.press.pressed)){
 if(m.mounted)park(p,t)
 else if(close){p.ridingBike=t;m.mounted=true;m.speed=0;t.motor=sound(tape.drive,null,{loop:true,gain:.2})}
 else {a.x=p.at.x-3*sin(p.rotation.y);a.z=p.at.z-3*cos(p.rotation.y);a.y=height(1,a.x,a.z);m.angle=p.rotation.y+2.15}
 sound(tape.seat,null,{rate:1.38})
 }
 button.class=free?'':'off';dash.class=m.mounted?'':'off'
 button.text=(pointer.touch?'':'B ')+(m.mounted?'PARK':'JACKRABBIT')+'\n'+(m.mounted?'GET OFF':close?'RIDE BIKE':'CALL BIKE')
 if(m.mounted){
 const stick=p.walk.move,u=stick.forward,r=stick.right
 $z(m.angle-=$adds(r*dt*(2.5-abs(m.speed)*.036)));$z(m.lean+=$adds((r*m.speed*.018-m.lean)*Math.min(1,dt*7)))
 const goal=u>0?25*u:u*6,rate=(abs(goal)<abs(m.speed)?23:11)*dt
 $z(m.speed+=$adds(Math.max(-rate,Math.min(rate,goal-m.speed))))
 const s=sin(m.angle),c=cos(m.angle),d=m.speed*dt,n=Math.ceil(abs(d)/.28),walls=houseSweep(t),rocks=rocksAt(a.x,a.y,a.z)
 let blocked=false
 for(let i=0;i<n;i++){
 const dx=s*d/n,dz=c*d/n,x=a.x+dx,z=a.z+dz,h=height(1,x,z)
 if(walls?.(a.x,a.z,dx,dz)||rocks(x,z,h)>h+.38||abs(a.y-h)>.16+abs(d/n)*.82){blocked=true;m.speed=0;break}
 a.x=x;a.y=h;a.z=z
 }
 p.at=[1,a.x,a.y+.98,a.z];p.rotation.y=m.angle+Math.PI
 if(t.motor)t.motor.rate=1.38+abs(m.speed)*.05
 let nearest=85,dir='NO SCRAP'
 for(const o of $nearAt($s4, a,85,'salvage')){$run.thing=o;if(o.salvage.kind===3||o.salvage.ready>time.now)continue
 const x=o.at.x-a.x,z=o.at.z-a.z,l=hypot(x,z);if(l>=nearest)continue
 nearest=l;const f=Math.atan2(z*s-x*c,x*s+z*c);dir='SCRAP '+['↑','↗','→','↘','↓','↙','←','↖'][(8+Math.round(f*4/Math.PI))%8]+' '+Math.ceil(l)+'m'};$run.thing=$t;
 dash.text='JR  07  /  '+Math.round(abs(m.speed)*3.6)+' km/h  ·  '+dir+'\n'+(blocked?'BLOCKED · BACK UP':nearest<3?'PARK TO SALVAGE':'STICK · STEER + THROTTLE')
 }
 }

 if(t.motorFittings?.[0]?.mounts&&(!t.printAt||time.now-t.printAt>2||time.now<t.printAt)){t.printAt=time.now;t.motorFittings[0].prime=1}
 if(b.fleetSlot!=null&&mainCamera?.at?.space===1){t.fleetSlot=b.fleetSlot;const x=.95*sin(m.angle),z=.95*cos(m.angle);mounts(t,null,m.angle,Math.atan2(height(1,a.x-x,a.z-z)-height(1,a.x+x,a.z+z),1.9),m.lean)};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
forCleanup()
function forCleanup(){on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{for(const t of $goneAt($s5, 'bike')){let $g1=$run.rule=$runs($run.thing=t);for(const o of t.motorFittings||[])if(o.at)destroy(o);};$run.rule=$r;$run.thing=$t;}finally{$run.rule=$r;$run.thing=$t}})}

;$run.rule=2;$module("bike.js",$m,{"step":"each","game":true});
