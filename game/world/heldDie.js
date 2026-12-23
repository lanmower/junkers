import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./heldDie.js";$run.rule=3;

export const local=true
export const schema='u8'
export const vertexCount=6
export const instances='rivets_cells'
export const shader=`
struct VertexOutput {at:vec3f,cell:vec2f,metalCenter:vec3f}
fn vertex(v:VertexInput,k:Thing,index:u32)->VertexOutput{
 if(camera.fov==0.){return VertexOutput(vec3f(),vec2f(),vec3f());}
 let part=u32(heldDie(k));let job=packedCoachJobs[part];
 if(inspectingInk()){
  let center=toWorld(vec3f(),k);
  if(index!=0u){return VertexOutput(center,vec2f(),center);}
  let f=frameCorner(v.vertexIndex);
  let point=(job.side.xyz*f.x+job.up.xyz*f.y)*job.up.w;
  return VertexOutput(toWorld(point,k),f,vec3f(f,frameWidth(center,size_y(k)*job.up.w)));
 }
 let n=u32(job.data.z);let start=u32(job.pad.w);
 if(index>=dieList[start]||!castReady(job.axis.w)){return VertexOutput(vec3f(),vec2f(),vec3f());}
 let id=dieList[start+1u+index];
 let xy=vec2u(id%n,id/n);
 let corner=array<vec2u,6>(vec2u(0),vec2u(1,0),vec2u(1),vec2u(0),vec2u(1),vec2u(0,1))[v.vertexIndex%6u];
 let grid=xy+corner;
 let hit=packedCoachHits[start+grid.y*(n+1u)+grid.x];
 let metal=dieCenter(start+id);
 // The captured depth already incorporates the held perspective.
 // Reprojecting each sheet onto the live eye ray independently slid the
 // rim relative to the next sheet as the eye crossed a view boundary.
 let placed=toWorld(hit.xyz,k);
 return VertexOutput(placed,vec2f(xy)+.5,toWorld(metal,k));
}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{discard;}
fn objectInk(c:VertexOutput)->vec4f{
 if(inspectingInk()){return spriteFrame(c.at,c.metalCenter,0u);}
 let part=i32(heldDie(c.thing));let j=packedCoachJobs[part];let xy=vec2i(c.cell);
 let cell=unpack4x8unorm(packedCoachInk[i32(j.pad.w)+xy.y*i32(j.data.z)+xy.x].x);
 let pigment=vec4f(pow(cell.rgb,vec3f(2.2)),cell.a);
 let ink=spritePaint(c.thing,c.at,c.metalCenter,c.cell,pigment,part);
 return printDepth(max(ink.rgb,vec3f()),c.at);
}
`

;$run.rule=2;$module("heldDie.js",$m,{"game":true});
