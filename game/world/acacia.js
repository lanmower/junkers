import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./acacia.js";$run.rule=3;import {fronds,leafSheet} from "./fronds.js"
export const textures=leafSheet()
import {height} from "./land/land.js"
import {wash} from "./land/ground.js"
import {thornPaint} from "./thornPaint.js"
import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const bounds=[26,26,26]
export const shader=thornPaint()



export function step(t){
 const p=t.at,x=p.x,z=p.z
 if(t.rootDue>time.now)return
 t.rootDue=time.now+9+Math.abs((x*3+z*17)%11)
 const y=height(1,x,z)
 let at=y
 if(t.acacia>=2){
  if(wash(x,z)<4.6 || y>5+.041*Math.max(0,Math.hypot(x,z)-100) || Math.max(Math.abs(height(1,x+1.8,z)-height(1,x-1.8,z)),Math.abs(height(1,x,z+1.8)-height(1,x,z-1.8)))>1.22)at=-60
 }
 if(Math.abs(at-p.y)>.005)p.y=at
}



export function mesh(m,lod,t){
 const form=t.acacia%5,far=t.acacia>=10,close=t.acacia<5
 let seed=184+form*773
 function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const ray=(p,a,d,h)=>[p[0]+d*Math.cos(a),p[1]+h,p[2]+d*Math.sin(a)]
 build(m,g=>{
  g.flat()
  const lean=[-.87,.42,-.61,.2,.73][form], neck=[lean,2.84,.14],fork=[lean*.65,3.69,-.12]
  const wood=(path,radii,n=4)=>{g.color(.263+.064*r(),.042,44);g.tube(path,radii,far?3:n)}
  g.smooth(.93)
  wood([[0,-1.25,0],[0,.1,0],[.085,.58,.09],[lean*.38,1.64,-.1],neck,fork],[.39,.44,.33,.28,.241,.18],close?10:6)
  g.flat()
  if(close)for(let i=0;i<8;i++){
   const a=i*.785+r()*.34
   wood([[.07,.49+r()*.64,.07],ray([0,0,0],a,.43,.1),ray([0,0,0],a+.13,.98,.02),ray([0,0,0],a,1.37+r()*.49,-.48)],[.16,.18,.079,.02],5)
  }
  
  function crown(p,s,l,small=false){
   let leafSeed=seed
   for(let skips=small?27:far?32:close?283:50;skips>0;skips--)r()
   function fleck(){leafSeed=(Math.imul(leafSeed,22695477)+1)>>>0;return leafSeed/4294967296}
   fronds(g,p,s,l,fleck,small?3:far?12:s<.55?5:9)
  }
  const spread=[1.15,.96,1.03,.87,1.11][form]
  for(let i=0;i<9;i++){
   const a=i===0?2.7:i*2.4+2.65+r()*.37
   const low=i<2,start=low?neck:fork
   const top=i===0?5.26:i===1?6.1:i===8?7.54:6.77+.62*r()
   const reach=(i===8?1.28:i===0?4:3.3+1.83*r())*spread
   const elbow=ray(start,a-.33,.94,.44+r()*.53)
   const joint=ray(elbow,a+.19,reach*.42,(top-elbow[1])*.47)
   wood([start,elbow,ray(elbow,a+.13,reach*.23,.12),joint],[.166,.133,.108,.077],6)
   for(const side of far?[0]:[-1,1]){
    const dir=a+side*(.35+.28*r()),d=reach*.39+.47*r()
    const end=ray(joint,dir,d,top-joint[1]+.39*(r()-.5))
    const wrist=ray(joint,dir+.18,d*.66,(end[1]-joint[1])*.36)
    wood([joint,wrist,end],[.086,.061,.027],5)
    const light=.486+.091*r()+.021*(top-6)
    crown(end,far?1.55+r()*.56:.69+.48*r(),light)
    if(!far)for(const j of [-1,1]){
     const twig=ray(wrist,dir+j*1.38,.85+.54*r(),end[1]-wrist[1]-.58*r())
     const knuckle=ray(wrist,dir+j*.84,.55,.18)
     wood([wrist,knuckle,twig],[.046,.032,.016])
     if(r()>.24)crown(twig,.32+.47*r(),light-.033,!close)
     if(close){
      const bud=ray(twig,dir+j*1.23,.44,.22)
      wood([twig,bud,ray(bud,dir-j*.66,.27,.21)],[.02,.014,.005],3)
      if(r()>.3)crown(bud,.18+.27*r(),light+.04,true)
     }
     if(close){
      const tip=ray(knuckle,dir+j*1.89,.61,.35)
      wood([knuckle,tip,ray(tip,dir,.14,.31)],[.027,.016,.005],3)
      if(r()>.53)crown(tip,.19+.19*r(),light-.072,true)
     }
    }
   }
  }
 })
}

;$run.rule=2;$module("acacia.js",$m,{"step":"each","game":true});
