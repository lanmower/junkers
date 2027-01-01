import{mainCamera}from"../../spawn/draw/gpu.mjs";import{pointer}from"../../spawn/device/device.mjs";import{module as $module,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./market.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("market.js",7,0),$s1=$site("market.js",8,1),$s2=$site("market.js",9,2),$s3=$site("market.js",9,3),$s4=$site("market.js",9,4),$s5=$site("market.js",13,5),$s6=$site("market.js",15,6),$s7=$site("market.js",16,7),$s8=$site("market.js",17,8),$s9=$site("market.js",19,9),$s10=$site("market.js",19,10),$s11=$site("market.js",20,11),$s12=$site("market.js",21,12),$s13=$site("market.js",22,13),$s14=$site("market.js",23,14),$s15=$site("market.js",24,15),$s16=$site("market.js",26,16);import {names,job,loaded,ticket,deliver,unlock,total,complete} from "./freight.js"
import {live} from "./signal.js"
import {enterShop,shop} from "./workshop.js"
import {types as frames,prices,ownsFrame} from "./chassis.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
const roomBox=$spawnAt($s0, {class:'closed',style:`position:absolute;inset:0;z-index:90;font:14px/17px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";color:#ffdf9d;&.closed{display:none}`})
const counter=$spawnAt($s1, {scroll:{},style:`max-height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 18px);overflow-y:auto;& > *{flex-shrink:0}@media(max-width:580px){max-height:calc(100% - 182px - env(safe-area-inset-top))}position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 10px);width:min(446px,90%);transform:translateX(-50%);border:2px solid #b87a42;border-radius:2px;padding:10px;background:#171723f5;display:flex;flex-direction:column;gap:4px;@media(min-width:670px) and (max-height:770px){left:auto;right:calc(env(safe-area-inset-right) + 80px);transform:none;width:376px;font-size:14px;}@media(max-width:580px){left:7px;transform:none;width:calc(100% - 78px);font-size:13px;bottom:172px}@media(max-height:500px){padding:5px;gap:3px;font-size:14px;}`})
const header=$spawnAt($s2, {text:'',style:'text-align:center;color:#ffdc94;letter-spacing:0px'}),stock=$spawnAt($s3, {text:'',style:'color:#aaf0eb;text-align:center'}),speech=$spawnAt($s4, {text:'',style:'text-align:center;color:#fff2cf'})
import {plates} from "./chime.js"
const descriptions=['','Fast starts · 2 legs','Saves 43% fuel + water','Carry Pip’s coil to Crown · halve boiler use']
const keys=['one','two','three','four','five','leave']
const rows=keys.map((_,i)=>$spawnAt($s5, {press:{},text:'',style:`&.hide{display:none}padding:11px 4px;background:${i===5?'#bd6838':'#293143'};color:${i===5?'#fff9dc':'#ffdf98'};text-align:center;border-radius:2px;&:hover{background:#465767}&:active{background:#985530}@media(max-height:500px){padding:5px}` }))

const badges=plates.map(src=>$spawnAt($s6, {style:`width:66px;height:46px;flex-shrink:0;background:center center/contain no-repeat url("${src}");@media(max-height:520px){width:44px;height:32px}`}))
const labels=plates.map(()=>$spawnAt($s7, {text:'',style:'color:#ffda8e'}))
const notes=plates.map(()=>$spawnAt($s8, {text:'',style:'color:#c4e4e1'}))
const plateStyle=chosen=>`display:flex;align-items:center;gap:8px;background:${chosen?'#473422':'#232f41'};border:1px solid ${chosen?'#ffb949':'#495465'};padding:4px 7px;&:hover{border-color:#ffdc9a}&:active{background:#66402c}@media(max-height:520px){padding:2px}`
const offers=plates.map((_,i)=>$spawnAt($s9, {press:{},style:'display:none',children:[badges[i],$spawnAt($s10, {style:'display:flex;flex-direction:column;gap:2px',children:[labels[i],notes[i]]})]}))
const buy=$spawnAt($s11, {press:{},class:'hide',text:'',style:'text-align:center;color:#211b27;background:#ffce67;padding:10px 4px;border-bottom:3px solid #ac592b;&.hide{display:none}&.short{background:#c9a16a}&:active{background:#fff0aa}'})
const elevator=$spawnAt($s12, {press:{},class:'hide',text:'',style:'text-align:center;padding:9px;background:#71d5c7;color:#121e30;border-bottom:3px solid #237875;&.hide{display:none}&:active{background:#ffcd73}'})
const portrait=$spawnAt($s13, {style:'display:none'})
const receipt=$spawnAt($s14, {text:'',style:'display:flex;flex-direction:column;gap:3px;color:#ffe099;text-align:center'})
const reward=$spawnAt($s15, {style:'display:none',children:[portrait,receipt]})
let won=0
const docket=$spawnAt($s16, {text:'',press:{},class:'hide',style:'display:none'})
roomBox.children=[counter];counter.children=[header,reward,stock,docket,elevator,...offers,buy,...rows.slice(0,5),speech,rows[5]]
let catalog=false,selected=0
function trade(k){$z(k.roll += $adds(1));$z(k.deals += $adds(1));if(k.deals%3===0){k.draw=1+Math.floor($random()*6);sound(tape.load)}}
export const types=['GEAR','FLASK','COIL','VALVE','CELL','GAUGE']
export function bins(k){return [Math.max(0,k.junk-k.flasks-k.coils-k.valves-k.cells-k.gauges),k.flasks,k.coils,k.valves,k.cells,k.gauges]}
function spend(k,i){if(i===3)$z(k.valves -= $adds(1));if(i===4)$z(k.cells -= $adds(1));if(i===5)$z(k.gauges -= $adds(1));if(i===1)$z(k.flasks -= $adds(1));if(i===2)$z(k.coils -= $adds(1));$z(k.junk -= $adds(1))}
export function pay(k,n){for(let j=0;j<n;j++)spend(k,bins(k).findIndex(v=>v>0))}
let response='',loop=null

export function descend(p,h){const $r=$run.rule,$t=$run.thing;try{
 if(!live(h))return
 catalog=false;selected=0;won=0
 const k=p.kit;k.below=h.signal.site;k.home=[1,p.at.x,p.at.y,p.at.z];p.at=[2,0,.91,4.75];p.rotation.y=0;$run.rule=2;if(mainCamera?.eye){mainCamera.eye.look.turn=0;mainCamera.eye.look.tilt=.105};;$run.rule=$r;$z(k.round += $adds(1));k.roll=Math.floor($random()*3);response='pip: thirsty? first drink is on me.';k.thirst=100
 sound(tape.load);loop=sound('cdn/sfx-underground-cavern-drips-trickling-water-loop.mp3',null,{gain:.25})
}finally{$run.rule=$r;$run.thing=$t}}
export function market(p){const $r=$run.rule,$t=$run.thing;try{
 const k=p.kit;if(k.deals&&!k.freight)k.freight=true;$run.rule=2;if(shop(p,pay)){roomBox.class='closed';return true}roomBox.class=k.below?'':'closed';if(!k.below)return false
 if(p.at.space!==2||Math.abs(p.at.x)>6||Math.abs(p.at.z)>6||p.at.y<-.1){p.at=[2,0,.91,4.75];if(mainCamera?.eye){mainCamera.eye.look.turn=0;mainCamera.eye.look.tilt=.105}}
 const left=p.at.x<0,near=Math.hypot(Math.abs(p.at.x)-2.35,p.at.z+1.55)<2.55
 if(mainCamera?.eye&&!pointer.touch)mainCamera.eye.look.locked=!(near||k.draw)
 const a=(k.below+k.roll)%6,b=(a+2)%6,c=(a+4)%6,inv=bins(k)
 let caption=names[k.below-1]+' DEEP  /  '+(k.draw?'CHOOSE A PERK':near?left?'PIP · WATER':'BRAM · SHINE + WALKERS':'MOLE MARKET')
 let supply=k.junk+' junk · '+k.jugs+' water · '+k.cans+' shine'
 const parts=inv.map((n,i)=>n?n+' '+types[i]:'').filter(Boolean)
 if(parts.length)supply+='  /  '+parts.join(' · ')
 const perks=['Canvas canteen · half thirst','Salvager · double finds','Cold coils · extra shine','Filter · extra water','Rations · 3 water now','Reserve · 3 shine now']
 const choices=[k.draw-1,(k.draw+1)%6,(k.draw+3)%6]
 const deals=['Pip   1 junk  →  1 water','Pip   1 '+types[a]+'  →  3 water','Bram  1 '+types[b]+'  →  2 shine','Bram  1 '+types[c]+'  →  1 shine + water',k.junk?'Bram  1 junk  →  1 shine':'Pip   work pump  →  1 water','Return to surface']
 if(k.draw){for(let i=0;i<5;i++)deals[i]=i<3?(k.perks&(1<<choices[i])?'Supplies · 1 water + shine':perks[choices[i]]):'—';response=k.ordered?frames[k.ordered].name+' ready · pick a perk':'pick one for this run'}
 else if(near)caption+='  ·  PERK '+(k.deals%3)+'/3'
 if(!near&&!k.draw){supply='3 trades unlock a perk';if(!response.startsWith('Delivered')&&!response.startsWith(complete))response='← pip · water     /     bram · frames →'}else if(response.startsWith('←'))response=left?'pip: topped up your canteen.':'bram: shine or a new walker?'
 if(!k.freight&&!k.draw)response=!k.junk?'Find junk above for freight':!near?'↖ Walk left to Pip for freight':left?'Trade 1 junk to start freight':'Trade to start freight'
 const atBram=near&&!left&&!k.draw
 elevator.class='hide'
 elevator.text=(pointer.touch?'':'F   ')+'WORKSHOP LIFT   ↓'
 if(!atBram){catalog=false;selected=0}
 if(atBram)deals[0]=catalog?'← Shine trades':'Walker frames  →  '+k.junk+' junk in pack'
 if(catalog){
  caption='BRAM  /  WALKER FRAMES'
  supply=k.junk+' junk in pack  ·  Beetle included'
 }
 const r=job(k),ready=r&&k.below===r.site&&loaded(k,r)&&!catalog&&!k.draw
 const mode=!r||catalog||k.draw?0:ready?2:1
 if(docket.mode!==mode){docket.mode=mode;docket.style=!mode?'display:none':mode===2?'text-align:center;background:#82e6d0;color:#182032;padding:10px 3px;min-height:44px;&:active{background:#ffd688}':'text-align:center;padding:5px;background:#312a28;border-left:3px solid #eda349;color:#ffdc94;line-height:17px'}
 if(r)docket.text=(ready?(pointer.touch?'DELIVER · ':'F  DELIVER · '):'PIP  ')+ticket(k,r)
 const showPrize=won&&!catalog&&!near&&!k.draw?won:0
 if(reward.shown!==showPrize){
  reward.shown=showPrize
  reward.style=showPrize?'display:flex;align-items:center;justify-content:center;background:#382a26;border:1px solid #da9653;padding:4px;gap:8px':'display:none'
  if(showPrize){
   portrait.style=`width:86px;height:62px;flex-shrink:0;background:center center/contain no-repeat url("${plates[won-1]}");@media(max-height:500px){height:44px}`
   receipt.text=frames[won].name+' UNLOCKED · '+descriptions[won]
  }
 }
 if(ready&&(docket.press.pressed||k.use.pressed)){won=unlock(k,r);response=deliver(p,r,pay);speech.text=response;return true}
 if(!near&&!k.draw&&k.freight){supply=k.junk+' junk · '+k.sap+' aloe · '+k.jugs+' water · '+k.cans+' shine';if(showPrize)response=(k.stops===total?complete:'')+'Board your walker to fit '+frames[won].name;else if(response.startsWith('←')&&r)response='← Pip    /    Bram →'}
 if(header.text!==caption)header.text=caption
 if(stock.text!==supply)stock.text=supply
 for(let j=0;j<3;j++){
  const id=j+1,owned=ownsFrame(k,id)
  const state=!catalog?0:selected===id?2:1
  if(offers[j].plateState!==state){offers[j].plateState=state;offers[j].style=state?plateStyle(state===2):'display:none'}
  if(!catalog)continue
  labels[j].text=(pointer.touch?'':(id+1)+'  ')+frames[id].name+'  /  '+(owned?'OWNED':prices[id]+' JUNK')
  notes[j].text=descriptions[id]
  if(offers[j].press.pressed||k[keys[id]].pressed){
   selected=id;response=owned?'Yours · refit at the rear hatch':'Keep forever · fits on boarding';sound(tape.seat,null,{rate:frames[id].tone,gain:.52})
  }
 }
 const canOrder=catalog&&selected&&!ownsFrame(k,selected)
 const missing=prices[selected]-k.junk
 buy.class=!canOrder?'hide':missing>0?'short':''
 if(canOrder){
  buy.text=(pointer.touch?'':'5  ')+(missing>0?'NEED '+missing+' MORE JUNK':'BUY '+frames[selected].name+'  ·  '+prices[selected]+' JUNK')
  if(buy.press.pressed||k.five.pressed){
   if(missing>0){sound(tape.stone);response='bram: try the wrecks above.'}
   else{
    pay(k,prices[selected]);k.frames|=1<<selected;k.requested=0;k.ordered=selected
    response=frames[selected].name+' bought · board to fit'
    sound(tape.load,null,{rate:frames[selected].tone});sound(tape.valve);trade(k);selected=0
    speech.text=response;return true
   }
  }
 }
 for(let i=0;i<6;i++){
 const visible=i===5||(catalog?i===0:k.draw?i<3:near&&((!left&&i===0)||(i===4?(left?!k.junk&&!k.jugs:!!k.junk):left===(i<2))))
 rows[i].class=visible?'':'hide';if(!visible)continue
 rows[i].text=(pointer.touch?'':i===5?'E   ':i+1+'   ')+deals[i]
 if(!(rows[i].press.pressed||k[keys[i]].pressed))continue
 if(i===5){const h=k.home;if(mainCamera?.eye&&!pointer.touch)mainCamera.eye.look.locked=true;p.noBoardUntil=time.now+.3;p.at=[1,h.x,h.y,h.z];p.motion.move.x=p.motion.move.z=0;k.below=0;roomBox.class='closed';loop?.stop(.3);sound(tape.seat);return true}
 if(k.draw){if(i>2)continue;const pick=choices[i];if(pick===4)$z(k.jugs+=$adds(3));else if(pick===5)$z(k.cans+=$adds(3));else if(k.perks&(1<<pick)){$z(k.jugs += $adds(1));$z(k.cans += $adds(1))}else k.perks|=1<<pick;k.draw=0;response='packed · '+perks[pick];sound(tape.seat);break}
 if(atBram&&i===0){catalog=!catalog;selected=0;response=catalog?'Choose a frame · yours to keep':'bram: need shine for the road?';sound(tape.seat);break}
 if(i===4&&!k.junk){if(k.jugs<1){$z(k.jugs += $adds(1));response='pip: earned every drop.';sound(tape.valve)}else response='pip: save some for the next traveller.';continue}
 const cost=[-1,a,b,c,-1][i];if(cost<0?!k.junk:!inv[cost]){response='bring '+(cost<0?'scrap':types[cost])+' from the wrecks.';sound(tape.stone);continue}
 if(cost<0)pay(k,1);else spend(k,cost)
 const w=[1,3,0,1,0][i],s=[0,0,2,1,1][i];$z(k.jugs+=$adds(w+(w&&(k.perks&8)?1:0)));$z(k.cans+=$adds(s+(s&&(k.perks&4)?1:0)));trade(k)
 response=(i<2?'pip':'bram')+': sold!  '+(w?'+'+w+' water ':'')+(s?'+'+s+' shine':'');sound(tape.valve);sound(tape.seat);break
 }
 speech.text=response;return true
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("market.js",$m,{"game":true});
