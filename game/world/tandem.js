import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{pointer}from"../../spawn/device/device.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./tandem.js";$run.rule=3;const $s0=$site("tandem.js",3,0),$s1=$site("tandem.js",26,1);import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
const bell=$spawnAt($s0, {press:{},class:'off',text:'',style:`position:absolute;z-index:6;top:calc(env(safe-area-inset-top) + 99px);left:50%;transform:translateX(-50%);background:#241b19f7;color:#ffdb84;border:3px ridge #d89c59;padding:10px;white-space:nowrap;font:14px/19px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";&.off{display:none}&:active{background:#68452b}`})
let shown=null
function loose(p,t,H){const $r=$run.rule,$t=$run.thing;try{
 const h=t.drive.heading,s=Math.sin(h),c=Math.cos(h),x=t.at.x-5*s+1.32*c,z=t.at.z-5*c-1.32*s
 p.at=[1,x,H(x,z)+.94,z];p.rotation.y=h+Math.PI
 p.recoveredLens=false;p.walk.hiddenCab=false;p.walk.aboard=false;p.walk.ask=null;p.walk.until=0;p.noBoardUntil=time.now+.45
 const g=p.motion.move;g.x=g.z=g.vy=0;g.airborne=false;g.stands=true
 $run.rule=2;if(mainCamera?.eye){mainCamera.eye.look.turn=h+Math.PI;mainCamera.eye.look.tilt=.07};$run.rule=$r;
 sound(tape.seat,null,{gain:.54,rate:.8})
}finally{$run.rule=$r;$run.thing=$t}}

function beside(t,p){
 return p.at.space===t.at.space&&Math.hypot(t.at.x-p.at.x,t.at.z-p.at.z)<=7
}
export function seated(q,m,grant=false){
 return q.player===m.passenger&&q.walk.ask===m.driver&&q.walk.until===m.ticket&&(q.walk.aboard||grant&&time.now-m.admit<2)
}

export function tandem(t,p,H,boarding,inReach,locked,button){const $r=$run.rule,$t=$run.thing;try{
 const m=t.drive,w=p.walk,press=w.pilot.pressed||button.press.pressed,key=pointer.touch?'':'E  '
 const still=!locked&&!m.parked&&!m.rising&&Math.abs(m.speed)<.08&&Math.abs(m.steer)<.1
 $run.rule=2;if(m.driver===me){
 let next=null,occupied=false
 for(const q of $havingAt($s1, 'player','walk','at')){
 if(q===p||q.walk.ask!==me)continue
 if(seated(q,m,true)){occupied=true;continue}
 if(!still||q.walk.until<=time.now||q.at.space!==t.at.space||q.walk.aboard)continue
 if(beside(t,q)&&(!next||q.walk.until<next.walk.until))next=q
 }
 if(!occupied&&m.passenger)m.passenger=null
 if(occupied)next=null
 if(next&&shown===next&&(w.pilot.pressed||bell.press.pressed)){
 m.passenger=next.player;m.ticket=next.walk.until;m.admit=time.now;next=null;sound(tape.load,null,{gain:.55})
 }
 if(next&&shown!==next)sound(tape.seat,null,{gain:.7,rate:1.42})
 const take=!!(shown||next)&&w.pilot.pressed
 button.waiting=!!next;shown=next;bell.class=next?'':'off'
 if(next)bell.text=key+'LET '+(next.player.name||'RIDER').slice(0,16)+' ABOARD'
 return take?'accept':'pilot'
 }
 shown=null;bell.class='off'
 const valid=m.driver&&w.ask===m.driver&&!m.parked&&!p.kit?.below
 if(valid&&seated(p,m,true)){
 if(!w.aboard){sound(tape.load,null,{gain:.57});w.aboard=true;w.hiddenCab=true}
 else if(press&&!locked){loose(p,t,H);button.class='off';return 'away'}
 const h=m.heading;p.at.x=t.at.x-.46*Math.cos(h);p.at.y=t.at.y+2.2;p.at.z=t.at.z+.46*Math.sin(h)
 const g=p.motion.move;g.x=g.z=g.vy=0
 button.class='';return locked?'NAV · HOLD':key+'LEAVE SEAT'
 }
 if(w.aboard){loose(p,t,H);button.class='off';return 'away'}
 inReach=beside(t,p)
 boarding=inReach&&!w.jump.held
 if(!valid||!inReach||w.until<=time.now||m.passenger){if(w.ask)w.ask=null}
 if(!m.driver||p.kit?.below||p.noBoardUntil>time.now)return 'pilot'
 button.class=inReach?'':'off'
 if(m.passenger)return 'CAB FULL'
 if(press&&w.ask)w.ask=null
 else if(press&&boarding&&still){w.ask=m.driver;w.until=time.now+15;sound(tape.seat,null,{gain:.6,rate:1.42})}
 return w.ask?'REQUESTED · '+key+'CANCEL':!still?'WAIT FOR STOP':boarding?key+'ASK TO RIDE':'LAND TO RIDE'
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("tandem.js",$m,{"game":true});
