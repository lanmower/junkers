import{detail,mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./plateAngle.js";$run.rule=3;const $s0=$site("plateAngle.js",11,0),$s1=$site("plateAngle.js",16,1);import {forge,pressLinks} from "./forge.js"
import {heldView} from "./heldView.js"
export const detailRange=[.25,1]
export const schema='u16'
export const local=true
export function holdParts(cam){const $r=$run.rule,$t=$run.thing;try{
 if(!cam)return
 const links=[],gear=[],gates=[]
 let active=null,shell=null,shellWidth=104,cacheIndex=0
 let closest=null,range=Infinity
 for(const h of $havingAt($s0, 'impostor','at'))if((!mainCamera?.eye?.bridge||!h.localCoach)&&h.at.space===cam.space&&(h.impostor===0||h.impostor>=8)){
  const d=Math.hypot(h.at.x-cam.x,h.at.y-cam.y,h.at.z-cam.z)
  if(d<range){closest=h;range=d}
 }
 const inside=!!mainCamera?.eye?.bridge,budget=detail<.62?.66:detail<.86?.81:1
 for(const p of $havingAt($s1, 'impostor','at','rotation')){let $g0=$run.rule=$runs($run.thing=p);
  if(p.impostor>=11){destroy(p);continue} 
  if(p.at.space!==cam.space)continue
  const slot=cacheIndex<64?++cacheIndex:0
  if(p.weldSlot!==slot)p.weldSlot=slot
  const r=p.rotation,dx=cam.x-p.at.x,dy=cam.y-p.at.y,dz=cam.z-p.at.z
  
  
  const hull=p.impostor===0||p.impostor>=8
  const nearHull=hull && p===closest && (cam.space===2|| dx*dx+dy*dy+dz*dz < (p.rivets?.cells===10815?324:256))
  if(nearHull)active=p
  
  const source=Math.min(104,Math.max(36,Math.round((p.color?.l||.8125)*128)))
  const distance=Math.sqrt(dx*dx+dy*dy+dz*dz)
  const step=!hull&&p.impostor<6?(distance>22?.53:distance>12?.66:distance>6?.78:1):distance>17?.53:distance>8?.66:distance>4?.78:1
  
  
  const joint=p.impostor===3||p.impostor===5, rim=p.impostor===6||p.impostor===7
  const native=(joint&&distance<(p.rivets?.cells===10816?5.4:4.9))
  
  
  const neighbour=hull&&!nearHull&&cam.space===1&&distance<(p.highShell?18:16)
  if(hull)p.highShell=neighbour
  const base=inside?Math.min(48,source):native?104:Math.min(source,Math.max(32,Math.round(source*step*budget/4)*4))
  const width=nearHull?104:neighbour?Math.min(104,base*2):base
  if(hull&&p===closest){shell=p;shellWidth=width}
  const thin=(p.impostor===1||p.impostor===2)&&distance>6
  const used=thin?Math.max(32,Math.round(width*.83/4)*4):width
  const cells=nearHull?10815:used*used
  const aspect=p.size.x/p.size.y
  if(rim)gates.push(p)
  else {$run.rule=2;if(!inside&&!hull&&distance<4.5){
   p.linkRange=distance-(p.rivets?.cells>10816?.28:0)
   gear.push(p)
  }else{
   if(p.rivets?.cells!==cells||p.rivets.die)p.rivets={cells,die:0}
  };$run.rule=$g0;}
  const last=p.facetCache
  if(p.captureVector&&last&&aspect===last.aspect&&p.plateAngle&&last.x===dx&&last.y===dy&&last.z===dz&&last.a===r.x&&last.b===r.y&&last.c===r.z)continue
  const mem=last||(p.facetCache={});mem.aspect=aspect;mem.x=dx;mem.y=dy;mem.z=dz;mem.a=r.x;mem.b=r.y;mem.c=r.z
  const cy=Math.cos(r.y),sy=Math.sin(r.y),cp=Math.cos(r.x),sp=Math.sin(r.x),cr=Math.cos(r.z),sr=Math.sin(r.z)
  const a=dx*cy-dz*sy,b=dx*sy+dz*cy
  const c=dy*cp+b*sp,z=b*cp-dy*sp
  const x=a*cr+c*sr,y=c*cr-a*sr
  p.captureVector=[x,y*aspect,z]
  const next=heldView(p.plateAngle?p.plateAngle-1:null,Math.atan2(x,z)*16/Math.PI,(Math.atan2(y*aspect,Math.hypot(x,z))/Math.PI+.5)*11)
  if(p.plateAngle!==next+1)p.plateAngle=next+1
 };$run.rule=$r;$run.thing=$t;
 gear.sort((a,b)=>a.linkRange-b.linkRange)
 $run.rule=2;for(let i=0;i<gear.length;i++){
  const p=gear[i],n=i<6&&p.linkRange<3.6?Math.round(52*budget)*4:104
  if(p.rivets?.cells!==n*n)p.rivets={cells:n*n,die:0}
  links.push(p)
 }
 
 forge(active,cam)
 
 
 if(shell){
  const density=active&&!inside&&shell.aftDensity||shellWidth/shell.size.y
  for(const p of gates){
   const n=Math.max(10,Math.min(104,2*Math.round(density*p.size.y/2)))
   
   if(p.rivets?.cells!==n*n||p.rivets.die)p.rivets={cells:n*n,die:0}
  }
 }
 pressLinks(links);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("plateAngle.js",$m,{"game":true});
