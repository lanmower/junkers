import{Date,module as $module,time}from"../../spawn/core/world.mjs";import{page}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./freight.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {salute} from "./chime.js"
import {types,ownsFrame} from "./chassis.js"
import {earn} from "./feats.js"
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

function postSite(day){return 1+(day*5)%9}
export function tomorrow(day){return names[postSite(day+1)-1]}
let board=null
export function daily(day=Math.floor(Date.now()/86400000)){
 if(board?.day!==day){
  const site=postSite(day)
  board={day,...stop(site,4+day%4,2+day%3)}
 }
 return board
}
export function job(k){
 if(k.crown&&k.stops===total){
  const today=daily()
  return k.postDay<today.day?today:null
 }
 return k.freight?runs[k.stops]:null
}
export function reach(k,id){return winchReach[id]+(k.stamps>=3?4:0)}
function stampTitle(n){
 if(n<3)return 'STAMP '+n+'/3 · WINCH +4m AT 3'
 if(n===3)return 'LONG WINCH · +4m'
 return 'STAMP '+n+' · LONG WINCH'
}
function stamp(k,day,deep=false){
 if(day<=k.postDay)return ''
 k.postDay=day;$z(k.stamps += $adds(1));$z(k.jugs+=$adds(3));$z(k.cans+=$adds(3))
 const title=stampTitle(k.stamps)
 salute(title,5,3,false,deep,tomorrow(day))
 return title
}
export function posted(k){return 'POST '+k.stamps+' · '+(k.stamps<3?'WINCH +4m AT 3':'WINCH +4m')+' · '+tomorrow(k.postDay)+' 00 UTC'}
export function loaded(k,r){return k.junk>=r.junk&&k.sap>=r.sap}
export function manifest(k,r){return [r.junk?Math.min(k.junk,r.junk)+'/'+r.junk+' junk':'',r.sap?Math.min(k.sap,r.sap)+'/'+r.sap+' aloe':''].filter(Boolean).join(' + ')}
function supplies(r){return r.id?4:2}
function prize(k,r,id=unlock(k,r)){
 if(id)return types[id].name
 const n=supplies(r)
 return n+' water + '+n+' shine'
}
export function ticket(k,r){if(r.day)return 'DAILY '+r.name+' · '+manifest(k,r)+' · +3 EACH';return (k.stops+1)+'/'+total+'  '+r.name+'  ·  '+manifest(k,r)+'  →  '+prize(k,r)}

export function receipt(m,mate){
 const wageKit=mate.kit
 m.receipt=m.ticket;m.paidAt=time.now
 if(m.prizeId===5&&m.postReceipt>wageKit.postDay){
  wageKit.postDay=m.postReceipt;$z(wageKit.stamps += $adds(1))
  $z(wageKit.jugs+=$adds(3));$z(wageKit.cans+=$adds(3))
 }else{
  if(m.prizeId===5)m.postReceipt=0
  $z(wageKit.jugs+=$adds(1));$z(wageKit.cans+=$adds(1))
 }
}

export function crewPay(p,m){
 if(m.receipt!==m.ticket||m.paidAt<=m.admit||m.paidAt===p.lastCrewPay)return null
 p.lastCrewPay=m.paidAt
 const k=p.kit,post=m.prizeId===5
 if(post&&m.postReceipt){
  const mark=stampTitle(k.stamps)
  salute(mark,5,3,false,false,tomorrow(m.postReceipt))
  return mark
 }
 salute(names[m.prizeSite-1],post?0:m.prizeId,m.prizeQty,true)
 return ''
}
export function deliver(p,r,pay,crew=null,mate=null){
 const k=p.kit
 if(job(k)!==r||!loaded(k,r))return ''
 const newRig=unlock(k,r)
 if(crew){
  crew.postReceipt=r.day||0;crew.prizeId=r.day?5:newRig
  crew.prizeSite=r.site;crew.prizeQty=supplies(r);receipt(crew,mate)
 }
 pay(k,r.junk);$z(k.sap-=$adds(r.sap));k.paidLoads=0
 const result=r.day?finishPost(k,r):finishStop(p,r,newRig)
 page.breather()
 return result
}
function finishPost(k,r){
 stamp(k,r.day,!!k.below)
 if(k.stamps===3)page.moment('Long winch earned at '+r.name,10,8)
 return 'Delivered · '+posted(k)
}
function finishStop(p,r,newRig){
 const k=p.kit
 const award=prize(k,r,newRig)
 $z(k.stops += $adds(1))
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
 return (k.stops===total?complete:'Delivered · ')+award+(newRig?' · board to fit':'')
}

;$run.rule=2;$module("freight.js",$m,{"game":true});
