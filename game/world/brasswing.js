import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./brasswing.js";$run.rule=3;export const schema={flap:'f32',cargo:'bool',scout:'bool'}
export const local=true
export const bounds=8
export const vertexCount=24
export const textures={wingStock:{source:'cdn/value.4d4b1334b179f7fcabd2f8d60a528dc8b50723754b3b9eb60806678014225e4e.png',format:'rgba8unorm'}}
export const shader=`
struct VertexOutput{at:vec3f,edge:vec3f,@interpolate(flat) tile:vec2i,bx:vec3f,by:vec3f,bz:vec3f,axis:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let j=v.vertexIndex/6u;let wing=j==1u||j==2u;let i=select(select(0u,2u,j==3u),1u,wing);
 let dir=select(1.,-1.,j==2u);let a=select(0.,brasswing_flap(k),wing);let c=cos(a);let s=sin(a);
 let mat=mat3x3f(rotate(vec3f(dir*c,s,0),k),rotate(vec3f(-dir*s,c,0),k),rotate(vec3f(0,0,1),k));
 let p=toWorld(vec3f(),k)+select(select(vec3f(),mat*vec3f(0,-1.13,.53),j==3u),rotate(vec3f(dir*.28,.28,0),k)+mat*vec3f(.98,0,0),wing);
 let r=transpose(mat)*(camera.at-p);let d=r/max(.00001,dot(abs(r),vec3f(1.)));
 let uv=round(6.*select(d.xz,(1.-abs(d.zx))*select(vec2f(-1.),vec2f(1.),d.xz>=vec2f(0.)),d.y<0.));
 let cell=vec2u(uv+6.);let basis=groveAxes[1665u+cell.y*13u+cell.x];let u=basis[0];let b=basis[1];let f=basis[2];
 let q=frameCorner(v.vertexIndex);let w=select(array<f32,3>(3.,3.25,1.1)[i],0.,j==3u&&brasswing_cargo(k)<.5);
 return VertexOutput(p+mat*(q.x*u+q.y*b)*w,vec3f(q,frameWidth(p,max(.1,w))),vec2i(uv+6.)+vec2i(0,13*i32(i)),mat[0],mat[1],mat[2],mat*f*w);
}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn castShadow(c:VertexOutput)->bool{return false;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.edge,1u);}
 let t=c.tile*128+clamp(vec2i((c.edge.xy*vec2f(1,-1)+.5)*128.),vec2i(0),vec2i(127));
 let a=textureLoad(wingStock,t,0);if(a.a<.5){discard;}
 let b=textureLoad(wingStock,t+vec2i(1664,0),0);let n=printNormal(mat3x3f(c.bx,c.by,c.bz)*(b.rgb*2.-1.));let pos=c.at+c.axis*(b.a-.5);
 let al=pow(select(a.rgb,a.bgr,brasswing_scout(c.thing)>.5&&a.g<a.r*.43),vec3f(2.2));faceNormal(n);return printDepth(printLighting(Lit(al,pos,n,.49,.17,al*.18)),pos);
}`

;$run.rule=2;$module("brasswing.js",$m,{"game":true});
