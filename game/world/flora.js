import{detail,gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{Worker}from"../../spawn/device/device.mjs";import{changedAt as $changedAt,destroy,drop as $drop,havingAt as $havingAt,module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./flora.js";$run.rule=3;const $s0=$site("flora.js",424,0),$s1=$site("flora.js",442,1),$s2=$site("flora.js",443,2),$s3=$site("flora.js",447,3),$s4=$site("flora.js",457,4);import {heldDirection} from "./heldView.js"
import {foundry} from "./foundry.js"
import {heldView} from "./heldView.js"

import {finish} from "./retort.js"
import {tend,plantStrip} from "./straw.js"
import {refreshYard} from "./yard.js"
export const schema={first:'u32',count:'u32',view:'u16',mid:'f32',ppm:'f32'}
export const local=true
export const bounds=[30,30,30]
export const vertexCount=6
export const instances='flora_count'
const plates=new Uint32Array(2*2680000)
const joins=new Uint32Array(2680000-811008)
const patinaJobs=new Uint32Array(4*8192)
let patinaN=0,patinaSent=false
const finishEpoch={}
export function patinaCount(){patinaSent=true;return patinaN*64}
function stampPlate(first,count,view,ppm,id){
 const start=patinaN
 for(let j=0;j<count;j+=64){
  const off=4*patinaN++;patinaJobs[off]=first+j;patinaJobs[off+1]=Math.min(64,count-j)+(id===25?256:0);patinaJobs[off+2]=view;patinaJobs[off+3]=ppm*256
 }
 if(patinaN>start)gpu.writeBuffer(patinaJobs,start*4,(patinaN-start)*4)
}
export const buffers={patinaJobs,patinaInk:()=>598000*4,groveAxes:()=>1846*48,plantPlates:plates,plantCorners:joins}
export const shader=`
var<storage,read> plantCorners:array<u32>;
var<storage,read> plantPlates:array<vec2u>;
var<storage,read_write> groveAxes:array<mat3x3f>;
// Hold sparse relief samples through pixel-centre crossings. Expand only
// the footprint in the held capture plane, never its depth or centre.
fn fieldCoverage(k:Thing,ppm:f32)->f32{
 if(camera.fov<=0.){return 1.;}
 let eye=vec3f(at_x(k),at_y(k),at_z(k))-camera.at;
 let texels=dot(eye,camera.forward)*2.*tan(.5*camera.fov)*ppm/max(1.,camera.resolution.y*size_y(k));
 return clamp(1.26*texels,1.,2.15);
}
fn botanicalOffset(word:u32,corner:vec2f,view:u32,halfSide:f32,ppm:f32)->vec3f{
 let basis=groveAxes[select(view,view-640u,view>=1024u)];
 let xy=(vec2f(f32(word&255u),f32((word>>8u)&255u))+corner-halfSide)/ppm;
 return basis[0]*xy.x+basis[1]*xy.y+basis[2]*((f32(word>>16u)-32768.)/2048.);
}
var<storage,read> patinaJobs:array<vec4u>;
var<storage,read_write> patinaInk:array<u32>;
fn freshPatina(i:u32){
 let job=patinaJobs[i/64u];let lane=i%64u;if(lane>=(job.y&255u)){return;}
 let idx=job.x+lane;let tex=plantPlates[idx];let mid=select(.14,.83,job.y>=256u);
 var dye=tex.y;
 if(job.y>0u){
  let center=botanicalOffset(tex.x,vec2f(.5),job.z,128.,(f32(job.w)/256.))+vec3f(0.,mid,0.);
  if(abs(mid-.83)<.01){dye=cuStamp(center,dye);}else{
   let j=vec3i(floor(center*select(vec3f(4,6,4),vec3f(64,0,62),mid<.2)));
   let key=select(j.x*727+j.y*47+j.z*1381,j.x*193+j.z*781,mid<.2);
   let factor=.79+select(.21,.245,mid<.2)*f32((bitcast<u32>(key)*1597334677u)>>24u)/255.;
   let rgb=vec3u(round(vec3f(vec3u(dye&31u,(dye>>5u)&63u,(dye>>11u)&31u))*factor));
   dye=(dye&0xffff0000u)|rgb.x|(min(63u,rgb.y)<<5u)|(min(31u,rgb.z)<<11u);
  }
 }
 patinaInk[idx-1920000u]=dye;
}
fn botanicalCorner(i:u32)->vec2f{return array<vec2f,6>(vec2f(0,0),vec2f(1,0),vec2f(1,1),vec2f(0,0),vec2f(1,1),vec2f(0,1))[i%6u]*1.14-.07;}
fn botanicalNormal(w:u32)->vec3f{
 let xy=(vec2f(f32((w>>16u)&255u),f32(w>>24u))-128.)/127.;let z=1.-abs(xy.x)-abs(xy.y);
 return normalize(vec3f(xy-sign(xy)*max(0.,-z),z));
}
fn botanicalDye(w:u32)->vec3f{return pow(vec3f(f32(w&31u)/31.,f32((w>>5u)&63u)/63.,f32((w>>11u)&31u)/31.),vec3f(2.2));}
// Distance from a local sun ray to a short length of plumbing. Skip the
// receiver itself; grow the penumbra with separation from the casting.
fn pipeSun(p:vec3f,L:vec3f,a:vec3f,b:vec3f,r:f32)->f32{
 let h=b-a;let d=a-p;
 let e=h-L*dot(h,L);
 let t=clamp(-dot(e,d)/max(.000001,dot(e,e)),0.,1.);
 let v=d+h*t;let z=dot(v,L);
 let pen=.008+.035*max(0.,z);
 return smoothstep(r+.009,r+.046,z)*(1.-smoothstep(r-pen,r+pen,length(v-z*L)));
}
fn retortShade(k:Thing,at:vec3f)->f32{
 let axes=mat3x3f(rotate(vec3f(1,0,0),k),rotate(vec3f(0,1,0),k),rotate(vec3f(0,0,1),k));
 let p=((at-toWorld(vec3f(),k))*axes)/max(.01,size_y(k));
 let L=sunDirection()*axes;
 var occ=pipeSun(p,L,vec3f(0,.48,0),vec3f(0,.68,0),.407);
 occ=max(occ,pipeSun(p,L,vec3f(0,.85,0),vec3f(0,1.14,0),.135));
 occ=max(occ,pipeSun(p,L,vec3f(0,.91,.395),vec3f(0,.91,.46),.16));
 occ=max(occ,pipeSun(p,L,vec3f(0,1.14,0),vec3f(.035,1.52,0),.052));
 occ=max(occ,pipeSun(p,L,vec3f(.06,1.573,0),vec3f(.86,1.47,0),.052));
 occ=max(occ,pipeSun(p,L,vec3f(.86,1.47,0),vec3f(.914,1.28,0),.052));
 // Intersect the winding cylinder twice, then evaluate helical pitch at
 // each crossing instead of marching the eye plate or testing 88 tubes.
 let q=p.xz-vec2f(.733,0.);let ray=L.xz;let den=max(.00001,dot(ray,ray));
 let u=-dot(q,ray)/den;let nearQ=q+u*ray;let gap=dot(nearQ,nearQ);
 if(gap<.054&&u>-.24){
  let reach=sqrt(max(0.,.181*.181-gap)/den);
  for(var i=0;i<2;i++){
   let t=u+select(-reach,reach,i==1);let v=q+t*ray;let y=p.y+t*L.y;
   if(t>.043&&y>.55&&y<1.305){
    let phase=(1.28-y)/.176-atan2(v.y,v.x)/6.283185;
    let dy=abs(fract(phase+.5)-.5)*.176;
    let width=.009+.027*t;
    occ=max(occ,1.-smoothstep(.031-width,.031+width,length(vec2f(dy,max(0.,length(v)-.181)))));
   }
  }
 }
 let belt=min(abs(p.y-.38),min(abs(p.y-.806),abs(p.y-.61)));
 let seams=(1.-smoothstep(.015,.079,belt))*smoothstep(.27,.365,length(p.xz))*(1.-smoothstep(.435,.50,length(p.xz)));
 return (1.-.61*occ)*(1.-.24*seams);
}
${finish}
${foundry}
struct VertexOutput{at:vec3f,@interpolate(flat) twig:u32,outline:vec3f,@interpolate(flat) ink:vec4f,@interpolate(flat) tone:vec4f,@interpolate(flat) facet:vec3f,@interpolate(flat) gloss:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 if(inspectingInk()){
  let mid=flora_mid(k);let center=toWorld(vec3f(0.,mid,0.),k);
  if(i!=0u){return VertexOutput(center,0u,vec3f(),vec4f(),vec4f(),vec3f(),0.);}
  let view=u32(flora_view(k));let f=frameCorner(v.vertexIndex);
  let w=min(256./max(1.,flora_ppm(k)),select(select(2.,3.5,mid>1.),12.,mid>3.));
  let pos=botanicalOffset(32768u<<16u,f,view,0.,1./w)+vec3f(0.,mid,0.);
  return VertexOutput(toWorld(pos,k),0u,vec3f(f,frameWidth(center,w*size_y(k))),vec4f(),vec4f(),vec3f(),0.);
 }
 let tex=plantPlates[u32(flora_first(k))+i];let mid=flora_mid(k);let big=mid>2.;
 let corner=round(botanicalCorner(v.vertexIndex));
 let shift=u32(corner.x+2.*corner.y)*8u;
 let byteDepth=(plantCorners[u32(flora_first(k))+i-811008u]>>shift)&255u;
 let scrap=abs(mid-.31)<.01||abs(mid-.41)<.01;
 // Never pull a corner across the air between teeth or windings.
 let delta=i32(byteDepth^128u)-128;
 let dz=select(delta,0,scrap&&abs(f32(delta))*flora_ppm(k)>240.);
 let sampleWord=tex.x+(u32(dz*8)<<16u);
 let lip=select(botanicalCorner(v.vertexIndex),corner,big);
 // The near edge of a tall structure is much closer to eye height than its centre.
 // Keep the plate overlap proportional to its sample spacing, not screen pixels.
 // Modest overlap on the sparse outer crowns and fine brush only.
 let canopy=big||abs(mid-.76)<.01;
 let spread=select(1.,1.+.16*(1.-smoothstep(6.,15.,flora_ppm(k))),canopy);
 let footprint=select((lip-.5)*max(spread,fieldCoverage(k,flora_ppm(k)))+.5,(corner-.5)*1.26+.5,abs(mid-6.)<.01);
 let p=botanicalOffset(sampleWord,footprint,u32(flora_view(k)),128.,max(1.,flora_ppm(k)));
 var body=p+vec3f(0.,mid,0.);
 if(mid<.2){
 let wave=floor(camera.time*15.)*.85;
 let serp=skitter_snake(k)>.5;
 if(serp){
  let z=body.z;let phase=camera.time*9.2-z*8.6;let amp=.038+.105*smoothstep(-.51,.13,z);
  body.x+=amp*sin(phase);body.z-=.145*max(0.,z+.28);
 }else{body.x+=.043*sin(wave-body.z*10.)*smoothstep(-.32,.3,body.z);}
 if(!serp){body.z+=.085*sin(wave+select(0.,3.14159,body.z>0.))*clamp(body.x*6.,-1.,1.);}
 }
 var dye=tex.y;
 if(abs(mid-.83)<.01||mid<.2&&skitter_snake(k)<.5){let cached=patinaInk[u32(flora_first(k))+i-1920000u];
  if(cached!=0u){dye=cached;}else if(mid>.2){dye=cuStamp(botanicalOffset(tex.x,vec2f(.5),u32(flora_view(k)),128.,flora_ppm(k))+vec3f(0.,mid,0.),dye);}}
 var o=VertexOutput(toWorld(body,k),dye,vec3f(),vec4f(),vec4f(),vec3f(),0.);
 if(scrap||abs(mid-1.45)<.01){
  let loc=botanicalOffset(tex.x,vec2f(.5),u32(flora_view(k)),128.,max(1.,flora_ppm(k)))+vec3f(0.,mid,0.);
  return hardwareInk(k,toWorld(loc,k),mid,dye,o);
 }return o;
}
fn hardwareInk(k:Thing,spot:vec3f,h:f32,word:u32,cellInput:VertexOutput)->VertexOutput{
 var o=cellInput;var n=printNormal(worldNormal(botanicalNormal(word),k));var offsetLight=vec3f();var metal=0.;var roughShaft=.5;var albedo=vec3f();var glow=vec3f();
 if(abs(h-.41)<.01||abs(h-.31)<.01){
 // Packed hardware id, shared hammered normals and cavities, grain running down the vessel.
 let j=min(8u,(word>>12u)&15u);
 let bronze=j==2u||j==5u;let cu=j==3u;let paint=j==4u||j==6u;let cell=j==7u;let paper=j==8u;
 let loc=spot-vec3f(at_x(k),at_y(k),at_z(k));
 let p=vec3f(dot(loc,rotate(vec3f(1,0,0),k)),loc.y,dot(loc,rotate(vec3f(0,0,1),k)))/max(.01,size_y(k));
 let localN=vec3f(dot(n,rotate(vec3f(1,0,0),k)),n.y,dot(n,rotate(vec3f(0,0,1),k)));
 let sq=localN*localN;let weight=sq*sq/max(.001,dot(sq,sq));
 // Filter down to the width of the metal stamp. A raw nearest sample
 // aliases as streaks on oblique relief quads and thin circular edges.
 let span=max(1./max(1.,flora_ppm(k)),distance(spot,camera.at)*2.*tan(.5*camera.fov)/max(1.,camera.resolution.y));
 let level=clamp(log2(512.*span),1.,5.);
 let pat=textureSampleLevel(hammerRelief,repeatSampler,p.yz*1.67+.13,level)*weight.x+textureSampleLevel(hammerRelief,repeatSampler,p.zx*1.67+.37,level)*weight.y+textureSampleLevel(hammerRelief,repeatSampler,p.xy*1.67+.77,level)*weight.z;
 let drip=pat.garb;
 let base=array<vec3f,9>(vec3f(.07),vec3f(.074,.087,.109),vec3f(.62,.304,.064),vec3f(.42,.112,.042),vec3f(.009,.232,.214),vec3f(.89,.55,.163),vec3f(.56,.032,.014),vec3f(.04,.372,.303),vec3f(.85,.702,.461))[j];
 let dust=1.-smoothstep(.03,.24,p.y+(drip.b-.5)*.14);
 let mask=pat.b+.04*dust;
 let rub=smoothstep(.57,.75,pat.a+.12*(drip.b-.5));
 let chip=.56*smoothstep(.62,.82,mask)*(1.-rub);
 let tarnish=select(vec3f(.325,.084,.023),vec3f(.054,.106,.075),bronze||cu);
 let bare=select(vec3f(.5,.435,.33),vec3f(.96,.635,.223),bronze||cu);
 let finish=mix(mix(base,bare,rub),tarnish,chip);
 let grit=.68+.22*pat.a+.31*pat.b;
 let color=mix(finish,base,select(0.,.83,cell||paper))*grit;
 albedo=mix(color,vec3f(.38,.174,.074),dust*.32*max(n.y,0.))*(1.-.32*dust);
 let M=clamp(select(.66,.085,paint||cell||paper)+rub*select(.53,.0,cell||paper)-chip*.55-dust*.32,.035,.91);
 let V=normalize(camera.at-spot);
 let bump=rotate(vec3f(pat.r-.5,pat.g-.5,drip.r-.5),k)*select(.73,.38,cell||paper);
 let N=printNormal(n+bump-n*dot(n,bump));let R=reflect(-V,N);
 let horizon=1.-smoothstep(.0,.19,abs(R.y-.055));
 let env=mix(vec3f(.57,.283,.12),vec3f(.29,.42,.59),smoothstep(-.2,.26,R.y))+vec3f(.79,.648,.45)*horizon;
 let rim=inkPower3(1.-clamp(dot(N,V),0.,1.));
 let reflectance=select(.035,.165,cell||paint)*(1.-chip);
 let bounce=albedo*(.079+M*env)+env*(reflectance*(.19+.81*rim)+.1*M*rim);
 let rough=clamp(select(.63,.31,paint||cell)-.28*M+.31*chip+.21*dust-.18*rub+.15*(drip.b-.5),.19,.95);
 offsetLight=.004*n;n=N;metal=M;roughShaft=rough;glow=bounce;
 }
 if(abs(h-1.45)<.01){
 // Identical orientation at the nine shafts. Relief in physical shaft coordinates.
 let p=spot-vec3f(at_x(k),at_y(k),at_z(k));
 let id=min(5u,(word>>12u)&15u);
 let brass=id==2u;let copper=id==3u;
 let up=abs(n.y)>.78;
 let side=select(vec3f(1,0,0),vec3f(0,0,1),abs(n.x)>abs(n.z));
 let along=select(vec3f(0,1,0),cross(side,vec3f(0,1,0)),up);
 let uv=vec2f(dot(side,p),dot(along,p));
 let relief=textureLoad(hammerRelief,vec2i(fract(uv*.57+.33)*512.),0);
 let run=textureLoad(hammerRelief,vec2i(fract(uv*vec2f(1.7,.31)+.54)*512.),0);
 let tilt=(relief.rg-.5)*1.22+(run.rg-.5)*.48;
 let bump=side*tilt.x+along*tilt.y;
 let N=printNormal(n+bump-n*dot(n,bump));
 let r=length(p.xz);let dirt=1.-smoothstep(.08,.52,p.y+.25*(run.b-.5));
 let burn=1.-smoothstep(.05,.32,length(p.xz+vec2f(0,.61)));
 let rub=smoothstep(.59,.78,relief.a)+.44*smoothstep(.78,.96,run.b);
 let ox=smoothstep(.49,.72,relief.b*.48+run.b*.52+.09*dirt)*(1.-min(1.,rub));
 let cola=array<vec3f,6>(vec3f(.006,.004,.01),vec3f(.069,.073,.083),vec3f(.59,.301,.067),vec3f(.37,.102,.037),vec3f(.022,.248,.22),vec3f(1.,.48,.09))[id];
 let bare=select(vec3f(.37,.314,.25),vec3f(.91,.605,.23),brass||copper);
 let patina=select(vec3f(.26,.063,.018),vec3f(.025,.156,.128),brass||copper);
 let finish=mix(mix(cola,bare,min(1.,rub)),patina,ox*.92);
 let occl=(.51+.49*smoothstep(.08,.46,relief.a))*(.6+.75*run.b)*(1.-.52*dirt);
 let base=select(mix(finish,vec3f(.4,.193,.087),dirt*.26*max(0.,n.y))*occl,cola,id==0u);
 let M=select(clamp(.59+.33*rub-.5*ox-.25*dirt,.08,.94),.04,id==0u||id>=4u);
 let V=normalize(camera.at-spot);let R=reflect(-V,N);
 let env=mix(vec3f(.49,.26,.14),vec3f(.22,.33,.49),smoothstep(-.13,.26,R.y))+.51*(1.-smoothstep(.01,.17,abs(R.y)));
 let halo=max(0.,dot(n,normalize(vec3f(0,1.89,-.61)-p)))/(1.+6.*dot(p-vec3f(0,1.89,-.61),p-vec3f(0,1.89,-.61)));
 let emit=select(base*(.11+M*env+vec3f(2.1,.78,.14)*halo),vec3f(3.2,1.21,.135)*(.55+.7*run.b)*(.65+.45*sin((p.y-1.55)*4.9)),id==5u);
 offsetLight=.042*n;albedo=base;n=N;metal=M;roughShaft=.86-.66*M;glow=emit;
 }
 o.ink=vec4f(albedo,metal);o.tone=vec4f(glow,length(offsetLight));o.facet=n;o.gloss=roughShaft;return o;
}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn castShadow(c:VertexOutput)->bool{return false;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.outline,2u);}

 var n=printNormal(worldNormal(botanicalNormal(c.twig),c.thing));var albedo=botanicalDye(c.twig);
 var glow=albedo*select(.045,.42,flora_mid(c.thing)<.2);var metal=0.;var offsetLight=vec3f();var roughShaft=.5;let h=flora_mid(c.thing);
 if(abs(h-.76)<.01){
  let thin=saturate((albedo.g-albedo.r*.64)*6.);
  let back=max(0.,-dot(n,sunDirection()));
  glow+=albedo*vec3f(.59,.44,.19)*thin*back;
 }
 if(h<.2){glow=vec3f(0.);if(skitter_snake(c.thing)>.5){roughShaft=.38;glow=albedo*.085;}}
 if(abs(h-.83)<.01||abs(h-6.)<.01){
   let w=c.twig;let alloy=(w>>12u)&15u;
   let tintCu=pow(vec3f(f32(w&15u),f32((w>>4u)&15u),f32((w>>8u)&15u))/15.,vec3f(2.2));
   var params=array<vec2f,11>(vec2f(.7,.2),vec2f(.35,.75),vec2f(.29,.81),vec2f(.225,.85),vec2f(.57,.49),vec2f(.78,.13),vec2f(.36,.02),vec2f(.24,.85),vec2f(.43,.24),vec2f(.85,.18),vec2f(.73,.21))[min(alloy,10u)];
   if(h>5.){params=array<vec2f,11>(vec2f(.6,.2),vec2f(.53,.53),vec2f(.39,.69),vec2f(.84,.12),vec2f(.41,.23),vec2f(.32,.72),vec2f(.51,.08),vec2f(.85,.01),vec2f(.82,.01),vec2f(.8,.13),vec2f(.24,.82))[min(alloy,10u)];}
   let y=c.at.y-at_y(c.thing);
   let flame=select(0.,1.,h<1.&&salvage_batch(c.thing)>.5);
   let fire=select(.18*(1.-smoothstep(.24,.53,y)),1.55,alloy==10u)*flame;
   let V=normalize(camera.at-c.at);
   let R=reflect(-V,n);
   var bounce=tintCu*(.265+params.y*(mix(vec3f(.44,.29,.185),vec3f(.27,.355,.49),smoothstep(-.35,.42,R.y))+vec3f(.27,.235,.19)*(1.-smoothstep(.0,.33,abs(R.y-.065)))+inkPower3(1.-saturate(dot(n,V)))*.35));
   if(h<1.){
    // Retort and condenser: local seams occlude both the sky and sand.
    let height=y/max(size_y(c.thing),.01);
    let brass=alloy==2u||alloy==3u;
    let occlusion=(.48+.52*smoothstep(.025,.28,height))*(.62+.38*smoothstep(-.8,.46,n.y));
    let sky=smoothstep(.06,.28,R.y);
    let strip=1.-smoothstep(.0,.096+.17*params.x,abs(R.y-.24));
    let rim=1.-saturate(dot(n,V));
    let env=mix(vec3f(.205,.077,.023),vec3f(.31,.47,.66),sky)+vec3f(.84,.78,.63)*strip;
    let glaze=mix(tintCu,vec3f(.93,.82,.62),.36*rim*rim);
    let cover=retortShade(c.thing,c.at);
    bounce=occlusion*(glaze*env*params.y*.58+tintCu*.025);
    let metalTint=select(vec3f(.9,.82,.78),vec3f(.78,.59,.34),brass);
    let dye=tintCu*metalTint*occlusion;
    faceNormal(vec3f());return printDepth(printLighting(Lit(dye,c.at+n*.009,n,params.x,params.y,bounce))*cover+vec3f(1.,.195,.022)*fire,c.at);
   }
   faceNormal(vec3f());return printDepth(printLighting(Lit(tintCu,c.at,n,params.x,params.y,bounce)),c.at);
 }
 if(c.ink.a>0.){
  offsetLight=n*c.tone.a;n=c.facet;metal=c.ink.a;roughShaft=c.gloss;glow=c.tone.rgb;albedo=c.ink.rgb;
 }
 faceNormal(vec3f());return printDepth(printLighting(Lit(albedo,c.at+offsetLight,n,select(.93-metal,roughShaft,abs(h-1.45)<.01||abs(h-.31)<.01||abs(h-.41)<.01),metal,glow)),c.at);
}`


const press=new Worker('floraMill.js')
const recent=new Map(),treeInfo=[],packets=[],reuse=[]
let ready=false,busy=false,reply=null,spare=null,more=true,pending=0,resident=0
on('gpu',()=>{ready=true})
press.onmessage=e=>{reply=e.data}
function recycle(item){resident-=item.data.byteLength;reuse.push(item.data)}
function receive(){
 if(!reply)return
 const answer=reply;reply=null;busy=false;pending=answer.pending;more=answer.more
 for(const set of answer.centres)treeInfo[set.id]=set.info
 for(const item of answer.done){
  const old=recent.get(item.stamp);if(old)recycle(old)
  item.ink=item.data.subarray(0,2*item.count);item.edge=item.data.subarray(2*item.count,3*item.count)
  recent.set(item.stamp,item);resident+=item.data.byteLength
  while(resident>4194304){const oldest=recent.keys().next().value;recycle(recent.get(oldest));recent.delete(oldest)}
 }
 if(answer.part){
  spare=answer.part.data
  plantStrip(plates,answer.part.first,spare)
 }
}
const transferList=[]
const picks=Array.from({length:5},()=>({}))
let picked=0,keep=false,painted=0,transfers=0
function offer(stamp,id,view,mid,ppm,part,limit,score){
 if(stamp===pending){keep=true;return}
 if(busy)return
 for(let j=0;j<picked;j++)if(picks[j].stamp===stamp){if(picks[j].score<=score)return;const other=picks[j];for(let k=j;k>0&&picks[k-1].score>score;k--){picks[k]=picks[k-1];picks[k-1]=other}other.score=score;return}
 let i=picked
 while(i&&picks[i-1].score>score)i--
 if(i===picks.length)return
 const job=picks[Math.min(picked,picks.length-1)]
 if(picked<picks.length)picked++
 for(let j=picked-1;j>i;j--)picks[j]=picks[j-1]
 picks[i]=job
 job.stamp=stamp;job.id=id;job.view=view;job.mid=mid;job.ppm=ppm;job.part=part;job.limit=limit;job.score=score
}
function submit(){
 if(busy||!more&&!picked&&!pending)return
 packets.length=0
 for(let i=0;i<picked;i++)packets.push(picks[i])
 const transfer=transferList;transfer.length=0;for(let j=0;j<reuse.length;j++)transfer.push(reuse[j].buffer);if(spare)transfer.push(spare.buffer)
 press.postMessage({jobs:packets,small:detail<.78,reuse,spare,keep},transfer)
 transfer.length=0;spare=null;reuse.length=0;busy=true
}
function bind(stamp,first){
 const item=recent.get(stamp)
 if(!item)return null
 if(item.count&&(!item.ink?.byteLength||!item.edge?.byteLength)){recent.delete(stamp);return null}
 if(transfers>=8||painted+item.count>32768)return null
 transfers++;painted+=item.count
 if(item.touched!==undefined&&time.now-item.touched<.3&&time.now>=item.touched){}else{recent.delete(stamp);recent.set(stamp,item);item.touched=time.now}
 if(item.count){
  plates.set(item.ink,2*first);joins.set(item.edge,first-811008)
  gpu.writeBuffer(plates,2*first,item.count*2);gpu.writeBuffer(joins,first-811008,item.count)
 }
 return item
}
const treeRates=[12,9,7,6,5],plantRates=[36,24,18,15,12]
function updatePlant(t,id,root,cam){
 const tree=id<15,mid=id>=30?.41:id===29?1.45:tree?3.9:id>=26?.14:id===25?.83:id>=22?.31:.76,p=t.at
 const dx=cam.x-p.x,dy=cam.y-p.y-mid*t.size.y,dz=cam.z-p.z,turn=t.rotation.y
 const premium=id===25&&t.retortRank<4
 const first=id<20?root:premium?2390000+t.retortRank*32000:1920000+t.printSlot*10000
 if((id!==25&&id!==26||t.finishEpoch===finishEpoch)&&(!tree||t.crownRates===treeRates)&&t.plateSource===recent&&t.plantID===id&&t.staticX===dx&&t.staticY===dy&&t.staticZ===dz&&t.staticR===turn&&t.flora?.first===first)return
 const rise=tree&&dy<0?Math.min(0,dy+mid*t.size.y*.86):dy
 const h=dx*dx+dz*dz,d=h+dy*dy
 let view
 if(id>=22&&id!==26&&id!==27){
  const x=dx*Math.cos(turn)-dz*Math.sin(turn),z=dx*Math.sin(turn)+dz*Math.cos(turn),f=16/Math.max(.00001,Math.abs(x)+Math.abs(z)+Math.abs(dy))
  const a=dy>=0?x*f:(x<0?-1:1)*(16-Math.abs(z)*f),b=dy>=0?z*f:(z<0?-1:1)*(16-Math.abs(x)*f)
  if(!(Math.abs(a-t.potU)<.65))t.potU=Math.round(a)
  if(!(Math.abs(b-t.potV)<.65))t.potV=Math.round(b)
  view=1024+16+t.potU+33*(16+t.potV)
  
  if(t.loose&&!t.loose.rest)view=t.flightView??=view
 }else view=heldDirection(t,t.flora?.view,dx,rise,dz,turn,h)
 
 
 if(d>3600&&t.flora?.count&&t.flora.first===first&&t.plantID===id&&t.farRay&&turn===t.farTurn){
  const ray=t.farRay
  if(ray[0]*dx+ray[1]*dy+ray[2]*dz>.991*Math.sqrt(d)){
   if(id<20&&d>6400&&t.plateSource===recent&&t.plantStage>=2)return
   view=t.flora.view
  }
 }
 const aloe=id===18||id===19
 const fine=aloe?d<(t.fineBush?144:100):tree?h<(t.fineBush?144:121):d<(t.fineBush?36:25)
 const range=1.5*Math.sqrt(d)/Math.max(.6,t.size.y)
 const prev=t.plantStage||0
 const stage=fine?0:range*.75>(tree?99:67)-(prev>=4?11:0)?4:range>(tree?70:44)-(prev>=3?7:0)?3:range*4/3>(tree?48:28)-(prev>=2?2.5:0)?2:range>(tree?26.5:14.5)-(prev?1.3:0)?1:0
 const limit=premium?32000:tree?20000:id<20?6000:10000
 let ppm=id===25&&fine?(premium?82:47):tree?(fine?15:treeRates[stage]):fine?76:plantRates[stage]
 if(id>=30)ppm=Math.min(50,ppm)
 
 if(id===26||id===27)ppm*=id===27?.75:.5
 if(id===29)ppm=Math.min(27,Math.max(16,ppm))
 if(id>=22&&id<=24)ppm*=fine?.94:.5
 const stamp=(((view>=1024?40000+(id-22)*2200:id*384)+view)*256+ppm*2)*2+Number(premium)
 if((id===25||id===26)&&t.finishEpoch!==finishEpoch&&t.flora?.count&&t.plantStamp===stamp&&t.flora.first===first){stampPlate(first,t.flora.count,view,t.flora.ppm,id);t.finishEpoch=finishEpoch}
 if(t.plateSource!==recent||t.plantStamp!==stamp||t.flora?.first!==first||!t.flora.count){
  const plate=bind(stamp,first)
  if(!plate){
   
   
   t.fineBush=fine;t.plantStage=stage;t.staticR=undefined
   if(!recent.has(stamp))offer(stamp,id,view,mid,ppm,-1,limit,d-(t.loose&&!t.loose.rest?65000:aloe&&d<169?50000:id===26||id===27?18000:0))
   return
  }
  if(id===25||id===26){stampPlate(first,plate.count,view,plate.ppm,id);t.finishEpoch=finishEpoch}
  if(!plate.count&&t.flora?.count&&t.flora.first===first)return
  if(!t.farRay||t.flora?.view!==view||turn!==t.farTurn){const n=1/Math.max(.001,Math.sqrt(d));t.farRay=[dx*n,dy*n,dz*n];t.farTurn=turn}
  t.flora={first,count:plate.count,view,mid,ppm:plate.ppm}
  t.plateSource=recent;t.plantStamp=stamp;t.plantID=id
 }
 if(tree)t.crownRates=treeRates
 t.plantStage=stage;t.fineBush=fine;t.staticX=dx;t.staticY=dy;t.staticZ=dz;t.staticR=turn
}


const splitTrees=new Map(),close=[],roots=[],holders=new Array(47).fill(null),premiumHolders=new Array(4).fill(null)
function splitTree(t,cam){
 const parts=treeInfo[t.acacia]
 let state=splitTrees.get(t)
 if(!state){
  if(!parts||!t.flora?.count||t.plateSource!==recent)return
  let slot=0;for(const other of splitTrees.values())slot|=1<<other.slot
  state={slot:!(slot&1)?0:!(slot&2)?1:2,bits:parts.map(part=>({part})),full:false};splitTrees.set(t,state)
 }
 const yaw=t.rotation.y,cs=Math.cos(yaw),sn=Math.sin(yaw),sz=t.size
 let complete=true
 for(let j=0;j<state.bits.length;j++){
  const bit=state.bits[j],part=bit.part,[u,v,w]=part.center
  if(!state.full&&bit.node?.flora)continue
  const x=t.at.x+cs*u*sz.x+sn*w*sz.z,y=t.at.y+v*sz.y,z=t.at.z-sn*u*sz.x+cs*w*sz.z
  const dx=cam.x-x,dz=cam.z-z,dy=cam.y-y
  const view=heldDirection(bit,bit.view,dx,dy,dz,yaw,dx*dx+dz*dz)
  if(bit.view===view)continue
  const first=2518000+state.slot*54000+(j===0?0:10800+(j-1)*4800)
  const stamp=1e8+((t.acacia*10+j)*384+view)*256+part.ppm
  const plate=bind(stamp,first)
  if(!plate){
   if(!recent.has(stamp))offer(stamp,t.acacia,view,0,part.ppm,j,j===0?10800:4800,dx*dx+dy*dy+dz*dz)
   complete=false;continue
  }
  bit.view=view;bit.count=plate.count
  const flora={view,ppm:plate.ppm,first,mid:3.9,count:state.full?plate.count:0}
  if(!bit.node)bit.node=$spawnAt($s0, {flora,at:[1,x,y-3.9*sz.y,z],rotation:[0,yaw,0],size:[sz.x,sz.y,sz.z],passable:true})
  else bit.node.flora=flora
 }
 if(complete&&!state.full&&t.flora?.count){
  state.full=true
  for(const bit of state.bits)bit.node.flora.count=bit.count
  state.whole=t.flora.count;t.flora.count=0
 }
}
const visible=[],distances=new Float64Array(47)
let selection=0


const fixedList=[],fixedDistances=new Float64Array(47)
let fixedX,fixedZ,fixedUntil=0
let rootDue=-1,stillX,stillY,stillZ,sleeping=false
function populate(){const $r=$run.rule,$t=$run.thing;try{
 let a=811008,b=1491008,n=0
 for(const t of $havingAt($s1, 'acacia','at')){let $g0=$run.rule=$runs($run.thing=t);const row=roots[n++]??={};row.t=t;row.id=t.acacia;row.root=a;a+=20000};$run.rule=$r;$run.thing=$t;
 for(const t of $havingAt($s2, 'thorn','at')){let $g1=$run.rule=$runs($run.thing=t);if(t.thorn<5){const row=roots[n++]??={};row.t=t;row.id=t.thorn+15;row.root=b;b+=6000};};$run.rule=$r;$run.thing=$t;
 roots.length=n;rootDue=time.now+.8
}finally{$run.rule=$r;$run.thing=$t}}
function nearby(key,cam){
 for(const t of $havingAt($s3, key,'at')){
  const dx=cam.x-t.at.x,dz=cam.z-t.at.z,d=(dx*dx+dz*dz)*(holders[t.printSlot]===t?.69:1)
  if(d>=14400||visible.length===47&&d>=distances[46])continue
  let i=visible.length
  while(i&&distances[i-1]>d){if(i<47){distances[i]=distances[i-1];visible[i]=visible[i-1]}i--}
  visible[i]=t;distances[i]=d
 }
}
function hardware(cam){const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 
 for(const t of $changedAt($s4, 'loose')){let $g2=$run.rule=$runs($run.thing=t);fixedUntil=0;{$run.rule=$r=$g2;break}};$run.rule=$r;$run.thing=$t;
 visible.length=0
 if((cam.x-fixedX)**2+(cam.z-fixedZ)**2>.64||time.now>=fixedUntil||fixedUntil-time.now>.25){
  nearby('salvage',cam)
  fixedX=cam.x;fixedZ=cam.z;fixedUntil=time.now+.2
  fixedList.length=visible.length;fixedDistances.set(distances)
  for(let j=0;j<visible.length;j++)fixedList[j]=visible[j]
 }else{
  for(let i=0;i<fixedList.length;i++){
   const t=fixedList[i];if(!t.salvage||!t.at){fixedUntil=0;continue}
   distances[visible.length]=fixedDistances[i];visible.push(t)
  }
 }
 nearby('skitter',cam)
 selection++
 let rank=0
 for(const t of visible){t.plantSelection=selection;if(t.salvage?.kind===3)t.premiumPlate=rank++<4}
 for(let i=0;i<47;i++){
  const t=holders[i]
  if(t&&t.plantSelection!==selection){if(t.flora)$drop(t, "flora");holders[i]=null}
 }
 
 
 for(let i=0;i<4;i++){
  const t=premiumHolders[i]
  if(t&&(t.plantSelection!==selection||!t.premiumPlate)){
   if(t.flora&&t.flora.first===2390000+i*32000)t.flora.count=0
   premiumHolders[i]=null
  }
 }
 for(const t of visible){
  if(holders[t.printSlot]!==t){const slot=holders.indexOf(null);holders[slot]=t;t.printSlot=slot;t.plantID=-1}
  const kind=t.salvage?.kind
  if(kind===3){
   if(!t.premiumPlate)t.retortRank=4
   else if(premiumHolders[t.retortRank]!==t){const i=premiumHolders.indexOf(null);premiumHolders[i]=t;t.retortRank=i}
  }
  updatePlant(t,kind>=4?kind+25:kind!==undefined?22+kind:t.skitter.snake?27:26,-1,cam)
 }
}finally{$run.rule=$q;$run.thing=$t}}
export function refreshPlants(){const $r=$run.rule,$t=$run.thing;try{
 if(patinaSent){patinaN=0;patinaSent=false}
 const cam=mainCamera?.at;if(!cam)return
 $run.rule=2;refreshYard(cam)
 if(cam.space!==1||!ready)return
 receive();tend()
 picked=painted=transfers=0;keep=false
 if(time.now>=rootDue||rootDue-time.now>1){populate();sleeping=false}
 if(sleeping&&cam.x===stillX&&cam.y===stillY&&cam.z===stillZ){hardware(cam);submit();return}
 stillX=cam.x;stillY=cam.y;stillZ=cam.z
 close.length=0
 for(const row of roots){
  const t=row.t,p=t.at
  if(!p||p.y<-50)continue
  if(row.id<15){
   const d=(p.x-cam.x)**2+(p.z-cam.z)**2+(p.y-cam.y)**2
   if(d<((splitTrees.has(t)?22:18)*Math.max(1,t.size.y))**2){
    t.crownRange=d
    let j=close.length;while(j&&close[j-1].crownRange>d){close[j]=close[j-1];j--}
    close[j]=t;if(close.length>3)close.length=3
   }
   if(splitTrees.get(t)?.full)continue
  }
  updatePlant(t,row.id,row.root,cam)
 }
 for(const [t,state] of splitTrees)if(!close.includes(t)){
  for(const bit of state.bits)if(bit.node)destroy(bit.node)
  if(t.flora&&state.whole)t.flora.count=state.whole
  splitTrees.delete(t);t.plantID=-1
 }
 hardware(cam)
 for(const t of close)splitTree(t,cam)
 sleeping=!busy&&!pending&&!picked&&!transfers
 submit();$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

export function step(){}

;$run.rule=2;$module("flora.js",$m,{"step":"tool","game":true});
