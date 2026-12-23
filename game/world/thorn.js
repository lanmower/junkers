import{drop as $drop,module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./thorn.js";$run.rule=3;import {cuts} from "./rockfaces.js"
import {fronds,leafSheet} from "./fronds.js"
export const textures=leafSheet()
import {height} from "./land/land.js"
import {thornPaint} from "./thornPaint.js"
import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const shader=thornPaint()
export const bounds=[6,8,6]
export const pointerEvents='none'
export function step(t){
 if(t.thorn>=5){if(!t.flake)t.flake=true}
 else if(t.flake)$drop(t, "flake")
 if(time.now<t.rootCheck)return
 const p=t.at,h=height(1,p.x,p.z)
 if(Math.abs(p.y-h)>.004)p.y=h
 t.rootCheck=time.now+5+Math.abs(p.x*17+p.z*9)%7
}
export function mesh(m,lod,t){
 const kind=t.thorn
 let seed=14571+kind*994
 const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const at=(p,a,d,h)=>[p[0]+Math.cos(a)*d,p[1]+h,p[2]+Math.sin(a)*d]
 build(m,g=>{
  g.flat()
  if(kind>=5){
   const [verts,faces]=cuts[kind===5?10:11]
   const pts=verts.map(([x,y,z])=>[x*3.82,(y-.36)*3.82+.85,z*3.82])
   for(const [a,b,c] of faces)g.tri(pts[a],pts[b],pts[c])
   return
  }
  if(kind>=3){
   
   function rosette(p,s,bloom){
    for(let i=0;i<22;i++){
     const f=i/22,a=i*2.4+r()*.18,w=s*(.06+r()*.05),d=s*(.65-.5*f)*(.85+r()*.32),h=s*(.3+.57*f+r()*.14)
     const b=at(p,a,0,-.26*s),v=at(p,a,d*.34,h*.72),tip=at(p,a+.09,d,h),mid=at(v,a,.05*s,-.04*s)
     const l=.39+.18*f+.08*r()
     for(const side of [-1,1]){
      const edge=at(v,a+side*1.57,w,.01*s),lip=at(tip,a+side*1.57,w*.3,-h*.12)
      g.color(l-.08,.07,142);g.tri(b,edge,mid)
      g.color(l+side*.043,.086,139);g.tri(edge,mid,tip)
      g.color(l+.09,.101,i<6?48:107);g.tri(edge,lip,tip)
     }
    }
    if(bloom)for(let i=0;i<3;i++){
     const a=i*2.4,v=at(p,a,(i===0?.05:.25)*s,(i===0?1.21:.94+r()*.16)*s)
     g.color(.46,.098,95);g.cylinder(p,v,.022*s,.014*s,5)
     g.color(.72,.156,54);g.tube([v,at(v,a,.01,.062*s),at(v,a,.02,.154*s)],[.032*s,.061*s,.048*s],7)
     g.color(.61,.21,34);g.cylinder(at(v,a,.02,.15*s),at(v,a,.03,.29*s),.051*s,.014*s,7)
    }
   }
   rosette([0,.06,0],1,kind===4);rosette([-.54,.04,.25],.61,false);rosette([.46,.03,-.28],.48,false)
   return
  }
  
  const dry=kind===2
  function leaves(p,s){
   const l=(kind===0?.5:.566)+.078*r(), hue=kind===0?87:75
   let stream=seed
   for(let k=0;k<33;k++)r()
   const fleck=()=>((stream=(Math.imul(stream,22695477)+1)>>>0)/4294967296)
   fronds(g,p,s,l,fleck,4,true)
  }
  for(let i=0;i<9;i++){
   const a=i*2.4,d=.47+r()*.77,h=.67+r()*.66+.32*(1-d),root=at([0,-.28,0],a,.12,0),k=at(root,a,.21,.54),fork=at(k,a+.28,d*.41,h*.33)
   g.color(.323+r()*.06,.05,47);g.tube([root,k,fork],[.06,.041,.026],4)
   for(const j of [-1,1]){
    const dir=a+j*(.3+r()*.73),v=at(fork,dir,d*.37,.1),end=at(v,dir+.14,.18,h*.34)
    g.color(.404,.051,51);g.tube([fork,v,end],[.027,.017,.004],3)
    for(const side of [-1,1]){
     const spur=at(v,dir+side*1.4,.2,.13+r()*.18)
     g.color(.54,.061,62);g.tri(at(v,a,.018,-.02),at(v,a,-.024,.03),spur)
     if(!dry&&r()<.32)leaves(spur,.127+.09*r())
    }
    if(r()>(dry?.76:.12))leaves(end,dry?.12:.15+r()*.135)
   }
  }
 })
}

;$run.rule=2;$module("thorn.js",$m,{"step":"each","game":true});
