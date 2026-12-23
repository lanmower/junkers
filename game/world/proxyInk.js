import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./proxyInk.js";$run.rule=3;


export function shadowOnly(position='c.at=afloat(toWorld(v.at,k),k);'){
 return `
 struct VertexOutput { at:vec3f, material:vec4f, uv:vec2f }
 fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput; ${position} c.material=v.material;c.uv=v.uv;return c;
 }
 fn fragment(c:VertexOutput)->vec4f{discard;}
 `
}

;$run.rule=2;$module("proxyInk.js",$m,{"game":true});
