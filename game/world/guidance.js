import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./guidance.js";$run.rule=3;import {loaded,packed,reach} from "./freight.js"
import {live,risingText} from "./signal.js"
import {arrow} from "./bypass.js"


export function hasTrail(run,coil){return coil||!!run?.day||run?.site>1}


export function freightGuide(p,run,depot,at,ride,model,dock,aloe,ad,cargo,cd){
 const k=p.kit, done=loaded(k,run)
 const plant=!done && k.sap<run.sap && (!cargo || ad<cd)
 const target=done ? depot : (plant ? aloe : cargo)
 if(!target)return {text:'WAIT FOR SALVAGE',target:null}
 const d=Math.hypot(target.at.x-at.x,target.at.z-at.z)
 const arrived=dock || (done && d<11)
 let what=run.name
 if(plant)what='ALOE '+k.sap+'/'+run.sap
 else if(!done)what='JUNK '+k.junk+'/'+run.junk
 let text=arrow(at,target)+' '+what+' · '+Math.ceil(d)+'m'
 if(dock)text='DOCK · '+what
 else if(done&&d<(ride?11:5.5)&&!live(depot))text=risingText(depot.signal)
 else if(!done&&ride&&d<=reach(k,model))text='WINCH · '+what
 if(!done)text+=' · '+run.name+' '+packed(k,run)+'/'+(run.junk+run.sap)
 if(!ride&&d>10&&needsDetour(p,target,d))text='SKIRT ROCKS · '+text
 return {text,target:arrived?null:target}
}

function needsDetour(p,target,d){
 if(p.routeGoal!==target||d<p.routeBest-2){
  p.routeGoal=target
  p.routeBest=d
  p.routeSince=time.now
 }
 return time.now-p.routeSince>8&&(p.walk.move.forward||p.walk.move.right)
}

export function crownGuide(ride,courier,install,relay,at,radius){
 if(!courier)return {target:null,text:ride?'CROWN · SWITCH TO IBEX':'PIP’S COIL · BOARD IBEX'}
 if(install)return {target:null,text:'FIT COIL FOR ½ WATER USE'}
 const step=radius>55?0:radius>37?1:radius>19?2:3
 return {target:relay,text:arrow(at,relay)+' CROWN · '+step+'/3 · '+Math.ceil(radius)+'m'}
}

;$run.rule=2;$module("guidance.js",$m,{"game":true});
