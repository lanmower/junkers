import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./thornPaint.js";$run.rule=3;import {shadowOnly} from "./proxyInk.js"

export function thornPaint(){
 return shadowOnly()+`
fn pinna(c:VertexOutput)->vec4f{
 if(abs(c.material.x-.39)<.008){
  let texel=textureSampleLevel(thornLeafPair,nearestSampler,c.uv,0,0.);
  // Sheet is linear bytes for the folded normals. Decode the pigment alone.
  return vec4f(select(texel.rgb/12.92,pow((texel.rgb+.055)/1.055,vec3f(2.4)),texel.rgb>vec3f(.04045)),texel.a);
 }
 return vec4f(1.);
}
fn castShadow(c:VertexOutput)->bool{return pinna(c).a>=.46;}
`
}

;$run.rule=2;$module("thornPaint.js",$m,{"game":true});
