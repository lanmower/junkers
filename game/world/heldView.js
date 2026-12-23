import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./heldView.js";$run.rule=3;
const stayBand=Array.from({length:12},(_,row)=>.5+.13/Math.sin(row*Math.PI/11))
export function heldView(prev,yaw,pitch){
 const old=prev==null?-1:prev>>5
 
 if(old>0&&old<11&&Math.abs(pitch-old)<.63&&Math.abs(yaw-(prev&31))<stayBand[old])return prev
 const row=old>=0&&Math.abs(pitch-old)<.63?old:Math.round(pitch)
 if(row===0||row===11)return row*32
 const last=prev&31,delta=yaw-last
 const stay=old>0&&old<11&&Math.abs(delta-32*Math.round(delta/32))<stayBand[row]
 return row*32+(stay?last:Math.round(yaw)&31)
}



const yawX=Array.from({length:32},(_,i)=>Math.sin(i*Math.PI/16))
const yawZ=Array.from({length:32},(_,i)=>Math.cos(i*Math.PI/16))
const cosBand=stayBand.map(b=>Math.cos(b*Math.PI/16))
const lowSin=stayBand.map((_,i)=>i===0?-2:Math.sin(((i-.63)/11-.5)*Math.PI))
const highSin=stayBand.map((_,i)=>i===11?2:Math.sin(((i+.63)/11-.5)*Math.PI))
export function heldDirection(t,prev,x,y,z,turn,h){
 const row=prev==null?-1:prev>>5
 if(row>=0&&row<=11&&h>1e-12){
  const d=Math.sqrt(h+y*y)
  if(y>lowSin[row]*d&&y<highSin[row]*d){
   if(row===0||row===11)return prev
   const index=prev&31
   if(t.axisTurn!==turn||t.axisIndex!==index){
    const c=Math.cos(turn),s=Math.sin(turn)
    t.axisTurn=turn;t.axisIndex=index;t.axisX=yawX[index]*c+yawZ[index]*s;t.axisZ=yawZ[index]*c-yawX[index]*s
   }
   if(t.axisX*x+t.axisZ*z>cosBand[row]*Math.sqrt(h))return prev
  }
 }
 return heldView(prev,(Math.atan2(x,z)-turn)*16/Math.PI,(Math.atan2(y,Math.sqrt(h))/Math.PI+.5)*11)
}

;$run.rule=2;$module("heldView.js",$m,{"game":true});
