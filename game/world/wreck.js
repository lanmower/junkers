import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./wreck.js";$run.rule=3;import {cabins} from "./outpost.js"
import {lost} from "./fleet.js"
import {shadowOnly} from "./proxyInk.js"
import {build} from "./mesh/mesh.js"
import {bedHeight} from "./bedHeight.js"
export {attributes} from "./mesh/mesh.js"
export const schema={kind:'u8',slot:'u8'}
export const bounds=110
export const shader=shadowOnly()+`
fn castShadow(c:VertexOutput)->bool{return true;}`
export function step(t){
 const p=t.at,w=t.wreck
 if(p.space!==1)return
 const slot=w.slot
 if(slot>=10&&slot<30){
  if(w.kind>4)return
  const burial=w.kind===3||w.kind===4?1.37:w.kind===1?.68:.85
  const y=bedHeight(t)-burial*t.size.y
  if(Math.abs(p.y-y)>.01)p.y=y
  return
 }
 const base=bedHeight(t)-.24+(slot>=30?(w.kind===3?-1.12*t.size.y:w.kind===2?-4:-3):0)
 if(Math.abs(p.y-base)>.01)p.y=base
}
export function mesh(m,lod,t){const kind=t.wreck.kind
 if(kind>=5){
  
  if(kind>=22){
   build(m,g=>{g.flat();for(const row of cabins[kind-22]){
    const [,type,x,y,z,w,,, ,h,,,rise,d]=row
    if(type!==1){
     if(row[8]>.29){
      const circ=(end,j)=>{const u=j*Math.PI/8,r=row[8],a=end?5:2,v=Math.sin(u)*r,b=Math.cos(u)*r
       return row[2]===row[5]?[row[a]+v,row[a+1],row[a+2]+b]:[row[a],row[a+1]+v,row[a+2]+b]}
      for(let j=0;j<16;j++)g.quad(circ(false,j),circ(false,j+1),circ(true,j+1),circ(true,j))
     }
     continue
    }
    const P=(i,j,k)=>[x+w*i,y+h*j+rise*k,z+d*k]
    for(const j of [0,1]){
     g.quad(P(j,0,0),P(j,1,0),P(j,1,1),P(j,0,1))
     g.quad(P(0,j,0),P(1,j,0),P(1,j,1),P(0,j,1))
     g.quad(P(0,0,j),P(1,0,j),P(1,1,j),P(0,1,j))
    }
   }})
   return
  }
  if(kind>=15)return
  build(m,g=>{
   g.flat()
   for(const rec of lost[kind-5]){
    const [,type,x,y,z,a,b,c,r,R]=rec
    if(type===1)g.box([x,y,z],[x+a,y+rec[9],z+rec[13]],0)
    else if(Math.hypot(a-x,b-y,c-z)>.0001)g.cylinder([x,y,z],[a,b,c],r,R,Math.max(r,R)>.6?12:6)
   }
  })
  return
 }
 build(m,g=>{
 const brass=[.82,.14,79],ivory=[.91,.05,83],verd=[.56,.09,190],rust=[.53,.14,39],steel=[.375,.035,257],iron=[.251,.022,270],red=[.65,.2,35],gold=[.88,.153,86]
 const paint=c=>{g.color(...c);g.metalness(([iron,steel,rust,verd,brass,ivory,red,gold].indexOf(c)+1)/10)}
 const pin=(c,a,b,r,R=r,n=14)=>{paint(c);g.cylinder(a,b,r,R,lod===0?Math.min(n, n>=24?20:10):n)}
 const shaft=(c,x,y,z,h,r,R=r)=>pin(c,[x,y,z],[x,y+h,z],r,R)
 const plate=(c,x,y,z,w,h,d)=>{paint(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],lod===0?0:Math.min(.075,w*.18,h*.18,d*.18))}
 const roll=(c,z,d,r,R=r)=>pin(c,[0,0,z],[0,0,z+d],r,R,24)
 const turn=(x,y,z,ang,fn)=>{g.save();g.translate(x,y,z);g.rotate(0,0,ang);fn();g.restore()}
 const ring=(c,z,r,w)=>{paint(c);g.torus([0,0,z],[0,0,1],r,w,lod===0?20:32)}
 const pipe=(c,r,...a)=>{paint(c);g.tube(a,r,8)}
 const TAU=Math.PI*2
 
 const flange=(z,r,n,s)=>{ring(iron,z,r,.14);ring(brass,z+.075*s,r,.076)
 for(let j=0;j<n;j++)turn(0,0,z,j*TAU/n,()=>pin(j%4?steel:brass,[0,r,.1*s],[0,r,.22*s],.098,.085,6))}
 const cable=(a,b,sag)=>{const pts=[];for(let j=0;j<=10;j++){let u=j/10;pts.push(a.map((v,i)=>v+(b[i]-v)*u-(i===1?4*sag*u*(1-u):0)))}pipe(iron,.065,...pts)}
 if(kind>=3){
 turn(0,6,0,0,()=>{
 for(let j=0;j<16;j++)turn(0,0,0,j*TAU/16,()=>{for(let z of [-4,4]){pin(steel,[0,4.63,z],[0,5.67,z],.145);pin(iron,[0,4.63,z],[1.95,5.16,z],.117)}if(j%3===1)pin(rust,[0,4.63,-4],[0,4.63,4],.19)})
 for(let z of [-4,4]){ring(steel,z,4.65,.17)}
 for(let z of [-4,4]){ring(rust,z,5.6,.34);ring(brass,z+.27,5.65,.117);ring(steel,z,5.26,.12);for(let j=0;j<24;j++)turn(0,0,z,j*TAU/24,()=>plate(iron,0,5.6,.34,.2,.23,.16))}
 for(let j=0;j<10;j++)turn(0,0,0,j*TAU/10,()=>{pin(steel,[0,5.45,-4],[0,5.45,4],.14);if(kind===4||j>=4&&j<=6)plate(j%3?rust:verd,0,5.37,0,3.51,.2,7.94);else cable([0,5.42,-4],[0,5.42,4],1.42)})
 for(let s of [-1,1]){plate(steel,s*3,-2,0,2,.32,8);for(let j=-3;j<4;j++)shaft(brass,s*4,-2,j,1,.055);pin(rust,[s*4,-1,-4],[s*4,-1,4],.1)
 pin(iron,[s*4,-1.5,-4],[s*4,-1.5,4],.08);pin(rust,[s*4,-2,-4],[s*4,2,4],.14);pin(steel,[s*4,2,-4],[s*4,-2,4],.13)}
 if(kind===4){roll(iron,3.8,.36,5.3);roll(verd,4,.86,5.4,3.67);ring(brass,4.9,3.57,.3);roll(steel,4.95,.3,3.21);for(let j=0;j<15;j++)turn(0,0,0,j*TAU/15,()=>plate(rust,0,1.9,5.2,.34,2.41,.41));roll(brass,5,1,.93,.7)}
 });return}
 
 turn(0,.7,0,.09,()=>{plate(iron,0,0,0,6.3,2.6,3.6);for(let i=-3;i<=3;i++){
 plate(i%2?steel:rust,i*.92,.15,0,.87,2.2,3.8);for(const s of [-1,1])pin(brass,[i*.92,.85,1.88*s],[i*.92,.85,2*s],.102)
 }plate(brass,0,1.1,0,6.65,.15,4)})
 if(kind===0){
 
 turn(-.75,5.15,0,-.26,()=>{
 
 for(const s of [-1,1]){
 flange(.51*s,4.35,32,s);ring(rust,.34*s,3.93,.115)
 for(let j=0;j<8;j++)turn(0,0,0,j*TAU/8,()=>{
 for(const h of [-1,1]){pin(steel,[h*.19,1.36,s*.44],[h*1.17,3.81,s*.4],.125,.075);plate(brass,h*.21,2.55,s*.356,.067,2.04,.09)}
 plate(rust,0,1.63,.35*s,.93,.61,.27);pin(brass,[0,1.63,.49*s],[0,1.63,.62*s],.15,.14,6)
 });flange(s>0?1.71:-1.91,1.17,12,s)}
 roll(steel,-2.29,.42,.7);roll(brass,-2.42,.16,.53);roll(iron,-2.46,.11,.32)
 ring(steel,0,4.38,.52);ring(brass,.38,4.36,.17);ring(rust,-.39,4.42,.19);ring(iron,0,3.79,.14)
 for(let j=0;j<24;j++)turn(0,0,0,j*TAU/24,()=>{
 if(j<4||j>6)plate(j%3?rust:brass,0,5,0,.69,.84,1.1)
 if(j%3===0){plate(j===9?red:verd,0,2.45,0,.48,3.64,.67);plate(brass,0,3.75,0,.83,.46,.84);pin(ivory,[0,4.37,.48],[0,4.37,.61],.13)}
 });roll(rust,-1.9,3.3,1.48);roll(brass,1.4,.32,1.31);roll(iron,1.72,.46,.94);roll(verd,2.18,.3,.65);roll(brass,2.48,.25,.37)
 pin(steel,[0,0,2.57],[4,-3.6,2.57],.32);pin(brass,[2,-1.8,2.57],[3.9,-3.52,2.57],.45)
 });
 
 turn(3.64,0,-1.21,-.146,()=>{
 for(const side of [-1,1]){shaft(steel,side*.54,0,0,10.8,.18,.125);for(let i=0;i<5;i++)pin(rust,[side*.54,i*2,0],[-side*.54,i*2+2,0],.084)}
 plate(iron,0,10.45,0,1.75,.45,1.13);turn(0,10.72,0,0,()=>{roll(rust,-.4,.8,.71);flange(.42,.52,8,1)})})
 cable([5.19,11.2,-1.2],[1.94,9.44,-1.55],1.13);cable([5.72,10.72,-1.2],[5.72,5,-1.2],0);shaft(brass,5.72,4.45,-1.2,.65,.33);turn(5.72,4.05,-1.2,0,()=>ring(steel,0,.37,.12))
 shaft(rust,2.9,0,-.9,6,.76);shaft(brass,2.9,5.6,-.9,.52,.89)
 }else if(kind===1){
 
 turn(0,1,0,-.18,()=>{shaft(rust,0,0,0,6,2.26);shaft(verd,0,5.9,0,1.4,2.26,1.22)
 for(let j=0;j<5;j++)shaft(j%2?steel:brass,0,j*1.38+.32,0,.25,2.42)
 for(let j=0;j<12;j++){g.save();g.rotate(0,j*TAU/12,0);shaft(j%3?iron:brass,0,.2,2.25,5.97,.13);g.restore()}
 for(let i=-1;i<2;i++){const h=6.1-1.7*Math.abs(i)+i*.9,x=1.29*i;shaft(iron,x,6,0,h,.67,.46);for(let j=1;j<=3;j++)shaft(j===2?ivory:rust,x,h+6-.48*j,0,.39,.54);shaft(brass,x,h+6,0,.52,.55,.84);shaft(iron,x,h+6.52,0,.035,.68)}
 
 for(let j=0;j<16;j++){g.save();g.rotate(0,j*TAU/16,0);plate(steel,0,6,2.57,1.09,.21,.88);shaft(rust,0,6,2.94,1,.063);pin(brass,[0,7,2.94],[1.125,7,2.716],.062);pin(iron,[0,5,2.22],[0,6,2.94],.115);g.restore()}
 for(let j=0;j<3;j++)pipe(j===1?rust:brass,.18,[-1+j,1,-2],[-1+j,2,-2.85],[-1+j,5.3,-2.85],[-1+j,5.7,-2]);
 turn(0,4.26,2.32,0,()=>{for(let i=-6;i<=6;i++)turn(0,0,.4,i*.36,()=>plate(i<-3?red:iron,0,.76,0,.083,i%3?.17:.31,.07));roll(iron,0,.32,1.27);ring(brass,.32,1.08,.145);roll(ivory,.31,.054,.94);pin(red,[0,0,.46],[.61,.59,.46],.09);roll(steel,.38,.16,.2)})
 });for(const s of [-1,1])pipe(brass,.25,[s*1.8,6,.6],[s*3.1,6,.6],[s*3.6,5.5,.6],[s*3.6,1,.6],[s*3,.7,1])
 }else{
 
 turn(0,4.24,0,.34,()=>{g.rotate(-.36,0,0);
 roll(iron,-4.8,4.8,1.94,3.68)
 for(let j=0;j<18;j++)turn(0,0,0,j*TAU/18,()=>{
  for(let i=0;i<3;i++){
   const z=-1.5*i,r=3.82+.355*z
   if((j===1||j===2||j===12||j===16)&&i!==1||j===6&&i!==0)continue
   paint((i+j*3)%7===0?rust:i===1?steel:verd)
   g.quad([-.17*r,r,z],[.17*r,r,z],[.17*(r-.5),r-.5,z-1.4],[-.17*(r-.5),r-.5,z-1.4]);
   pin(iron,[0,r,z],[0,r+.15,z],.093,.075,6)
  }
  pin(steel,[0,1.87,-5.38],[0,2.18,-4.46],.118)
  if(j%4!==1)pin(j%3?steel:rust,[0,.82,-5.94],[.29,1.76,-5.86],.14,.22)
 });ring(rust,-5.84,1.86,.16);ring(iron,-5.92,1.51,.11);roll(iron,-6.3,.6,.7,.96);roll(brass,-6.37,.09,.58);roll(iron,-6.4,.1,.4)
 for(let side of [-1,1])turn(0,0,0,side*1.44,()=>{
  for(let j=-1;j<=1;j++)pipe(j?steel:brass,.115,[j*.32,1.92,-5],[j*.32,2.99,-4.71],[j*.32,4.16,-1.4],[j*.32,3.52,-.8]);
  plate(rust,0,3.56,-3,1.27,.29,.41)
 });roll(iron,-4.8,.1,2.11);roll(iron,0,.35,3.79)
 flange(.98,3.53,28,1);flange(1.22,1.03,12,1);roll(iron,-5.49,.71,1.98);flange(-5.5,1.74,16,-1);roll(steel,-5.82,.48,.89)
 for(let i=0;i<12;i++)turn(0,0,0,i*TAU/12,()=>{pin(brass,[0,.63,-5.57],[0,1.78,-5.56],.105);if(i%3===0){pin(rust,[0,3.21,-1.76],[0,5.17,-3.93],.42,.14);pin(steel,[0,5.17,-3.93],[0,2.08,-5.36],.19)}})
 for(let j=0;j<4;j++)ring(j%2?rust:steel,-j*1.43,3.82-.51*j,.19)
 for(let j=0;j<12;j++)turn(0,0,0,j*TAU/12,()=>{
 pin(steel,[0,3.9,0],[0,2.13,-5.46],.14);if(j!==3&&j!==4){g.save();g.translate(0,2.25,.57);g.rotate(0,.47,-.26);plate(j%3?steel:brass,0,0,0,.73,2.56,.2);g.restore()}
 });ring(rust,.67,3.63,.32);ring(brass,.92,3.58,.14);roll(steel,.3,1.2,1.42,.9);roll(red,1.5,.96,.9,.25)
 });turn(-3,2,-2,.43,()=>{for(let i of [-1,1]){shaft(steel,i*.69,0,0,6.1+i*.58,.18);pin(rust,[i*.7,3,0],[i*1.77,0,.95],.19)}for(let i=0;i<5;i++)pin(iron,[-.7,i,0],[.7,i+1,0],.12);plate(rust,0,4.52,0,1.78,1.5,.34);plate(ivory,0,4.98,0,1.77,.21,.42)})
 }
 
 for(let s of [-1,1]){
  pin(iron,[s*3.55,-.42,2.6],[s*2.61,2.08,1.56],.19)
  for(let j=0;j<3;j++)pipe(j?steel:rust,.14,[s*1.88,1.75,-1.58],[s*3.56,1.33+j*.33,-1.65],[s*4.43,1.24+j*.33,-.73],[s*4.72,.86+j*.33,1.48],[s*5.4,-.13,2.25]);
 }
 for(let j=0;j<6;j++)plate(j%3?steel:rust,-1.5,1.85-j*.33,2+j*.35,1.36,.147,.43)
 for(let i=0;i<4;i++)turn(-3.4+i*2.33,.1,1.99,i*.47-.75,()=>{shaft(i%2?rust:steel,0,-.84,0,1.86,.49);shaft(brass,0,.71,0,.18,.54)})
 })}

;$run.rule=2;$module("wreck.js",$m,{"step":"each","game":true});
