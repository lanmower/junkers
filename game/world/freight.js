import{page}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./freight.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {salute} from "./chime.js"
import {types,ownsFrame} from "./chassis.js"
import {earn} from "./feats.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
export const names=['SALT','COPPER','SILT','EMBER','CINDER','MICA','OPAL','TALLOW','FLINT']

function stop(site,junk,sap,id){
 return {site,name:names[site-1],junk,sap,id}
}

const runs=[
 stop(1,2,0,1),   
 stop(2,5,3),     
 stop(7,12,4),    
 stop(4,10,7,2),  
 stop(3,16,5),    
 stop(6,10,5),    
 stop(5,13,6),    
 stop(8,15,6),    
 stop(9,16,7,3)   
]
export const total=runs.length
export const complete=total+'/'+total+' COMPLETE · '
export const winchReach=[12,14,19,17]
export function packed(k,r){return Math.min(k.junk,r.junk)+Math.min(k.sap,r.sap)}
export function unlock(k,r){return r.id&&!ownsFrame(k,r.id)?r.id:0}
export function job(k){return k.freight?runs[k.stops]:null}
export function loaded(k,r){return k.junk>=r.junk&&k.sap>=r.sap}
export function manifest(k,r){return [r.junk?Math.min(k.junk,r.junk)+'/'+r.junk+' junk':'',r.sap?Math.min(k.sap,r.sap)+'/'+r.sap+' aloe':''].filter(Boolean).join(' + ')}
function supplies(r){return r.id?4:2}
function prize(k,r){
 const id=unlock(k,r)
 if(id)return types[id].name
 const n=supplies(r)
 return n+' water + '+n+' shine'
}
export function ticket(k,r){return (k.stops+1)+'/'+total+'  '+r.name+'  ·  '+manifest(k,r)+'  →  '+prize(k,r)}
export function deliver(p,r,pay){
 const k=p.kit,award=prize(k,r),newRig=unlock(k,r)
 pay(k,r.junk)
 $z(k.sap-=$adds(r.sap))
 $z(k.stops += $adds(1))
 k.paidLoads=0
 if(newRig){
  k.frames|=1<<newRig
  k.ordered=newRig
  k.requested=0
 }else{
  const n=supplies(r)
  $z(k.jugs+=$adds(n))
  $z(k.cans+=$adds(n))
 }
 salute(r.name,newRig,supplies(r),false,!!k.below)
 if(k.stops===total)earn(p,'freight','Nine mirrors, one freight line')
 else if(r.id)page.moment(r.name+' delivery · '+award,10,8)
 page.breather()
 return (k.stops===total?complete:'Delivered · ')+award+(newRig?' · board to fit':'')
}

;$run.rule=2;$module("freight.js",$m,{"game":true});
