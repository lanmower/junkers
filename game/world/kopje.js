import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./kopje.js";$run.rule=3;import {shadowOnly} from "./proxyInk.js"
import {cuts} from "./rockfaces.js"
import {height} from "./land/land.js"
import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema={form:'u8',lift:'f32'}
export const bounds=[24,28,24]

export const shader=shadowOnly()+`
fn castShadow(c:VertexOutput)->bool{return true;}
`
export function step(t){
 if(!t.flake)t.flake=true
 if(t.bedTime>time.now)return
 const p=t.at,y=height(1,p.x,p.z)+t.kopje.lift
 if(Math.abs(y-p.y)>.003)p.y=y
 t.bedTime=time.now+6+Math.abs(p.z*.57+p.x*.34)%3
}

export function mesh(m,lod,t){
 build(m,g=>{g.flat(); sandstone(g,t.kopje.form%10)})
}
export function sandstone(g,form){
 const [v,faces]=cuts[form]
 for(const [a,b,c] of faces)g.tri(v[a],v[b],v[c])
}

;$run.rule=2;$module("kopje.js",$m,{"step":"each","game":true});
