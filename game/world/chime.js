import{module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./chime.js";$run.rule=3;const $s0=$site("chime.js",6,0),$s1=$site("chime.js",6,1),$s2=$site("chime.js",6,2),$s3=$site("chime.js",7,3),$s4=$site("chime.js",9,4),$s5=$site("chime.js",10,5);export const plates=['cdn/value.49ed06909b2a84a58a434b638c7d47aebebc1f23c6094b691613c0fc28f238e1.png', 'cdn/value.dd64139c0b3d81b8885de379b653264f6af549f914daf3478ac5c81b3170936e.png', 'cdn/value.8dbaddcc2d0dbde3ff60f54f4177102549ca0aad276ab73bef75e302fcb4d121.png']
import {sound,speaker} from "./sound/sound.js"
import {tape} from "./recordings.js"

const font='"cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf"'
const icon=$spawnAt($s0, {style:'display:none'}),top=$spawnAt($s1, {text:'',style:'color:#ffdf91;font-size:17px'}),bottom=$spawnAt($s2, {text:'',style:'color:#98f6de;font-size:13px'})
const words=$spawnAt($s3, {children:[top,bottom],style:'display:flex;flex-direction:column;text-align:center;gap:3px'})
const base=`position:absolute;pointer-events:none;z-index:110;left:50%;transform:translateX(-50%);font:14px/18px ${font};background:#131e2bf5;border:2px solid #db9650;box-shadow:0 3px #39221b;display:flex;align-items:center;justify-content:center`
const plate=$spawnAt($s4, {class:'off',children:[icon,words],style:base+`;top:29%;max-width:89%;width:max-content;padding:8px 11px;gap:7px;border-radius:4px;animation:stamp .36s ease-out both;&.deep{top:9%}@media(max-height:500px){top:35%;left:23%;padding:5px;max-width:44%;&.deep{top:16%}}@keyframes stamp{0%{opacity:0;transform:translate(-50%,-24px) scale(1.17)}55%{opacity:1;transform:translateX(-50%) scale(.94)}100%{transform:translateX(-50%) scale(1)}}`})
const hook=$spawnAt($s5, {class:'off',text:'',style:base+`;top:59%;padding:4px 9px;color:#fff0bf;border-width:1px;border-radius:14px;@media(max-height:500px){top:66%}&.a{animation:reel .63s both}&.b{animation:reel2 .63s both}`+['reel','reel2'].map(n=>`@keyframes ${n}{0%{transform:translate(-90%,12px) scale(.67)}26%{transform:translateX(-50%) scale(1.08)}70%{opacity:1}100%{transform:translate(-50%,-16px);opacity:0}}`).join('')})
const plateStyle=plate.style,hookStyle=hook.style
plate.style=hook.style="display:none"
let hookEnd=0
let end=0,next=0,notes=[],flip=false

let audio
function strike(hz){
 try{
  if(!audio)audio=speaker()
  if(audio.state==='suspended')audio.resume()
  const t=audio.currentTime
  for(const r of [1,2.01,3.98]){
   const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=hz*r;g.gain.setValueAtTime(.066/r,t);g.gain.exponentialRampToValueAtTime(.0001,t+.62/r+.12);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.8)
  }
 }catch{}
}
on('frame',()=>{
 if(hookEnd&&time.now>hookEnd){hook.style="display:none";hookEnd=0}
 if(!end)return
 if(notes.length&&time.now>=next){strike(notes.shift());next=time.now+.145}
 if(time.now>end){plate.style='display:none';end=0;notes=[]}
})
export function grab(kind,n){
 hook.style=hookStyle;hookEnd=time.now+.64;hook.text='⚙  WINCH   +'+n+' '+(kind===1?'ALOE':'JUNK');flip=!flip;hook.class=flip?'a':'b'
 sound(tape.valve,null,{gain:.26,rate:1.8});sound(tape.seat,null,{gain:.32,rate:flip?1.45:1.22})
}
export function salute(place,id,amount,crew=false,deep=false,nextStop=null){
 const crown=id===4,frame=id>0&&id<4
 let title=place+' DELIVERED'
 let detailLine='+'+amount+' WATER  ·  +'+amount+' SHINE'
 if(crown){
  title='CROWN LIT'
  detailLine='FULL TANKS · ½ BOILER USE'
 }else if(frame){
  title=['','SWIFT','OX','IBEX'][id]+(crew?' · PILOT UNLOCK':' UNLOCKED')
  detailLine=place+(deep?' · BOARD TO FIT':' · STOP TO REFIT')
 }else if(id===5)title=place
 if(nextStop)detailLine='+3 WATER +3 SHINE · TOMORROW: '+nextStop
 else if(crew)detailLine='+1 WATER  ·  +1 SHINE'
 top.text=title
 bottom.text=detailLine
 icon.style=frame?`width:65px;height:47px;background:center/contain no-repeat url("${plates[id-1]}")`:'display:none'
 plate.style=plateStyle;plate.class=deep?'deep':'';end=time.now+(nextStop?5:crown?4.6:frame?3.6:2.4)
 sound(crown?tape.vent:tape.load,null,{gain:.55,rate:frame?.75:1.1});notes=crown?[294,440,587,740,880,1175]:frame?[330,494,659,988]:[392,587];next=time.now+.05
}

;$run.rule=2;$module("chime.js",$m,{"game":true});
