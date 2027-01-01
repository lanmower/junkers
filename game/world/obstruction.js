import{module as $module,nearAt as $nearAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./obstruction.js";$run.rule=3;const $s0=$site("obstruction.js",7,0);import {height} from "./land/land.js"
import {rocksAt} from "./stone.js"

export function obstruction(t,x,y,z){
 const a=t.at,dx=x-a.x,dz=z-a.z,sy=a.y+3.4,d=Math.hypot(dx,dz),n=Math.ceil(d/.4)
 const rocks=rocksAt(a.x+dx*.5,sy,a.z+dz*.5,d*.5+1),walls=[]
 for(const h of $nearAt($s0, a,d+14,'wreck')){
 const k=h.wreck.kind;if(k>=5&&k<22)continue
 const home=k>=22
 walls.push([h.at,Math.sin(h.rotation.y),Math.cos(h.rotation.y),h.size.x*(home?4.22:2.1),h.size.z*(home?2.72:2.7),h.at.y+h.size.y*(home?(k===22?3.92:4.38):3.9)])
 }
 for(let i=1;i<=n;i++){
 const u=i/n,X=a.x+u*dx,Y=sy+u*(y-sy),Z=a.z+u*dz
 if(rocks(X,Z,height(1,X,Z))>=Y)return [X,Y,Z]
 for(const [b,s,c,w,l,top] of walls){if(Y>top||Y<b.y-1)continue
 const p=X-b.x,q=Z-b.z;if(Math.abs(p*c-q*s)<w&&Math.abs(p*s+q*c)<l)return [X,Y,Z]}
 }
 return null
}

;$run.rule=2;$module("obstruction.js",$m,{"game":true});
