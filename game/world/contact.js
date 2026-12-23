import{havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{haptic}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./contact.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("contact.js",8,0),$s1=$site("contact.js",41,1);import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"


const radius=[3.24,2.97,4.12,3.66]
export function bumper(t,x,z,dx,dz){const $r=$run.rule,$t=$run.thing;try{
 const m=t.drive
 for(const o of $havingAt($s0, 'drive','at')){let $g0=$run.rule=$runs($run.thing=o);if(o!==t&&o.at.space===1&&Math.abs(o.at.y-t.at.y)<5){
  const X=x-o.at.x,Z=z-o.at.z,r=radius[m.model]+radius[o.drive.model],d=Math.hypot(X,Z)
  if(d>r+.2||d<.001)continue
  const nx=X/d,nz=Z/d,inward=dx*nx+dz*nz
  if(inward>=0||d+inward>=r)continue
  const stop=Math.min(-inward,r-d-inward)
  dx+=nx*stop;dz+=nz*stop
  if(Math.abs(m.speed)>1.5&&(!t.bumpAt||time.now-t.bumpAt>.52)){
   t.bumpAt=time.now;sound(tape.load,t,{gain:.94,rate:.69});haptic('heavy')
  }
  if(-inward>.72*Math.hypot(dx-nx*stop,dz-nz*stop))m.speed=0
  else m.speed*=.978
 };};$run.rule=$r;$run.thing=$t;
 return [dx,dz]
}finally{$run.rule=$r;$run.thing=$t}}

export function brace(p){const $r=$run.rule,$t=$run.thing;try{
 const a=p.at;if(a.space!==1)return
 const go=p.motion.move
 let x=a.x,z=a.z
 function bead(X,Y,Z,r){
  const dy=Math.max(0,Math.abs(Y-a.y)-.6),R=r+.30
  if(dy>=R)return
  const dx=x-X,dz=z-Z,d2=dx*dx+dz*dz,limit=R*R-dy*dy
  if(d2>=limit)return
  const d=Math.sqrt(d2),nx=d?dx/d:1,nz=d?dz/d:0,depth=Math.sqrt(limit)-d
  x+=nx*depth;z+=nz*depth
  const v=Math.min(0,go.x*nx+go.z*nz);$z(go.x-=$adds(nx*v));$z(go.z-=$adds(nz*v))
 }
 function bar(X,Y,Z,U,V,W,r){
  const n=Math.ceil(Math.hypot(X-U,Y-V,Z-W)/.25)||1
  for(let i=0;i<=n;i++)bead(X+(U-X)*i/n,Y+(V-Y)*i/n,Z+(W-Z)*i/n,r)
 }
 for(const t of $havingAt($s1, 'drive','at')){let $g1=$run.rule=$runs($run.thing=t);
  const f=t.contactFrame
  if(!f||Math.abs(x-t.at.x)>10||Math.abs(z-t.at.z)>10)continue
  const b=f.body,id=t.drive.model,s=Math.sin(f.facing),c=Math.cos(f.facing),r=[1.51,1.25,1.79,1.66][id]
  bar(b.x-s*(2.23-r),b.y,b.z-c*(2.23-r),b.x+s*(id===1?1.97:.78),b.y,b.z+c*(id===1?1.97:.78),r)
  if(id===2)for(const side of [-1,1])bead(b.x+side*c*1.16,b.y,b.z-side*s*1.16,1.54)
  for(const l of f.pads){
   const u=l.x,v=l.y+.32*l.shoe,w=l.z,reach=l.shoe*.26
   const X=reach*Math.sin(l.yaw),Z=reach*Math.cos(l.yaw)
   bar(u-X,l.y+.24,w-Z,u+X*1.5,l.y+.24,w+Z*1.5,l.shoe*.24)
   bar(u,v,w,l.mx,l.my,l.mz,.245);bead(l.mx,l.my,l.mz,.42)
   bar(l.mx,l.my,l.mz,l.X,l.Y,l.Z,.28);bead(l.X,l.Y,l.Z,.46)
  }
  for(const q of f.parts){if(!q?.at||!q.die||q.ml!==q.ms||q.die.size<1.3)continue
   bead(q.at.x,q.at.y,q.at.z,Math.min(.84,q.size.x*.23))
  }
 };$run.rule=$r;$run.thing=$t;
 if(x!==a.x||z!==a.z){a.x=x;a.z=z}
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("contact.js",$m,{"game":true});
