import{destroy,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./glints.js";$run.rule=3;const $s0=$site("glints.js",17,0),$s1=$site("glints.js",22,1);import {direction} from "./bypass.js"

export const schema={rig:'thing',goal:'thing',pilot:'player'}
let train,shown='',sender
function glass(){
 const children=[0,1,2].map(i=>({class:'spark s'+i,style:`position:absolute;border-radius:50%;left:0;top:0;transform:translate(-50%,-50%);width:${26+i*12}px;height:${22+i*10}px;background:radial-gradient(ellipse,#fff 0 5%,#ffef9d 9%,#ffae4099 26%,#74270966 43%,transparent 68%);animation:gleam 1.55s ease-in-out ${i*.19}s infinite; &::before{content:'';position:absolute;inset:0;background:#fff9cf;clip-path:polygon(0 50%,42% 45%,50% 0,56% 45%,100% 50%,56% 55%,50% 100%,42% 55%)} @keyframes gleam{0%,45%,100%{opacity:.78;scale:.78}18%{opacity:1;scale:1.18}}`}))
 const css=`position:absolute;pointer-events:none;left:50%;top:34%;width:0;height:0;&.off{display:none} @media(max-height:500px){top:38%}`
 const sparks=children.map((def,j)=>{
  let style=def.style.replace('left:0;top:0;','')+' &.lead{background:radial-gradient(ellipse,#fff 0 6%,#97fff6 12%,#007885a6 36%,transparent 68%)}'
  for(let i=-4;i<=4;i++){
   const x=Math.sign(i)*[0,18,26,31,36][Math.abs(i)]*(.32+j*.34)
   const y=(Math.abs(i)-1)*1.5+(1-j)*6
   style+=` &.ray${i+4}{left:${x}vw;top:${y}vh}`
  }
  return {style,class:'ray4'}
 })
 return $spawnAt($s0, {style:css,children:sparks,class:'off'})
}
function show(key){if(key===shown)return;if(!train)train=glass();train.class=key?'lit':'off';if(key)for(const t of train.children)t.class=key;shown=key}
export function reflect(b,goal,crew=false){const $r=$run.rule,$t=$run.thing;try{
 if(crew&&goal){
  $run.rule=2;if(!sender||!sender.glints||sender.ends<=time.now)sender=$spawnAt($s1, {glints:{rig:b,goal,pilot:me},ends:time.now+6,passable:true})
  else{if(sender.glints.goal!==goal)sender.glints.goal=goal;if(sender.ends<time.now+3)sender.ends=time.now+6};$run.rule=$r;
 }else {$run.rule=2;if(sender){if(sender.glints)destroy(sender);sender=null};$run.rule=$r;}
 $run.rule=2;if(!goal?.at||!mainCamera)return show('')
 const a=b.at,x=goal.at.x-a.x,z=goal.at.z-a.z
 if(!goal.bypass&&Math.hypot(x,z)<(goal.signal?11:3))return show('')
 const sector=direction(a,goal)
 const turn=sector>4?sector-8:sector
 show('ray'+(turn+4)+(goal.signal?' lead':''));$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("glints.js",$m,{"game":true});
