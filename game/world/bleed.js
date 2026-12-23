import{module as $module,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{law as $law,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./bleed.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("bleed.js",26,0);import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
export const local=true
export const schema={outward:'vec3f',axis:'vec3f',age:'f32',force:'f32',salt:'u16'}
export const bounds=8
export const pointerEvents='none'
export const vertexCount=6

export function bleedKnees(t,m,pads,run){
 const state=t.bleedCycles??=[]
 const now=time.now
 let hiss=false
 for(let i=0;i<pads.length;i++){
  const k=pads[i],v=state[i]??={last:-10,raised:false}
  const raised=k.lift>.08,stroke=raised&&!v.raised
  v.raised=raised
  if(!run){v.last=-10;continue}
  const speed=Math.min(1,Math.abs(m.speed)/10)
  if(v.last===-10)v.last=now-.75+(i%3)*.12
  if(now-v.last>.29&&(stroke||now-v.last>.73-.28*speed)){
   v.last=now
   const size=[.94,.78,1.18,1.04][m.model]
   const side=k.sign*(k.ax*Math.cos(m.heading)-k.az*Math.sin(m.heading))>=0?1:-1
   const x=k.ax*side,y=k.ay*side,z=k.az*side
   const at=[1,k.mx+x*.487*size,k.my+y*.487*size,k.mz+z*.487*size]
   const puff=$spawnAt($s0, {at,bleed:{outward:[k.sign*Math.cos(m.heading),0,-k.sign*Math.sin(m.heading)],axis:[x,y,z],age:0,force:.5+speed*.16,salt:Math.floor($random()*4)},passable:true,ends:now+.69})
   v.puff=puff
   if(!hiss&&now-(t.bleedSound??-1)>.16){sound(tape.valve,at,{gain:.132,rate:.71+.08*(i%4)});hiss=true;t.bleedSound=now}
  }
  if(v.puff?.bleed&&now-v.last<.26){const o=v.puff,a=o.bleed.axis,s=.487*[.94,.78,1.18,1.04][m.model];const side=k.ax*a.x+k.ay*a.y+k.az*a.z>=0?1:-1;a.x=k.ax*side;a.y=k.ay*side;a.z=k.az*side;o.at.x=k.mx+a.x*s;o.at.y=k.my+a.y*s;o.at.z=k.mz+a.z*s}
 }
}
export function step(t,dt=$run.dt){$z(t.bleed.age+=$law(dt))}


export const textures={jetBank:{source:'cdn/value.0117bff504921c0844f453914459b88a5f820036e91bdb3e068fa8ba0dc1d90f.png',format:'rgba8unorm'}}
export const shader=`
struct VertexOutput{at:vec3f,origin:vec3f,axis:vec3f,side:vec3f,scale:f32,row:i32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let a=normalize(bleed_axis(k)+.74*bleed_outward(k)+vec3f(0.,.34,0.));let s=normalize(cross(a,vec3f(.001,1.,.002)));
 let p=toWorld(vec3f(),k);let f=bleed_force(k);let center=p+a*f*1.16;
 let q=frameCorner(v.vertexIndex)*2.;let r=1.56*f;
 let front=normalize(camera.at-center);let h=normalize(cross(camera.up,front));let u=cross(front,h);
 let row=i32(bleed_salt(k)%4.)*640+min(15,i32(bleed_age(k)*24.))*40;
 return VertexOutput(center+r*(h*q.x+u*q.y),p,a,s,f,row);
}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn reliefInk(c:VertexOutput)->vec4f{
 let res=mainCamera.display;
 let uv=c.pixel.xy/ceil(mainCamera.resolution*.5);
 let q=(uv-.5)*vec2f(2.*res.x/res.y,-2.);
 let ray=normalize(camera.forward+tan(camera.fov*.5)*(camera.right*q.x+camera.up*q.y));
 let up=cross(c.side,c.axis);let inv=transpose(mat3x3f(c.axis,up,c.side));
 let eye=inv*(camera.at-c.origin)/c.scale;let d=inv*ray;
 let t0=(vec3f(0.,-.44,-.48)-eye)/(d+.000001);let t1=(vec3f(2.32,.76,.48)-eye)/(d+.000001);
 let lo=min(t0,t1);let hi=max(t0,t1);let first=max(0.,max(lo.x,max(lo.y,lo.z)));
 let sceneZ=abs(textureLoad(thingsRGBZ,vec2i(uv*vec2f(textureDimensions(thingsRGBZ))),0).a);
 let last=min(select(60000.,sceneZ/c.scale,sceneZ>0.),min(hi.x,min(hi.y,hi.z)));if(last<=first){discard;}
 let stride=(last-first)/24.;var amount=0.;var facing=vec3f();var travel=0.;
 for(var j=0;j<24;j++){
  let t=first+(f32(j)+.5)*stride;let p=eye+t*d;
  let idx=clamp(vec3i(p*vec3f(34.48,32.,32.)+vec3f(0.,20.,16.)),vec3i(0),vec3i(79,39,31));
  let w=textureLoad(jetBank,vec2i(idx.x+idx.z*80,idx.y+c.row),0).r;
  let mass=w*stride/(.115+.41*p.x);
  facing+=mass*exp(-amount*8.)*(up*(p.y-.023*p.x*p.x)+c.side*p.z-.025*ray);
  amount+=mass;travel+=mass*p.x;
 }
 if(amount<.007){discard;}
 let light=dot(printNormal(facing),normalize(lightNow.toSun));let x=travel/amount;
 let col=mix(vec3f(.38,.405,.46),vec3f(.99,.88,.70),.22+.58*smoothstep(-.6,.68,light)+.2*(1.-smoothstep(0.,.8,x)));
 let opacity=(1.-exp(-amount*2.4))*(1.-smoothstep(.65,2.32,x)*.68)*smoothstep(.25,1.,last*c.scale);
 return vec4f(col,opacity);
}`

;$run.rule=2;$module("bleed.js",$m,{"step":"each","game":true});
