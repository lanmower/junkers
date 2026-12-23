import{module as $module,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./skitter.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {shadowOnly} from "./proxyInk.js"
import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
import {height} from "./land/land.js"
export const schema={snake:'bool',born:'time',heading:'f32'}
export const bounds=3
export const shader=shadowOnly(`var body=v.at;
 let wave=floor(camera.time*15.)*.85;
 let serp=skitter_snake(k)>.5;
 if(serp){
  let z=body.z;let phase=camera.time*9.2-z*8.6;let amp=.038+.105*smoothstep(-.51,.13,z);
  body.x+=amp*sin(phase);body.z-=.145*max(0.,z+.28);
 }else{body.x+=.043*sin(wave-body.z*10.)*smoothstep(-.32,.3,body.z);}
 if(!serp){body.z+=.085*sin(wave+select(0.,3.14159,v.at.z>0.))*clamp(v.at.x*6.,-1.,1.);}
 c.at=toWorld(body,k);`)+`
fn castShadow(c:VertexOutput)->bool{return true;}`
export function mesh(m,lod,t){const snake=t.skitter.snake
 build(m,g=>{
 if(!snake){
  const hide=[.49,.054,98],dust=[.62,.067,71],belly=[.69,.061,78],ink=[.306,.035,54]
  const skin=(c,a,b,r,q)=>{g.color(...c);g.cylinder(a,b,r,q,10)}
  g.color(...hide);g.sphere([0,.104,-.014],[.126,.087,.276],16)
  g.color(...belly);g.sphere([0,.075,-.04],[.114,.058,.222],12)
  skin(hide,[0,.11,-.17],[0,.145,-.342],.086,.067)
  g.color(...dust);g.sphere([0,.146,-.364],[.102,.068,.116],12)
  skin(dust,[0,.14,-.386],[0,.128,-.525],.078,.037)
  for(let j=0;j<16;j++){
   const pt=i=>[.078*Math.sin(i*.28),.1-.004*i,.14+i*.046]
   skin(j%5===2?ink:j%5===1?dust:hide,pt(j),pt(j+1),.088-j*.005,.083-j*.005)
  }
  for(const s of [-1,1]){
   g.color(...ink);g.sphere([s*.085,.166,-.396],[.019,.017,.026],8)
   g.color(.16,.013,47);g.sphere([s*.096,.17,-.402],.011,8)
   for(let j=0;j<8;j++){
    const z=-.18+j*.049,y=.104+.073*Math.sqrt(1-z*z/.073)
    g.color(...(j%3===0?dust:ink));g.sphere([s*(.045+.012*Math.cos(j*5)),y,z],[.032,.012,.016],7)
   }
   for(const z of [-.162,.152]){
    const a=[s*.065,.109,z],b=[s*.195,.078,z-z*.54],c=[s*.25,.02,z+z*.58]
    skin(hide,a,b,.044,.034);skin(dust,b,c,.031,.017)
    for(let j=-2;j<=2;j++)skin(ink,c,[s*(.294+.013*j),.009,c[2]-.046+.024*j],.009,.004)
   }
  }
  return
 }
 
 const ink=[.27,.035,45],ivory=[.81,.071,79],amber=[.79,.145,74]
 const rings=[[-.626,.015,.014,.141],[-.61,.054,.032,.143],[-.54,.092,.054,.15],[-.466,.117,.063,.147],[-.415,.095,.055,.137],[-.367,.054,.045,.121]]
 for(let j=0;j<=60;j++){
  const u=j/60,r=(.056+.021*Math.sin(Math.min(1,u*1.35)*Math.PI))*(1-.965*Math.pow(u,4))
  rings.push([-.33+1.31*u,r,r*.86,r*.86+.008+.057*Math.exp(-u*17)])
 }
 const skin=rings.map(([z,r,h,y],j)=>Array.from({length:16},(_,i)=>{
  const a=i*Math.PI/8,k=1+.024*Math.sin(j*2.4+i*4.8)
  return [r*Math.sin(a)*k,y+h*Math.max(-.89,Math.cos(a))*k,z]
 }))
 g.smooth(.88)
 for(let j=0;j<skin.length-1;j++)for(let i=0;i<16;i++){
  const k=(i+1)%16,d=Math.min(i,15-i),a=skin[j],b=skin[j+1],f=Math.abs(((j+1)%10)-5)+d*1.08
  let col=d>=6?ivory:j<6?(d===3?ink:d===4?ivory:[.56,.09,59]):f<3.1?[.39,.077,42]:f<4.1?ink:f<5.2?ivory:d===4&&j%5<2?ink:[.635,.086,68]
  g.color(col[0]+.045*Math.sin(17*j+42*i),col[1],col[2]);g.quad(a[i],b[i],b[k],a[k])
 }
 function oval(x,y,z,w,h,l,col){g.color(...col);const pt=(i,j)=>{const a=i*Math.PI/5,b=(j/6-.5)*Math.PI;return [x+w*Math.cos(a)*Math.cos(b),y+h*Math.sin(b),z+l*Math.sin(a)*Math.cos(b)]};for(let i=0;i<10;i++)for(let j=0;j<6;j++)g.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1))}
 for(const d of [-1,1]){
  oval(d*.082,.177,-.531,.026,.025,.028,ink);oval(d*.092,.184,-.539,.019,.019,.021,amber);oval(d*.103,.19,-.546,.008,.018,.007,ink)
  oval(d*.042,.161,-.598,.009,.006,.009,ink)
 }
 oval(0,.141,-.618,.034,.021,.015,ink)
 })}
export function step(t,dt=$run.dt){const s=t.skitter,a=time.now-s.born,p=t.at
 const angle=s.heading+(s.snake?.28:.59)*Math.sin(a*4.2),run=(a<.65?3.6:a%2<1.48?2.45:.55)*dt
 t.rotation.y=angle;$z(p.x-=$adds(Math.sin(angle)*run));$z(p.z-=$adds(Math.cos(angle)*run))
 const y=height(1,p.x,p.z);p.y=y-Math.max(0,a-9)*.6
 t.rotation.x=Math.atan2(height(1,p.x-Math.sin(angle)*.35,p.z-Math.cos(angle)*.35)-y,.35)
}

;$run.rule=2;$module("skitter.js",$m,{"step":"each","game":true});
