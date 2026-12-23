import{destroy,module as $module}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./stamp.js";$run.rule=3;

export const schema={rock:'thing',cut:'u8'}
export const local=true
export function step(t){destroy(t)} 
export const shader=`
var<storage,read_write> stonePixels:array<u32>;
fn stoneMid(k:Thing)->vec3f{return toWorld(vec3f(0.,select(.36,.85,quarry_cut(k)>=10.),0.),k);}
fn stoneBasis(k:Thing)->mat3x3f{
 let view=stonePixels[4u*u32(quarry_offset(k))]>>16u;
 let basis=groveAxes[view];let axis=rotate(basis[2],k);let right=rotate(basis[0],k);
 return mat3x3f(right,cross(axis,right),axis);
}
`

;$run.rule=2;$module("stamp.js",$m,{"step":"each","game":true});
