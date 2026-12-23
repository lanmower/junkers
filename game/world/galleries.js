import{module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./galleries.js";$run.rule=3;const $s0=$site("galleries.js",10,0);

export const schema='bool'
export const local=true
export const pointerEvents='none'
export const bounds=34
export const vertexCount=6
export const instances=146
export const textures={galleryNormals:{source:"cdn/value.15ce98a2e90deeec6b944058007ec540a89601abdf53760cc01c9efd57210579.png",format:"rgba8unorm"},gallerySheet:{source:'cdn/value.ce35428f279a60135e0be052f5ad21b8c5ed5e7dfaa4df07591c4db3dd7dc287.png'}}
$spawnAt($s0, {galleries:true,at:[2,24,7,0],passable:true})
export const buffers={galleryNodes:()=>146*96}
export const shader=`
struct VertexOutput{at:vec3f,uv:vec2f, power:f32,outline:vec2f}
struct LoftNode{p:vec4f,dx:vec4f,dy:vec4f,twist:vec4f,uv:vec4f,stepUV:vec4f}
var<storage,read_write> galleryNodes:array<LoftNode>;
fn solveLoft(i:u32){
 if(i>=146u){return;}
 let a=loftPoint(i,0.,0.);let b=loftPoint(i,1.,0.);let c=loftPoint(i,0.,1.);var twist=vec3f();
 if(i>=138u){twist=loftPoint(i,1.,1.).at-c.at-(b.at-a.at);}
 galleryNodes[i]=LoftNode(vec4f(a.at,a.power),vec4f(b.at-a.at,0.),vec4f(c.at-a.at,0.),vec4f(twist,0.),vec4f(a.uv,b.uv-a.uv),vec4f(c.uv-a.uv,0.,0.));
}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let x=array<f32,6>(0.,1.,0.,0.,1.,1.)[v.vertexIndex];
 let y=array<f32,6>(0.,0.,1.,1.,0.,1.)[v.vertexIndex];
 let node=galleryNodes[i];
 let pos=node.p.xyz+x*node.dx.xyz+y*node.dy.xyz+x*y*node.twist.xyz;
 return VertexOutput(pos,node.uv.xy+x*node.uv.zw+y*node.stepUV.xy,node.p.w,vec2f(x-.5,.5-y));
}
struct LoftPoint{at:vec3f,uv:vec2f,power:f32,outline:vec2f}
fn loftPoint(i:u32,x:f32,y:f32)->LoftPoint{
 let uv=vec2f(x,1.-y);let j=f32(i);let t=floor(camera.time*16.)/16.;
 var p=vec2f();var radius=12.31;var a=0.;var u=0.;var h=0.;var glow=1.;
 if(i<80u){
  let upper=i>=40u;let id=(i*31u+i/7u)%8u;
  a=(j+select(.5,0.,upper))*.15707963;
  radius=select(12.51,11.94,upper)+.16*sin(7.33*j);
  let w=1.88+.18*sin(4.23*j);
  u=w*(x-.5);h=select(5.72,7.66,upper)+y*(2.22+.17*sin(j*7.));
  p=(vec2f(f32(id%4u),f32(id/4u))+uv)*128.;
  glow=select(.74+.21*sin(j*3.6)+.05*sin(j+t*3.3),.21,i%7u==3u);
 }else if(i<112u){
  let upper=i>=96u;let walk=f32(i%16u)+x;
  let ramp=select(0.,.56*sin(.785398*walk),i%16u<8u&&upper);
  radius=select(11.79,10.86,upper);
  a=(f32(i%16u)+.5)*.39269908;
  u=radius*.398*(x-.5);h=select(5.71,7.68,upper)+ramp+(y-.32)*2.;
  p=vec2f(0.,256.)+uv*vec2f(256.,128.);
 }else if(i<138u){
  let upper=i>=125u;let direction=select(1.,-1.,i%3u==0u);
  a=j*2.4+direction*t*.034;
  radius=select(11.98,11.35,upper);
  u=direction*(x-.5)*.93;h=select(5.72,7.68,upper)+y;
  if(upper&&sin(a)>0.){h+=.56*sin(a*2.);}
  p=vec2f(259.+40.*floor(fract(t*2.+j*.52)*4.),264.)+uv*vec2f(34.,40.);
 }else{
  a=(j-138.+.25)*.785398;radius=7.64+.94*cos(j*4.);
  h=mix(4.69+.76*sin(j*2.),14.2,y);
  let axis=vec2f(sin(a),cos(a));let pos=vec2f(24.,0.)+axis*radius+vec2f(axis.y,-axis.x)*(1.-y)*.36*sin(t*.93+j*4.5);
  let d=pos-camera.at.xz;let turn=round(atan2(d.x,d.y)*5.09296)*.19634954;
  let off=pos+vec2f(cos(turn),-sin(turn))*(x-.5)*.98;
  return LoftPoint(vec3f(off.x,h,off.y),vec2f(516.,0.)+uv*vec2f(56.,512.),.83,uv-.5);
 }
 let axis=vec2f(sin(a),cos(a));let pos=vec2f(24.,0.)+axis*radius+vec2f(axis.y,-axis.x)*u;
 return LoftPoint(vec3f(pos.x,h,pos.y),p,glow,uv-.5);
}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,vec3f(c.outline,frameWidth(c.at,2.)),4u);}
 let tex=textureLoad(gallerySheet,vec2i(c.uv),0);if(tex.a<.5){discard;}
 // Relight the carved fronts. Only the bright cores are light sources.
 let stone=tex.rgb*tex.rgb;
 let lamp=smoothstep(.68,.98,tex.r)*smoothstep(.24,.81,tex.g);
 let l=millPoint(c.at)-c.at;
 let mapN=textureLoad(galleryNormals,vec2i(c.uv),0).xyz*2.-1.;
 let axis=normalize(vec3f(24.-c.at.x,0.,-c.at.z));
 let n=printNormal(axis*mapN.z+vec3f(-axis.z,0.,axis.x)*mapN.x+vec3f(0.,mapN.y,0.));
 let spill=vec3f(3.8,1.92,.68)*(.24+.76*saturate(dot(normalize(l),n)))/(1.3+dot(l,l))+.37*deepLamp(c.at,n);
 let rgb=stone*(vec3f(.132,.155,.21)+spill+lamp*vec3f(1.62,1.23,.67))*c.power;
 return printDepth(rgb+vec3f(.006,.006,.012),c.at);
}`

;$run.rule=2;$module("galleries.js",$m,{"game":true});
