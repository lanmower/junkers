import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./filings.js";$run.rule=3;export const local=true
export const schema={hot:'f32'}
export const vertexCount=6
export const instances=114
export const bounds=6
export const pointerEvents='none'
export const shader=`
struct VertexOutput{at:vec3f,heat:f32,uv:vec2f,side:vec3f,along:vec3f,radius:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let ember=hash(i,713u);let age=filings_hot(k)-.31*f32(i%3u)-.13*ember.w;
 let t=clamp(age,0.,.61);
 let speed=(ember.xyz-.5)*vec3f(4.,4.,5.)+vec3f(.73,1.86,.2);
 let c=quad(v.vertexIndex);let alive=select(0.,1.,age>=0.&&age<.61);
 let pos=toWorld(vec3f(),k)+speed*t-vec3f(0.,7.*t*t,0.);
 let size=.022+.028*ember.w;
 let trail=normalize(speed-vec3f(0.,14.*t,0.));let axis=normalize(cross(trail,camera.forward));
 return VertexOutput(pos+alive*size*(axis*c.x+trail*c.y*2.45),1.-t*1.5,c*2.,axis,trail,size*.5);
}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{discard;}
// Analytic ellipsoid impostors for each hot filing, including rounded tips.
fn objectInk(c:VertexOutput)->vec4f{
 let rr=dot(c.uv,c.uv);if(rr>=1.){discard;}
 let z=sqrt(1.-rr);let toward=cross(c.along,c.side);
 let pos=c.at+toward*z*c.radius;
 let n=normalize(c.side*c.uv.x+c.along*c.uv.y*.408+toward*z);
 let heat=mix(vec3f(1.9,.22,.01),vec3f(10.,5.,1.),c.heat);
 return printDepth(heat*(.6+.4*z)+vec3f(.32,.13,.04)*max(0.,n.y),pos);
}
`

;$run.rule=2;$module("filings.js",$m,{"game":true});
