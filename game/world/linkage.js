import{module as $module,on}from"../../spawn/core/world.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./linkage.js";$run.rule=3;import {frame} from "./footing.js"


const anchors=new Float32Array(160)
export const buffers={coachAnchors:anchors}
let lampsReady=false
on('gpu',()=>{lampsReady=true;gpu.writeBuffer(anchors)})
export function setShadow(index,m,body,pads){
 const base=index*80
 const span=[1.55,1.2,2.21,1.68][m.model]
 anchors[base]=body.x;anchors[base+1]=body.y;anchors[base+2]=body.z;anchors[base+3]=span
 anchors[base+4]=pads.length
 let i=base+8
 for(const pad of pads){
  anchors[i++]=pad.x;anchors[i++]=pad.y;anchors[i++]=pad.z;anchors[i++]=pad.shoe
  anchors[i++]=pad.mx;anchors[i++]=pad.my;anchors[i++]=pad.mz;anchors[i++]=Math.cos(pad.yaw)
  anchors[i++]=pad.X;anchors[i++]=pad.Y;anchors[i++]=pad.Z;anchors[i++]=Math.sin(pad.yaw)
 }
 if(lampsReady)gpu.writeBuffer(anchors,base,80)
}
export function linkage(m,l,fold,F,shell,put){
 function cylinder(id,x,y,z,dx,dy,dz,len,ax,ay,az){
  const zx=ay*dz-az*dy,zy=az*dx-ax*dz,zz=ax*dy-ay*dx
  put(id,x,y,z,len*1.21,Math.atan2(zx,zz),Math.atan2(ay,dy),Math.atan2(-zy,Math.hypot(zx,zz)))
 }
 function telescope(x,y,z,X,Y,Z,nominal,ax,ay,az){
  const d=Math.max(.0001,Math.hypot(X-x,Y-y,Z-z)),dx=(X-x)/d,dy=(Y-y)/d,dz=(Z-z)/d
  
  const len=Math.min(.84*d,Math.max(.575*d,nominal)),a=.5*len,b=d-a
  cylinder(1,x+a*dx,y+a*dy,z+a*dz,dx,dy,dz,len,ax,ay,az)
  cylinder(2,x+b*dx,y+b*dy,z+b*dz,dx,dy,dz,len,ax,ay,az)
 }
 const {sign,f,p,lift}=l
 
 const shoe=[1.64,2.04,1.97,1.76][m.model]
 const sole=frame(p.yaw,p.pitch,p.roll),off=sole(0,.14*shoe,.09*shoe),ankle=sole(0,.324*shoe,0)
 const x=p.x+ankle[0],y=p.y+ankle[1],z=p.z+ankle[2]
 const [X,Y,Z]=shell(sign*[.69,.72,1.51,.77][m.model],m.model===2?-.355:-.29,f*(m.model===2?.86:.51))
 const dx=x-X,dy=y-Y,dz=z-Z,L=Math.max(.001,Math.hypot(dx,dy,dz))
 
 
 
 
 const pump=l.pump??0,ram=l.ram??0
 
 
 const lock=l.lock??0,fire=l.fire??0
 
 
 const tuck=m.model===1?Math.max(fold,Math.min(1,Math.max(0,(2.9-L)/1.45))):0
 
 
 const upper=1.46*tuck+(1-tuck)*2*(1.09-.16*lift-.115*pump+.16*ram+.32*lock-.12*fire)
 const lower=1.67*tuck+(1-tuck)*2*(1.41-.32*lift+.238*pump-.11*ram-.36*lock+.26*fire)
 const span=Math.max(L*1.038,Math.min(upper+lower,L*(1.72-.16*fold)))
 const ratio=Math.min(.52,Math.max(.425,upper/(upper+lower)))
 const A=span*ratio,B=span-A
 const q=(A*A-B*B+L*L)/(2*L),bend=Math.sqrt(Math.max(0,A*A-q*q))
 const pole=m.model===1?F(sign*(.46+.76*tuck),.04,-1.46):m.model===2?F(sign*1.48,1.06,f*.24):m.model===3?F(sign*.73,.85,f*1.12):F(sign*(.83-.39*pump+.17*ram),1,f*(.28+.12*pump)),k=(pole[0]*dx+pole[1]*dy+pole[2]*dz)/(L*L)
 const ux=pole[0]-dx*k,uy=pole[1]-dy*k,uz=pole[2]-dz*k
 
 
 let px=ux,py=uy,pz=uz
 const bias=Math.max(0,1-Math.hypot(ux,uy,uz)/.54)
 if(bias>0){
  const alt=F(sign*.19,1,m.model===1?.55:-f*.4),dot=(alt[0]*dx+alt[1]*dy+alt[2]*dz)/(L*L)
  px+=(alt[0]-dot*dx)*bias;py+=(alt[1]-dot*dy)*bias;pz+=(alt[2]-dot*dz)*bias
 }
 const r=bend/Math.max(.00001,Math.hypot(px,py,pz))
 const mx=X+dx*q/L+px*r,my=Y+dy*q/L+py*r,mz=Z+dz*q/L+pz*r
 
 const azimuth=Math.atan2(mx-X,mz-Z),elevation=-Math.atan2(my-Y,Math.hypot(mx-X,mz-Z))
 const socket=[1.16,1.02,1.27,1.19][m.model]
 const reach=.29*socket/Math.max(.01,Math.hypot(mx-X,my-Y,mz-Z))
 put(5,X+(mx-X)*reach,Y+(my-Y)*reach,Z+(mz-Z)*reach,socket,azimuth,0,elevation)
 const al=Math.max(1e-9,L*Math.hypot(px,py,pz))
 const ax=(dy*pz-dz*py)/al,ay=(dz*px-dx*pz)/al,az=(dx*py-dy*px)/al
 telescope(X,Y,Z,mx,my,mz,1.26-.35*tuck,ax,ay,az)
 telescope(x,y,z,mx,my,mz,1.64-.40*lock-.62*tuck,ax,ay,az)
 const hx=X-mx,hy=Y-my,hz=Z-mz
 const zx=ay*hz-az*hy,zy=az*hx-ax*hz,zz=ax*hy-ay*hx
 put(3,mx,my,mz,[.94,.78,1.18,1.04][m.model],Math.atan2(zx,zz),Math.atan2(ay,hy/A),Math.atan2(-zy,Math.hypot(zx,zz)))
 
 
 put(4,p.x+off[0],p.y+off[1],p.z+off[2],shoe,p.yaw,p.roll,p.pitch)
 return {mx,my,mz,X,Y,Z,ax,ay,az,lift,x:p.x,y:p.y,z:p.z,yaw:p.yaw,pitch:p.pitch,roll:p.roll,sign,f,shoe}
}

;$run.rule=2;$module("linkage.js",$m,{"game":true});
