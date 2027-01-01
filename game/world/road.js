import{canvas,page}from"../../spawn/device/device.mjs";import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./road.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("road.js",6,0),$s1=$site("road.js",7,1),$s2=$site("road.js",19,2);import {arrow} from "./bypass.js"
import {total,names} from "./freight.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
const off='display:none',base='position:absolute;z-index:14;font:bold 13px/17px monospace;color:#ffe9bd;border-radius:6px;white-space:pre-wrap;text-align:center;'
const box=()=>$spawnAt($s0, {text:'',press:{},style:off})
const call=box(),paper=box(),next=box(),long=box(),close=box(),face=$spawnAt($s1, {style:off})

const art=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#ffb664"/><circle cx="82" cy="42" r="36" fill="#fff6ba"/><g stroke="#222036" stroke-width="3" stroke-linejoin="round"><path fill="#264866" d="M0 120L30 88 28 56 4 20 39 30 23 6 69 24Q106 27 92 70L78 94 116 120"/><path fill="#fff2cd" d="M24 86L45 62 31 60 57 42 94 44 90 80 68 98 39 89 32 96 34 81Z"/><path fill="#ed8428" d="M80 57Q118 48 107 82L99 71 77 75 68 65Z"/><path fill="#191a2c" d="M50 48L79 51 67 62 57 60Z"/><circle cx="65" cy="55" r="3" fill="white" stroke="none"/><path fill="#ca422c" d="M18 90L36 81 76 91 92 85 89 100 58 117Z"/><path fill="#ebac45" d="M24 36L88 16 94 34 31 51Z"/><g fill="#49bec1" stroke-width="5"><circle cx="59" cy="32" r="14"/><circle cx="89" cy="26" r="10"/></g><path stroke="white" d="M50 33L60 23M84 26L89 21"/><circle cx="36" cy="57" r="10" fill="#c88446"/><path fill="none" d="M33 64Q29 82 63 77"/></g></svg>`
const portrait=URL.createObjectURL(new Blob([art],{type:'image/svg+xml'}))
const lines=[['PIP   /   MOLE EXCHANGE','Nine wells singing. Crown bright. So why’s there a tenth voice in my pipe?','LISTEN'],['PIP   /   NIGHT SHIFT','Hear that? A hatchling distress call. My gran kept the reply scratched inside her kettle.','WHAT DID SHE WRITE?'],['PIP   /   MIRROR CODE','Short, long, short. It means “a light is waiting.” Send it through any freight mirror on the surface.','FIND A MIRROR'],null,['KEST   /   SKY POST','You know the old reply! I’ve been circling with six chicks and one good wing. Is the ash clear below?','PIP HAS A LAMP FOR YOU'],['PIP   /   MOLE EXCHANGE','Six? Bram, put the big kettle on. Kest, follow the gold lights down.','WATCH THE MIRROR'],['KEST   /   SKY POST','I see you. Take my flight seal. At the fork above Flint, show the sentry this feather.','TAKE THE SEAL'],['HIGH ROAD   /   OPEN','Kest and the six land safely. The bird clans will let you pass beyond Flint.','KEEP FLIGHT SEAL'],['FLIGHT SEAL   /   KEST','High Road open. Six safe in the exchange. Next crossing: the bird lands beyond Flint.','CLOSE']]
let show=false,n=0,bad=false
function set(b,s,text=''){if(b.style!==s)b.style=s;if(b.text!==text)b.text=text}
export function highRoad(p){const $r=$run.rule,$t=$run.thing;try{
 const k=p.kit,s=k.skyPost
 $run.rule=2;for(const o of [paper,next,long,close,face])if(!show&&o.style!==off)o.style=off;$run.rule=$r;
 if(!k.crown||k.stops<total||k.below||p.walk.aboard||p.at.space!==1){$run.rule=2;for(const o of [call,paper,next,long,close,face])o.style=off;show=false;return}
 let d=Infinity,g
 for(const o of $havingAt($s2, 'signal'))if(o.signal.site>=1&&o.signal.site<=9){const l=Math.hypot(o.at.x-p.at.x,o.at.z-p.at.z);if(l<d){d=l;g=o}}
 const far=s===3&&d>10,wide=canvas.height<485
 if(p.walk.hiddenCab||p.ridingBike){show=false;$run.rule=2;for(const o of [paper,next,long,close,face])o.style=off
 set(call,s===3?base+'pointer-events:none;left:50%;transform:translateX(-50%);top:27%;background:#132636ed;padding:7px':off,far&&g?arrow(p.at,g)+' '+names[g.signal.site-1]+' '+Math.ceil(d)+'m':'EXIT TO SIGNAL');return}
 $run.rule=2;if(!show){set(call,base+'background:#132636f5;border:2px solid #ffb754;padding:6px;min-height:44px;left:50%;transform:translateX(-50%);top:'+(wide?'48%':'calc(env(safe-area-inset-top) + 174px)')+';max-width:39%;',s===8?'◇ FLIGHT SEAL':s===3?far&&g?arrow(p.at,g)+' '+names[g.signal.site-1]+' '+Math.ceil(d)+'m\nFIND MIRROR':'SEND SIGNAL':s>=4?'SKY POST · REPLY':'✦ PIP · ANSWER')
 if(call.press.pressed){show=true;n=0;bad=false;sound(tape.seat)}return}
 call.style=off
 const bird=s===4||s===6||s>=7,entry=lines[s]||['PIP   /   '+(g?names[g.signal.site-1]:'MIRROR'),far?'Walk within 10m of the marked freight mirror. Reply short, long, short.':(bad?'Static. Try again.':'Reply: short, long, short')+'\n\n'+['○  ○  ○','•  ○  ○','•  ▬  ○'][n],far?'BACK':'SHORT']
 const middle=base+'left:48%;top:50%;transform:translate(-50%,-50%);',btn=base+'top:calc(50% + 72px);height:46px;background:#ffce71;color:#232039;border-bottom:4px solid #ad562f;transform:translateX(-50%);'
 set(paper,middle+'width:min(86%,360px);height:260px;background:#132535fa;border:2px solid #e49c54;box-shadow:0 8px 28px #120d1a88;padding:'+(bird?'93':'45')+'px 19px 10px;',entry[0]+'\n\n'+entry[1])
 face.style=bird?middle+`top:calc(50% - 85px);width:78px;height:78px;border:2px solid #ffca70;border-radius:50%;background:url('${portrait}') center/cover;pointer-events:none;`:off
 set(close,base+'top:calc(50% - 126px);left:calc(48% + min(43%,180px) - 50px);width:44px;height:42px;background:#31435a;padding:11px','×')
 const code=s===3&&!far
 set(next,btn+(code?'left:calc(48% - 56px);width:94px':'left:48%;width:min(71%,265px)'),entry[2]);set(long,code?btn+'left:calc(48% + 56px);width:94px':off,'LONG')
 if(close.press.pressed){show=false;return}
 if(!next.press.pressed&&!(code&&long.press.pressed))return
 if(code){bad=!!long.press.pressed!==(n===1);n=bad?0:n+1;sound(bad?tape.stone:'cdn/sfx-bell.mp3',null,{rate:n===2?.78:1.44});if(n<3)return;page.moment('The tenth voice answers',10,8)}else sound(tape.seat)
 if(far||s===8){show=false;return}
 $z(k.skyPost += $adds(1));if(s===2||s===7)show=false
 if(s===6){sound('cdn/sfx-bell.mp3');page.moment('Kest opened the High Road',10,8)};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("road.js",$m,{"game":true});
