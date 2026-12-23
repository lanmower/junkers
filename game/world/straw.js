import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{detail,gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./straw.js";$run.rule=3;const $s0=$site("straw.js",20,0),$s1=$site("straw.js",25,1),$s2=$site("straw.js",41,2),$s3=$site("straw.js",111,3);import {heldDirection} from "./heldView.js"
import {heldView} from "./heldView.js"

import {scatter} from "./geometry/scatter.js"
import {column,lies} from "./land/ground.js"
export const schema={gust:'u16',flower:'bool',held:'u16',sun:'f32',cells:'u16',stride:'u16',draw:'u16',samples:'u16',shadow:'u16',shade:'u16',sunSamples:'u16',overSamples:'u16',over:'u16'}
export const local=true
export const pointerEvents='none'
export const bounds=3
export const vertexCount=6
export const instances='straw_cells'
const stands=new Map( []);


let sweptRegistry=null
function sweep(){const $r=$run.rule,$t=$run.thing;try{
 if(sweptRegistry===stands)return
 const current=new Set()
 for(const tile of stands.values())for(const t of tile.row)current.add(t)
 $run.rule=2;for(const t of $havingAt($s0, 'straw')){$run.thing=t;if(!current.has(t))destroy(t);};$run.thing=$t;
 sweptRegistry=stands;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
const freeWind=[]
let nextWind=1
export const windRows=$havingAt($s1, 'straw','at')
export const buffers={windCache:()=>65536*16}
export const windCount=()=>mainCamera?.at?.space===1?nextWind:0
function grow(cx,cz){
 const row=[]
 let seed=(Math.imul(cx,17389)^Math.imul(cz,71197)^2413)>>>0
 const dice=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(const flower of [false,true]){
  const layer=flower?scatter.daisies:scatter.grass,n=Math.round(8/layer.spacing)
  for(let i=0;i<n*n;i++){
   const x=cx*8+(i%n+dice())*8/n,z=cz*8+(Math.floor(i/n)+dice())*8/n,chance=dice()
   if(chance>(flower?.43:.075))continue
   const y=column(x,z),up=.2/Math.hypot(.2,column(x+.2,z)-y,column(x,z+.2)-y)
   const [clay,stone]=lies(x,y,z,up,0),where=layer.where(x,y,z,up,{clay,stone})
   if(chance>=(flower?where:where.density))continue
   const s=flower?1:where.size
   row.push($spawnAt($s2, {straw:{gust:freeWind.pop()||(nextWind<65536?nextWind++:0),flower,cells:0,sun:flower?1:where.light*(.86+.27*dice())},at:[1,x,y-.015,z],size:[s,s,s],rotation:[0,dice()*6.283,0],passable:true}))
  }
 }
 return row
}



const pitch=[640,256,96,44,20],cheap=[448,176,68,32,20],offset=[0,640,896,992,1036]
const lengths=new Uint16Array(768*5),installed=new Uint8Array(24)


const needsLimit=1<<24
let stripChanged=0
export function plantStrip(plates,first,data){
 let base=160
 for(let i=0;i<5;i++){
  const at=2*(768*offset[i]+first*pitch[i]),n=64*pitch[i]
  lengths.set(data.subarray(i*32,i*32+32),i*768+first)
  plates.set(data.subarray(base,base+n),at);gpu.writeBuffer(plates,at,n);base+=n
 }
 installed[first>>5]=1;stripChanged|=1<<(first>>5)
}
const ring=[]
for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++)if(x*x+z*z<=49)ring.push({x,z,r:x*x+z*z})
ring.sort((a,b)=>a.r-b.r)
let lastX,lastY,lastZ,phase=0,gridX,gridZ,nextTile=0,low=false,lastYaw,lastPitch,pricing=null
let settleGrass=12
function allot(s,limit){
 
 
 
 const shadowLimit=Math.min(limit,low?32:44)
 const draw=Math.min(s.samples,limit),shade=Math.min(s.sunSamples,shadowLimit),cells=Math.max(draw,draw?12:0)
 if(s.draw!==draw)s.draw=draw
 if(s.shade!==shade)s.shade=shade
 const over=Math.min(s.overSamples,shadowLimit)
 if(s.over!==over)s.over=over
 if(s.cells!==cells)s.cells=cells
}
function place(t,cam,sunYaw,sunPitch){
 const s=t.straw,p=t.at
 const n=s.stride,dx=cam.x-p.x,dz=cam.z-p.z,ry=cam.y-p.y,h=dx*dx+dz*dz,d2=2.25*(h+ry*ry)
 const mip=d2*.5625>(n===20?1764:1936)?4:d2>(n&&n<=44?961:1089)?3:d2>(n&&n<=96?248.0625:297.5625)?2:d2>(n&&n<448?96.04:121)?1:0
 const flower=s.flower,dy=ry-(flower?.33:.49)*t.size.y,rotation=t.rotation.y,prev=s.held
 const v=heldDirection(t,prev?prev-1:null,dx,dy,dz,rotation,h)
 const off=flower?384:0
 
 
 const shadow=t.grassSun===sunYaw&&t.grassRotation===rotation&&t.grassPitch===sunPitch?s.shadow:sunPitch+(Math.round((sunYaw-rotation)*16/Math.PI)&31)
 if(t.grassSun!==sunYaw||t.grassPitch!==sunPitch||t.grassRotation!==rotation){t.grassSun=sunYaw;t.grassPitch=sunPitch;t.grassRotation=rotation}
 const stride=pitch[mip],limit=low?cheap[mip]:stride
 const bank=Math.max(3,mip)*768+off
 const wait=(1<<((v+off)>>5))|(1<<((shadow+off)>>5))|(1<<((352+off)>>5))
 const seen=installed[(v+off)>>5]?v:prev?prev-1:v
 const samples=lengths[mip*768+seen+off],sunSamples=lengths[bank+shadow],overSamples=lengths[bank+352]
 if(s.stride!==stride)s.stride=stride
 if(prev!==seen+1)s.held=seen+1
 if(s.shadow!==shadow)s.shadow=shadow
 if(s.samples!==samples)s.samples=samples
 if(s.sunSamples!==sunSamples)s.sunSamples=sunSamples
 if(s.overSamples!==overSamples)s.overSamples=overSamples
 allot(s,limit)
 return wait|(samples>cheap[mip]||Math.max(sunSamples,overSamples)>cheap[Math.max(3,mip)]?needsLimit:0)
}
export function tend(){const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 $run.rule=2;sweep()
 const cam=mainCamera?.at;if(!cam||cam.space!==1)return
 const a=Math.floor(cam.x/8),b=Math.floor(cam.z/8)
 let sunYaw=-2.26,sunPitch=224
 for(const t of $havingAt($s3, 'light/sun','rotation')){
  sunYaw=t.rotation.y;sunPitch=32*Math.round((.5-t.rotation.x/Math.PI)*11);break
 }
 const reduced=detail<(low?.85:.71)
 const resized=reduced!==low,force=lastYaw!==sunYaw||lastPitch!==sunPitch||pricing!==allot
 pricing=allot
 low=reduced;lastYaw=sunYaw;lastPitch=sunPitch
 const moved=cam.x!==lastX||cam.y!==lastY||cam.z!==lastZ;lastX=cam.x;lastY=cam.y;lastZ=cam.z
 if(moved||force||resized||stripChanged)settleGrass=12
 else if(nextTile===ring.length&&settleGrass<=0)return
 else settleGrass--
 phase=(phase+1)%12
 if(a!==gridX||b!==gridZ){
  nextTile=0;gridX=a;gridZ=b
  for(const [key,tile] of stands)if((tile.row.length&&!tile.row[0].at)||(tile.x-a)**2+(tile.z-b)**2>64){for(const t of tile.row){if(t.straw?.gust)freeWind.push(t.straw.gust);destroy(t)};stands.delete(key)}
 }
 while(nextTile<ring.length){
  const q=ring[nextTile++],x=a+q.x,z=b+q.z,key=x*65536+z
  if(stands.has(key))continue
  stands.set(key,{x,z,row:grow(x,z),due:true});break
 }
 for(const tile of stands.values()){
  if(stripChanged&tile.waiting)tile.inkDue=true
  if(resized&&(tile.waiting&needsLimit)&&!tile.due&&!force){
   
   for(const t of tile.row){const s=t.straw;if(s){const n=s.stride;allot(s,low?(n===640?448:n===256?176:n===96?68:n===44?32:20):n)}}
  }
  if(!force&&!tile.due){
   const dx=tile.x-a,dz=tile.z-b,r=dx*dx+dz*dz
   const stride=r<=4?1:r<=9?3:r<=25?6:12
   if((phase+tile.x+tile.z*5)%stride!==0)continue
   const travel=(tile.px-cam.x)**2+(tile.py-cam.y)**2+(tile.pz-cam.z)**2
   if(!tile.inkDue&&(travel===0||r>4&&travel<r*.0016))continue
  }
  tile.px=cam.x;tile.py=cam.y;tile.pz=cam.z;tile.due=tile.inkDue=false;tile.waiting=0
  for(const t of tile.row){
   if(!t.straw||!t.at){tile.due=true;continue}
   tile.waiting|=place(t,cam,sunYaw,sunPitch)
  }
 }
 stripChanged=0;$run.rule=$r;
}finally{$run.rule=$q;$run.thing=$t}}
export const shader=`
var<storage,read_write> windCache:array<vec4f>;
fn freshWind(i:u32){
 if(i>=windRows_count()){return;}
 let k=windRows_k(i);let slot=u32(straw_gust(k));if(slot==0u||straw_draw(k)==0.){return;}
 let data=tuftWind(k);windCache[slot]=data;
}
fn tuftWind(k:Thing)->vec4f{
 let x=at_x(k);let z=at_z(k);let a=x*.57+z*.41;
 let tick=select(floor(camera.time*15.)/15.,camera.time,straw_flower(k)>.5);
 return vec4f(.11*sin(tick*2.1+x*.8+z*.37),cos(a),sin(a),1.);
}
struct VertexOutput{at:vec3f, @interpolate(flat) pigment:u32,outline:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let shade=camera.fov==0.;let overhead=shade&&camera.forward.y<-.99;
 let count=select(u32(straw_draw(k)),12u,shade&&straw_draw(k)>0.);
 if(i>=count||(!shade&&inspectingInk()&&i!=0u)){return VertexOutput(vec3f(at_x(k),at_y(k),at_z(k)),0u,vec3f());}
 let flower=straw_flower(k)>.5;let mid=select(.49,.33,flower);let ctr=toWorld(vec3f(0.,mid,0.),k);
 let slot=u32(straw_gust(k));var wind=windCache[slot];if(slot==0u||wind.w==0.){wind=tuftWind(k);}
 // Shadow-only tuft silhouette. Each blade is one continuous tapered
 // ribbon rather than disconnected squares from the reduced relief page.
 if(shade){
  let j=f32(i);let q=round(botanicalCorner(v.vertexIndex));
  let bladeFrame=groveAxes[1834u+i];let v0=bladeFrame[0];
  let dir=vec3f(v0.x*wind.y-v0.y*wind.z,0.,v0.y*wind.y+v0.x*wind.z);let reach=v0.z;
  let h=select(bladeFrame[1].x,bladeFrame[1].y,flower);
  let height=h*q.y;
  var blade=dir*(.046+reach*q.y)+vec3f(0.,height-.015,0.);
  blade.x+=height*height*wind.x;
  let side=normalize(cross(camera.forward,rotate(dir*reach+vec3f(0.,h,0.),k))+vec3f(.0001,0.,0.));
  let w=mix(.04,.019,q.y)*size_y(k);
  return VertexOutput(toWorld(blade,k)+side*((q.x-.5)*w),0u,vec3f());
 }
 let view=u32(straw_held(k)-1.);
 let stride=u32(straw_stride(k));let cells=select(stride,min(44u,stride),shade);
 let small=cells==96u;let nearView=cells==640u;
 var first=select(select(768u*640u,768u*896u,small),0u,nearView);
 var halfSide=select(select(32.,16.,small),64.,nearView);
 var ppm=select(select(36.,19.,small),68.,nearView);
 if(cells==44u){first=768u*992u;halfSide=12.;ppm=14.;}
 if(cells==20u){first=768u*1036u;halfSide=8.;ppm=10.;}
 if(!shade&&inspectingInk()){
  if(i!=0u){return VertexOutput(ctr,0u,vec3f());}
  let f=frameCorner(v.vertexIndex);let w=2.*halfSide/ppm;
  let pos=botanicalOffset(32768u<<16u,f,view,0.,1./w)+vec3f(0.,mid,0.);
  return VertexOutput(toWorld(pos,k),0u,vec3f(f,frameWidth(ctr,w*size_y(k))));
 }
 let samples=u32(select(select(straw_samples(k),straw_sunSamples(k),shade),straw_overSamples(k),overhead));
 let index=select(i,(i*samples+samples/2u)/max(1u,count),samples>count);
 let tex=plantPlates[first+(view+select(0u,384u,flower))*cells+index];
 if(tex.x==0u){return VertexOutput(ctr,0u,vec3f());}
 let corner=(botanicalCorner(v.vertexIndex)-.5)*fieldCoverage(k,ppm)+.5;
 var p=botanicalOffset(tex.x,corner,view,halfSide,ppm);p.y+=mid;

 p.x+=p.y*p.y*wind.x;
 return VertexOutput(toWorld(p,k),tex.y,vec3f());
}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn castShadow(c:VertexOutput)->bool{return true;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.outline,2u);}
 let n=printNormal(worldNormal(botanicalNormal(c.pigment),c.thing));let albedo=botanicalDye(c.pigment)*straw_sun(c.thing);
 faceNormal(vec3f());return printDepth(printLighting(Lit(albedo,c.at,n,.95,0.,albedo*.095)),c.at);
}`

;$run.rule=2;$module("straw.js",$m,{"game":true});
