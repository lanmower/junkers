import{module as $module,spawnAt as $spawnAt,time}from"../../../../spawn/core/world.mjs";import{me}from"../../../../spawn/net/players.mjs";import{canvas,pointer}from"../../../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./fab.js";$run.rule=3;const $s0=$site("mods/gm7/fab.js",9,0);import {sound} from "../../sound/sound.js"
export const schema={result:'u8',send:'bool',placed:'bool',u:'f32',v:'f32'}
let drag,until=0,message='',req
const clamp=(x,max)=>Math.max(0,Math.min(max,x))
function feedback(text){message=text;until=time.now+2}
export function step(t){const $r=$run.rule,$t=$run.thing;try{
 if(t.player!==me)return
 $run.rule=2;if(!me.builds){if(t.gmButton)t.gmButton.style='display:none';drag=null;return}
 const b=t.gmButton||(t.gmButton=$spawnAt($s0, {press:{},text:''})),s=t['mods/gm7/fab']
 const [l,a,w,h]=canvas.safeArea, X=l+9,Y=a+9,W=Math.max(1,w-72),H=Math.max(1,h-72)
 let x=X+(s.placed?s.u*W:W),y=Y+(s.placed?s.v*H:Math.min(H,w>900&&h<785?0:103))
 const paired=false 
 const width=paired?Math.max(1,w-64):W
 if(b.press.pressed)drag={x,y,px:pointer.x,py:pointer.y,dragged:false}
 if(drag){let dx=pointer.x-drag.px,dy=pointer.y-drag.py
 if(b.press.held&&Math.hypot(dx,dy)>8)drag.dragged=true
 if(drag.dragged&&b.press.held){x=X+clamp(drag.x+dx-X,width);y=Y+clamp(drag.y+dy-Y,H);s.u=(x-X)/width;s.v=(y-Y)/H;s.placed=true}
 if(!b.press.held){if(!drag.dragged&&!req&&time.now>=until){sound('cdn/sfx-small-mechanical-switch-click.mp3');feedback('…');s.result=1;s.send=true}drag=null}}
 req=s.send||s.result===1;if(s.result>1){feedback(s.result===2?'Sent':'Retry');s.result=0}
 b.text=req?'…':time.now<until?message:''
 b.style=`position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:54px;height:54px;display:grid;place-items:center;border-radius:50%;font:900 15px sans-serif;letter-spacing:.4px;background:${drag?'#fcffdf':'#bdff85'};color:#122827;border:3px solid #142933;box-shadow:0 4px 12px #0c252850,inset 0 -3px #29392223;z-index:50;touch-action:none`
 if(!b.text)b.style+=`;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M5 15 A11 11 0 0 1 24 8 L27 11 M27 4 V11 H20 M27 17 A11 11 0 0 1 8 24 L5 21 M5 28 V21 H12' stroke='%23122827' stroke-width='3.2' stroke-linejoin='round' stroke-linecap='round' fill='none'/%3E%3C/svg%3E");background-size:32px;background-position:center;background-repeat:no-repeat`
 if(paired)b.style+=';width:46px;height:46px;background-size:27px;z-index:75;border-width:2px;';$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("mods/gm7/fab.js",$m,{"step":"each","game":true});
