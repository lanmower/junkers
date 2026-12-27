import{page}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./freight.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {types,ownsFrame} from "./chassis.js"
import {earn} from "./feats.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
export const names=['SALT','COPPER','SILT','EMBER','CINDER','MICA','OPAL','TALLOW','FLINT']

const runs=[[1,2,0,1],[2,5,3],[7,12,4],[4,10,7,2],[3,16,5],[6,10,5],[5,13,6],[8,15,6],[9,16,7,3]].map(([site,junk,sap,id])=>({site,junk,sap,id,name:names[site-1]}))
export const total=runs.length
export const complete=total+'/'+total+' COMPLETE · '
export const winchReach=[12,14,19,17]
export function packed(k,r){return Math.min(k.junk,r.junk)+Math.min(k.sap,r.sap)}
export function unlock(k,r){return r.id&&!ownsFrame(k,r.id)?r.id:0}
export function job(k){return k.freight?runs[k.stops]:null}
export function loaded(k,r){return k.junk>=r.junk&&k.sap>=r.sap}
export function manifest(k,r){return [r.junk?Math.min(k.junk,r.junk)+'/'+r.junk+' junk':'',r.sap?Math.min(k.sap,r.sap)+'/'+r.sap+' aloe':''].filter(Boolean).join(' + ')}
function prize(k,r){return unlock(k,r)?types[r.id].name:r.id?'4 water + 4 shine':'2 water + 2 shine'}
export function ticket(k,r){return (k.stops+1)+'/'+total+'  '+r.name+'  ·  '+manifest(k,r)+'  →  '+prize(k,r)}
export function deliver(p,r,pay){
 const k=p.kit,award=prize(k,r),newRig=unlock(k,r)
 pay(k,r.junk);$z(k.sap-=$adds(r.sap));$z(k.stops += $adds(1));k.paidLoads=0
 if(newRig){k.frames|=1<<r.id;k.ordered=r.id;k.requested=0}
 else {const n=r.id?4:2;$z(k.jugs+=$adds(n));$z(k.cans+=$adds(n))}
 sound(tape.load,null,{rate:1+k.stops*.05});sound(tape.valve)
 if(k.stops===total)earn(p,'freight','Nine mirrors, one freight line')
 else if(r.id)page.moment(r.name+' delivery · '+award,10,8)
 page.breather()
 return (k.stops===total?complete:'Delivered · ')+award+(newRig?' · board to fit':'')
}

;$run.rule=2;$module("freight.js",$m,{"game":true});
