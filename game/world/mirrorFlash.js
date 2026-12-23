import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./mirrorFlash.js";$run.rule=3;export const schema='bool'
export const vertexCount=6*97
export const bounds=40
export const pointerEvents='none'
export const shader=`
var<storage,read_write> liftSpray:array<vec4f>;
fn prepSpray(k:Thing,id:u32){
 let slot=(u32(signal_site(k))-1u)*97u+id;
 if(id==0u){
  let p=toWorld(vec3f(0.,10.5-12.*(1.-signal_lift(k)),0.),k);
  let span=clamp(distance(p,camera.at)*.084,2.6,18.)*sqrt(signal_shine(k));
  liftSpray[slot]=vec4f(p-camera.forward*.88,span);return;
 }
 let age=signal_ventAge(k);
 if(age<0.||distance(camera.at,toWorld(vec3f(),k))>65.){liftSpray[slot]=vec4f();return;}
 let seed=hash(id,u32(signal_site(k)));let a=f32(id)*2.39996;
 let life=clamp((age-.14*seed.y)/(.54+.46*seed.x),0.,1.);
 let r=.68+(.5+seed.w*1.65)*life*(2.-life);
 let center=toWorld(vec3f(r*cos(a),.03+life*(1.-life)*(1.5+seed.z*3.4),r*sin(a)),k);
 let size=(.035+.105*seed.y)*(1.-life)*smoothstep(0.,.09,life);
 liftSpray[slot]=vec4f(center,size);liftSpray[873u+slot]=vec4f(.45+.65*seed.z);
}
struct VertexOutput{at:vec3f,q:vec2f,dust:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let id=v.vertexIndex/6u;let slot=(u32(signal_site(k))-1u)*97u+id;
 let sample=liftSpray[slot];let q=frameCorner(v.vertexIndex)*2.;
 if(sample.w<=0.){return VertexOutput(camera.at,vec2f(),0.);}
 let dust=select(0.,liftSpray[873u+slot].x,id>0u);
 return VertexOutput(sample.xyz+(camera.right*q.x+camera.up*q.y)*sample.w,q,dust);
}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn castShadow(c:VertexOutput)->bool{return false;}
fn objectInk(c:VertexOutput)->vec4f{
 if(c.dust>0.){if(dot(c.q,c.q)>1.||inspectingInk()){discard;}return vec4f(vec3f(.87,.49,.235)*c.dust,distance(camera.at,c.at));}
 let q=abs(c.q);let r=length(q);let ray=(1.-smoothstep(.0,.035,q.y))*(1.-q.x)+(1.-smoothstep(.0,.024,q.x))*(1.-smoothstep(.0,.58,q.y));
 let halo=max(0.,1.-r);let light=signal_shine(c.thing)*(1.55*ray+.51*halo*halo+4.*(1.-smoothstep(.0,.22,r)));
 if(light<.26||inspectingInk()){discard;}return vec4f(vec3f(3.8,3.53,2.46)*light,distance(camera.at,c.at));
}`

;$run.rule=2;$module("mirrorFlash.js",$m,{"game":true});
