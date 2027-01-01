import{destroy,goneAt as $goneAt,havingAt as $havingAt,module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{pointer}from"../../spawn/device/device.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./trike.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("trike.js",9,0),$s1=$site("trike.js",10,1),$s2=$site("trike.js",13,2),$s3=$site("trike.js",37,3),$s4=$site("trike.js",50,4),$s5=$site("trike.js",74,5);import {height} from "./land/land.js"
import {mounts} from "./mounts.js"
import {rocksAt} from "./stone.js"
import {houseSweep} from "./houseStop.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
export const schema={angle:'f32',speed:'f32',started:'bool',mounted:'bool',guest:'player',want:'player',reserve:'f32',key:'button',pump:'button',join:'button'}
export const starts={key:'KeyT',pump:'KeyY',join:'KeyU',reserve:35}
function pad(y,x){return $spawnAt($s0, {class:'off',text:'',press:{},style:`position:absolute;top:calc(env(safe-area-inset-top) + ${y}px);left:calc(env(safe-area-inset-left) + 9px);background:#173049;color:#ffebaa;border:2px solid #60dce0;border-radius:6px;padding:8px;font:bold 13px/16px monospace;white-space:pre;z-index:5;&.off{display:none}&:active{background:#904223}@media(max-height:480px){left:${x}%;top:calc(env(safe-area-inset-top) + 106px)}`})}
const ride=pad(223,33),join=pad(282,51),pump=pad(162,16),dash=$spawnAt($s1, {text:'',class:'off',style:`position:absolute;top:calc(env(safe-area-inset-top) + 6px);left:50%;transform:translateX(-50%);background:#192432eb;color:#a7ffff;border-bottom:2px solid #fba848;padding:7px;font:bold 13px/17px monospace;text-align:center;white-space:pre;pointer-events:none;&.off{display:none}`})
const {sin,cos,hypot,abs}=Math
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
function find(name,user){for(const o of $havingAt($s2, name))if(o.player===user)return o}
function exit(p,t){
 const a=t?.at||p.at,y=t?.trike?.angle||0,x=a.x+2.7*cos(y),z=a.z-2.7*sin(y)
 p.ridingBike=null;p.recoveredLens=false;p.noBoardUntil=time.now+.4
 if(p.at.space===1&&!p.walk.aboard&&!p.walk.hiddenCab){p.at=[1,x,height(1,x,z)+.94,z];p.parkLook=y+1.57;p.rotation.y=p.parkLook}
}
export function step(t,dt=$run.dt){const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 const m=t.trike,a=t.at,p=find('walk',t.player),b=find('drive',t.player)
 if(!p||!b)return
 $run.rule=2;if(t.player===me){
 if(!t.awake){t.awake=true;m.mounted=false;m.guest=m.want=null;m.speed=0
 if(!m.started){m.started=true;m.angle=1.02;a.x=p.at.space===1?p.at.x+3.18:3.18;a.z=p.at.space===1?p.at.z-1.94:-2;a.y=height(1,a.x,a.z)}}
 const free=p.at.space===1&&!p.kit.below&&!p.walk.aboard&&!p.walk.hiddenCab&&b.drive.driver!==me&&!p.ridingBike?.bike
 const close=dist(a,p.at)<4.5
 let host=m.want&&find('trike',m.want),prev=p.ridingBike
 if(!free){m.mounted=false;m.want=null}
 if(m.mounted&&(!free||ride.press.pressed||m.key.pressed)){m.mounted=false;sound(tape.seat)}
 else if(free&&!m.want&&!m.mounted&&(ride.press.pressed||m.key.pressed)){
 if(close)m.mounted=true
 else {a.x=p.at.x-3.7*sin(p.rotation.y);a.z=p.at.z-3.7*cos(p.rotation.y);a.y=height(1,a.x,a.z);m.angle=p.rotation.y+Math.PI}
 sound(tape.seat)}
 if(!m.mounted){m.speed=0;m.guest=null}
 else {
 if(m.guest&&find('trike',m.guest)?.trike.want!==me)m.guest=null
 if(!m.guest&&abs(m.speed)<1){for(const o of $havingAt($s3, 'trike')){$run.thing=o;if(o.trike.want===me){const r=find('walk',o.player);if(r&&dist(r.at,a)<5){m.guest=o.player;break}};};$run.thing=$t;}
 const stick=p.walk.move,u=stick.forward,r=stick.right
 $z(m.angle-=$adds(r*dt*(1.94-abs(m.speed)*.041)))
 const goal=u>0?(m.guest?16:18)*u:u*5,rate=(abs(goal)<abs(m.speed)?20:9)*dt
 $z(m.speed+=$adds(Math.max(-rate,Math.min(rate,goal-m.speed))))
 const s=sin(m.angle),c=cos(m.angle),d=m.speed*dt,n=Math.ceil(abs(d)/.25),walls=houseSweep(t),rocks=rocksAt(a.x,a.y,a.z)
 for(let i=0;i<n;i++){
 const dx=s*d/n,dz=c*d/n,x=a.x+dx,z=a.z+dz,h=height(1,x,z)
 if(walls?.(a.x,a.z,dx,dz)||rocks(x,z,h)>h+.38||abs(a.y-h)>.16+abs(d/n)*.82){m.speed=0;break}
 a.x=x;a.y=h;a.z=z
 }
 }
 let offer=null,range=5
 if(free&&!m.mounted&&!m.want){for(const o of $havingAt($s4, 'trike')){$run.thing=o;const q=o.trike,l=dist(p.at,o.at);if(o.player!==me&&q.mounted&&!q.guest&&abs(q.speed)<1&&l<range){offer=o;range=l}};$run.thing=$t;}
 if(m.want&&(!host?.trike.mounted||host.trike.guest&&host.trike.guest!==me||host.trike.guest!==me&&time.now-t.request>2||join.press.pressed||m.join.pressed))m.want=null
 else if(offer&&(join.press.pressed||m.join.pressed)){m.want=offer.player;t.request=time.now;host=offer;sound(tape.seat)}
 const v=m.mounted?t:m.want&&host?.trike.guest===me?host:null
 if(prev&&!prev.bike&&!v)exit(p,prev)
 if(!m.mounted&&t.motor){t.motor.stop(.15);t.motor=null}
 ride.class=free&&!m.want?'':'off';join.class=free&&(offer||m.want)?'':'off';dash.class=v?'':'off';pump.class='off'
 ride.text=(pointer.touch?'':'T ')+(m.mounted?'PARK\nGET OFF':'DUSTWING\n'+(close?'RIDE TRIKE':'CALL TRIKE'))
 join.text=(pointer.touch?'':'U ')+(m.want?v?'GET OFF\nTRIKE':'CANCEL\nRIDE':'JOIN\nTRIKE')
 if(v){
 const q=v.trike,y=q.angle,z=m.mounted?.31:-.62
 p.ridingBike=v;p.at=[1,v.at.x+sin(y)*z,v.at.y+(m.mounted?1.03:1.23),v.at.z+cos(y)*z];p.rotation.y=y+Math.PI
 if(m.mounted){if(!t.motor)t.motor=sound(tape.drive,null,{loop:true,gain:.24});t.motor.rate=.84+abs(m.speed)*.045}
 const w=b.drive,l=dist(v.at,b.at),can=l<=10&&abs(q.speed)<1&&!w.driver&&!w.passenger
 m.reserve=Math.min(35,m.reserve+abs(q.speed)*dt*.18)
 if(can&&m.reserve>=1&&(pump.press.pressed||m.pump.pressed)){
 const x=Math.min(Math.floor(m.reserve),100-Math.min(w.water,w.fuel));if(x>0){if(w.water<100)w.water=Math.min(100,w.water+x);if(w.fuel<100)w.fuel=Math.min(100,w.fuel+x);$z(m.reserve-=$adds(x));sound(tape.valve);t.msg=time.now+2}}
 pump.class=can&&m.reserve>=1&&Math.min(w.water,w.fuel)<100?'':'off';pump.text=(pointer.touch?'':'Y ')+'PUMP\nMY RIG'
 const f=Math.atan2((b.at.z-v.at.z)*sin(y)-(b.at.x-v.at.x)*cos(y),(b.at.x-v.at.x)*sin(y)+(b.at.z-v.at.z)*cos(y))
 dash.text='DW '+Math.round(abs(q.speed)*3.6)+' km/h · '+(m.mounted?q.guest?'TWO UP':'DRIVER':'RIDER')+' · '+Math.floor(m.reserve)+'/35\n'+(t.msg>time.now?'WATER '+Math.floor(w.water)+' · FUEL '+Math.floor(w.fuel):'MY RIG '+['↑','↗','→','↘','↓','↙','←','↖'][(8+Math.round(f*4/Math.PI))%8]+' '+Math.ceil(l)+'m · '+(m.reserve<1?'DRIVE TO FILL':can?'STOPPED':'STOP ≤10m'))
 }
 }
 if(b.fleetSlot!=null&&mainCamera?.at?.space===1){t.fleetSlot=b.fleetSlot;const x=1.2*sin(m.angle),z=1.2*cos(m.angle);mounts(t,null,m.angle,Math.atan2(height(1,a.x-x,a.z-z)-height(1,a.x+x,a.z+z),2.4),0)};$run.rule=$r;
}finally{$run.rule=$q;$run.thing=$t}}
on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{for(const t of $goneAt($s5, 'trike')){let $g2=$run.rule=$runs($run.thing=t);for(const o of t.motorFittings||[])if(o.at)destroy(o);};$run.rule=$r;$run.thing=$t;}finally{$run.rule=$r;$run.thing=$t}})

;$run.rule=2;$module("trike.js",$m,{"step":"each","game":true});
